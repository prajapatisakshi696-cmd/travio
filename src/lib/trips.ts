import "server-only";

import { execute, queryOne, queryRows } from "@/lib/database";

export type TripActivity = { activity: string; date: string };
export type UserTrip = {
  id: string;
  destination: string;
  tripName: string;
  startDate: string;
  endDate: string;
  status: "upcoming" | "ongoing" | "past";
  image: string;
  hasFlight: boolean;
  hasHotel: boolean;
  hasActivities: boolean;
  activities: TripActivity[];
  maxTravelers: number;
};
export type ExploreTrip = UserTrip & { hostUserId: number; hostName: string; participantCount: number };
export type TripJoinRequest = { id: number; tripId: number; tripName: string; destination: string; travelerName: string; travelerEmail: string; status: "requested" | "accepted" | "declined"; createdAt: string };

type TripRow = {
  id: number;
  title: string;
  destination: string;
  start_date: string;
  end_date: string;
  status: UserTrip["status"];
  image: string;
  activities_json: string;
  max_travelers: number;
};

function destinationImage(destination: string) {
  const value = destination.toLowerCase();
  if (/goa|beach|coast|alibaug|pondicherry/.test(value)) return "/images/goa.jpg";
  if (/manali|shimla|kasol|ladakh|leh|mountain|darjeeling/.test(value)) return "/Manali.jpg";
  if (/jaipur|udaipur|rajasthan|agra|delhi/.test(value)) return "/Jaipur.jpg";
  if (/kerala|kochi|backwater/.test(value)) return "/Kochi.jpg";
  if (/bali|indonesia/.test(value)) return "/images/bali-banner.jpg";
  if (/vietnam/.test(value)) return "/images/vietnam.jpg";
  if (/thailand/.test(value)) return "/images/thailand.jpg";
  return "/images/hero-img.jpg";
}

function toUserTrip(row: TripRow): UserTrip {
  let activities: TripActivity[] = [];
  try {
    const parsed: unknown = JSON.parse(row.activities_json);
    if (Array.isArray(parsed)) activities = parsed;
  } catch {
    activities = [];
  }
  return {
    id: String(row.id), destination: row.destination, tripName: row.title,
    startDate: row.start_date, endDate: row.end_date, status: row.status,
    image: row.image, hasFlight: false, hasHotel: false,
    hasActivities: activities.length > 0, activities, maxTravelers: row.max_travelers,
  };
}

export async function listUserTrips(userId: number): Promise<UserTrip[]> {
  const rows = await queryRows<TripRow>(`
    SELECT id, title, destination, start_date, end_date, status, image, activities_json, max_travelers
    FROM trips WHERE user_id = ? ORDER BY start_date ASC, id DESC
  `, userId);
  return rows.map(toUserTrip);
}

export async function createUserTrip(input: {
  userId: number;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  activities: TripActivity[];
  maxTravelers: number;
}): Promise<UserTrip> {
  const today = new Date().toISOString().slice(0, 10);
  const status: UserTrip["status"] = input.startDate > today ? "upcoming" : input.endDate < today ? "past" : "ongoing";
  const result = await execute(`
    INSERT INTO trips (user_id, title, destination, start_date, end_date, status, image, activities_json, max_travelers)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [input.userId, input.title, input.destination, input.startDate, input.endDate, status, destinationImage(input.destination), JSON.stringify(input.activities), input.maxTravelers], true);
  const row = await queryOne<TripRow>(`
    SELECT id, title, destination, start_date, end_date, status, image, activities_json, max_travelers
    FROM trips WHERE id = ? AND user_id = ?
  `, result.lastInsertRowid, input.userId) as TripRow;
  return toUserTrip(row);
}

function withParticipants(row: TripRow & { host_user_id:number | string; host_name:string; participant_count:number | string }): ExploreTrip {
  return { ...toUserTrip(row), hostUserId:Number(row.host_user_id), hostName:row.host_name, participantCount:Number(row.participant_count) };
}

const exploreTripQuery = `
  SELECT trips.id, trips.title, trips.destination, trips.start_date, trips.end_date,
    trips.status, trips.image, trips.activities_json, trips.max_travelers,
    users.id AS host_user_id, users.name AS host_name,
    (SELECT COUNT(*) FROM trip_participants
      WHERE trip_participants.trip_id = trips.id AND trip_participants.status IN ('requested','accepted')) AS participant_count
  FROM trips JOIN users ON users.id = trips.user_id
`;

export async function listExploreTrips(currentUserId?: number): Promise<ExploreTrip[]> {
  const sql = `${exploreTripQuery} WHERE trips.status = 'upcoming' ${currentUserId ? "AND trips.user_id != ?" : ""} ORDER BY trips.start_date ASC, trips.id DESC`;
  const rows = (currentUserId ? await queryRows(sql, currentUserId) : await queryRows(sql)) as (TripRow & { host_user_id:number | string; host_name:string; participant_count:number | string })[];
  return rows.map(withParticipants);
}

export async function getExploreTrip(id: number): Promise<ExploreTrip | null> {
  const row = await queryOne<TripRow & { host_user_id:number | string; host_name:string; participant_count:number | string }>(`${exploreTripQuery} WHERE trips.id = ?`, id);
  return row ? withParticipants(row) : null;
}

export async function requestToJoinTrip(tripId:number,userId:number): Promise<"requested" | "already-requested" | "already-joined" | "not-found" | "own-trip" | "full" | "not-upcoming"> {
  const trip = await queryOne<{ user_id:number; status:UserTrip["status"]; max_travelers:number }>("SELECT user_id, status, max_travelers FROM trips WHERE id = ?", tripId);
  if (!trip) return "not-found";
  if (trip.user_id === userId) return "own-trip";
  if (trip.status !== "upcoming") return "not-upcoming";
  const existing = await queryOne<{ status: "requested" | "accepted" | "declined" }>("SELECT status FROM trip_participants WHERE trip_id = ? AND user_id = ?", tripId,userId);
  if (existing?.status === "requested") return "already-requested";
  if (existing?.status === "accepted") return "already-joined";
  const count = await queryOne<{ count:number }>("SELECT COUNT(*) AS count FROM trip_participants WHERE trip_id = ? AND status IN ('requested','accepted')", tripId) as { count:number };
  if (Number(count.count) >= trip.max_travelers - 1) return "full";
  if (existing?.status === "declined") {
    await execute("UPDATE trip_participants SET status = 'requested', created_at = CURRENT_TIMESTAMP WHERE trip_id = ? AND user_id = ?", [tripId,userId]);
  } else {
    await execute("INSERT INTO trip_participants (trip_id, user_id, status) VALUES (?, ?, 'requested')", [tripId,userId]);
  }
  return "requested";
}

export async function listTripJoinRequests(hostId: number): Promise<TripJoinRequest[]> {
  return queryRows<TripJoinRequest>(`
    SELECT trip_participants.id, trips.id AS "tripId", trips.title AS "tripName", trips.destination,
      users.name AS "travelerName", users.email AS "travelerEmail", trip_participants.status,
      trip_participants.created_at AS "createdAt"
    FROM trip_participants
    JOIN trips ON trips.id = trip_participants.trip_id
    JOIN users ON users.id = trip_participants.user_id
    WHERE trips.user_id = ? ORDER BY trip_participants.created_at DESC
  `, hostId);
}

export async function updateTripJoinRequest(requestId: number, hostId: number, status: "accepted" | "declined"): Promise<boolean> {
  const result = await execute(`
    UPDATE trip_participants SET status = ?
    WHERE id = ? AND status = 'requested' AND trip_id IN (SELECT id FROM trips WHERE user_id = ?)
  `, [status, requestId, hostId], true);
  return result.changes > 0;
}
