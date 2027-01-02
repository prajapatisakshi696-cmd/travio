"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronDown, Compass, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { TripCard } from "../components/MyTrips/TripCard";
import { EmptyState } from "../components/MyTrips/EmptyState";
import CreateNewTrips from "../components/MyTrips/CreateNewTrips";
import JoinRequests from "../components/MyTrips/JoinRequests";
import styles from "./MyTrips.module.css";

type TripStatus = "all" | "upcoming" | "ongoing" | "past" | "drafts";
interface Trip { id:string; destination:string; tripName:string; startDate:string; endDate:string; status:TripStatus; image:string; hasFlight:boolean; hasHotel:boolean; hasActivities:boolean; }

const suggestedTrips = [
  { id:1,title:"Japanese Cherry Blossom Experience",image:"https://images.unsplash.com/photo-1712244876693-a89f6172178e?w=1080" },
  { id:2,title:"Desert Safari Adventure",image:"https://images.unsplash.com/photo-1650511503497-f09930f2e10a?w=1080" },
  { id:3,title:"Scenic Coastal Journey",image:"https://images.unsplash.com/photo-1663680079789-e51f52992b38?w=1080" },
];
const FILTER_TABS: {id:TripStatus;label:string}[] = [{id:"all",label:"All trips"},{id:"upcoming",label:"Upcoming"},{id:"ongoing",label:"Ongoing"},{id:"past",label:"Completed"},{id:"drafts",label:"Drafts"}];

export default function MyTripsPage() {
  const [trips,setTrips]=useState<Trip[]>([]);
  const [loading,setLoading]=useState(true);
  const [loadError,setLoadError]=useState("");
  const [selectedFilter,setSelectedFilter]=useState<TripStatus>("all");
  const [searchQuery,setSearchQuery]=useState("");
  const [sortBy,setSortBy]=useState<"date"|"status">("date");
  const loadTrips=useCallback(async()=>{
    setLoading(true);setLoadError("");
    try {
      const response=await fetch("/api/trips",{cache:"no-store"});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Could not load your trips.");
      setTrips(Array.isArray(data.trips)?data.trips:[]);
    } catch (error) {
      setLoadError(error instanceof Error?error.message:"Could not load your trips.");
    } finally { setLoading(false); }
  },[]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- async API response populates trips.
  useEffect(()=>{void loadTrips();},[loadTrips]);

  const filteredTrips=useMemo(()=>trips.filter(trip=>{
    const matchesFilter=selectedFilter==="all"||trip.status===selectedFilter;
    const matchesSearch=!searchQuery||`${trip.destination} ${trip.tripName}`.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter&&matchesSearch;
  }).sort((a,b)=>sortBy==="date"?new Date(a.startDate).getTime()-new Date(b.startDate).getTime():a.status.localeCompare(b.status)),[trips,selectedFilter,searchQuery,sortBy]);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroDecor} aria-hidden="true"><Compass size={160}/></div>
        <div className={styles.heroCopy}><p><Sparkles size={14}/> Your travel dashboard</p><h1>Every journey, all in one place.</h1><span>Pick up where you left off, keep plans organized, and dream up what’s next.</span></div>
        <a href="#create-new-trips" className={styles.createButton}><span>+</span> Plan a new trip</a>
      </header>

      <section className={styles.tripSection} aria-label="Your trips">
        <div className={styles.sectionHeading}><div><p className={styles.kicker}>YOUR JOURNEYS</p><h2>My trips</h2><span>All your plans and memories, together.</span></div><div className={styles.tripCount}><CalendarDays size={15}/><b>{trips.length}</b> trips</div></div>
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Filter trips">{FILTER_TABS.map(({id,label})=><button type="button" role="tab" aria-selected={selectedFilter===id} key={id} onClick={()=>setSelectedFilter(id)} className={selectedFilter===id?styles.activeTab:""}>{label}<span>{id==="all"?trips.length:trips.filter(trip=>trip.status===id).length}</span></button>)}</div>
          <div className={styles.tools}><label className={styles.search}><Search size={16}/><input value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} placeholder="Search your trips" aria-label="Search your trips"/></label><label className={styles.sort}><SlidersHorizontal size={15}/><select value={sortBy} onChange={e=>setSortBy(e.target.value as "date"|"status")} aria-label="Sort trips"><option value="date">Date</option><option value="status">Status</option></select><ChevronDown size={13}/></label></div>
        </div>
        {loading?<div className={styles.loading}><span/><p>Loading your trips…</p></div>:loadError?<div className={styles.loadError}><p>{loadError}</p>{loadError.toLowerCase().includes("sign in")?<Link href="/login-password">Log in</Link>:<button type="button" onClick={()=>void loadTrips()}>Try again</button>}</div>:filteredTrips.length?<div className={styles.tripGrid}>{filteredTrips.map(trip=><TripCard key={trip.id} trip={trip}/>)}</div>:<EmptyState filter={selectedFilter} searchQuery={searchQuery}/>}
      </section>

      <JoinRequests />

      <section className={styles.suggestedSection}>
        <div className={styles.sectionHeading}><div><p className={styles.kicker}>A LITTLE INSPIRATION</p><h2>Journeys to dream about</h2><span>Fresh ideas for wherever you want to go next.</span></div></div>
        <div className={styles.suggestedGrid}>{suggestedTrips.map(trip=><article key={trip.id} className={styles.suggestion}><div className={styles.suggestionImage}><Image src={trip.image} alt={trip.title} fill sizes="(max-width:700px) 100vw, 33vw"/></div><div><span>TRAVEL INSPIRATION</span><h3>{trip.title}</h3></div></article>)}</div>
      </section>

      <CreateNewTrips onTripCreated={()=>void loadTrips()} />
    </main>
  );
}
