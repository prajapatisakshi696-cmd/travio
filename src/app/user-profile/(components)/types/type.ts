export type TripStatus = "planning" | "confirmed" | "completed";

export interface Trip {
  id: string;
  destination: string;
  status: TripStatus;
  startDate: string;
  endDate: string;
}
