"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, Search, MapPin, Users, Compass, Sparkles, CalendarDays, RefreshCw } from "lucide-react";
import gsap from "gsap";
import styles from "./Explore.module.css";
import TripCard, { type TripData } from "./components/TripCard";

type TabType = "all" | "small" | "large" | "open";
type Trip = TripData & { activities:{activity:string;date:string}[] };

export default function SearchProfile() {
  const [tab,setTab]=useState<TabType>("all");
  const [query,setQuery]=useState("");
  const [style,setStyle]=useState("");
  const [interest,setInterest]=useState("");
  const [horizon,setHorizon]=useState("");
  const [horizonReferenceTime,setHorizonReferenceTime]=useState(0);
  const [groupLimit,setGroupLimit]=useState(20);
  const [showFilters,setShowFilters]=useState(true);
  const [trips,setTrips]=useState<Trip[]>([]);
  const [loading,setLoading]=useState(true);
  const [loadError,setLoadError]=useState("");
  const pageRef=useRef<HTMLElement>(null);

  const loadTrips=useCallback(async()=>{
    setLoading(true);setLoadError("");
    try{
      const response=await fetch("/api/explore/trips",{cache:"no-store"});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Could not load trips.");
      setTrips(Array.isArray(data.trips)?data.trips:[]);
    }catch(error){setLoadError(error instanceof Error?error.message:"Could not load trips.");}
    finally{setLoading(false);}
  },[]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- async API response populates trips.
  useEffect(()=>{void loadTrips();},[loadTrips]);

  const visibleTrips=useMemo(()=>trips.filter(trip=>{
    const keywords=`${trip.tripName} ${trip.destination} ${trip.hostName} ${trip.activities.map(item=>item.activity).join(" ")}`.toLowerCase();
    const matchesQuery=keywords.includes(query.toLowerCase());
    const styleKeywords:Record<string,string[]>={adventure:["hike","trek","adventure","mountain","camp","raft"],culture:["culture","museum","history","heritage","food","temple"],relaxed:["beach","coast","relax","spa","sunset","island"]};
    const matchesStyle=!style||styleKeywords[style].some(word=>keywords.includes(word));
    const matchesInterest=!interest||trip.activities.some(item=>item.activity.toLowerCase().includes(interest.toLowerCase()));
    const daysToGo=(new Date(`${trip.startDate}T00:00:00`).getTime()-horizonReferenceTime)/(1000*60*60*24);
    const matchesHorizon=!horizon||(horizon==="30"?daysToGo<=30:daysToGo<=90);
    const matchesGroup=tab==="all"||(tab==="small"?trip.maxTravelers<=4:tab==="large"?trip.maxTravelers>4:trip.participantCount<trip.maxTravelers-1);
    return matchesQuery&&matchesStyle&&matchesInterest&&matchesHorizon&&matchesGroup&&trip.maxTravelers<=groupLimit;
  }),[trips,query,style,interest,horizon,horizonReferenceTime,tab,groupLimit]);

  useLayoutEffect(()=>{
    const root=pageRef.current;if(!root||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const ctx=gsap.context(()=>{
      gsap.fromTo(`.${styles.intro}`,{y:16,opacity:0},{y:0,opacity:1,duration:.5,ease:"power2.out"});
      gsap.fromTo(`.${styles.filters}`,{x:-12,opacity:0},{x:0,opacity:1,duration:.4,delay:.08,ease:"power2.out"});
      gsap.fromTo(`.${styles.cardSlot}`,{y:15,opacity:0},{y:0,opacity:1,duration:.4,stagger:.05,ease:"power2.out",clearProps:"all"});
    },root);return()=>ctx.revert();
  },[visibleTrips]);

  const clearFilters=()=>{setQuery("");setTab("all");setStyle("");setInterest("");setHorizon("");setHorizonReferenceTime(0);setGroupLimit(20);};

  return <main ref={pageRef} className={styles.page}>
    <header className={styles.intro}><div><p className={styles.eyebrow}><Compass size={15}/> FIND YOUR NEXT TRAVEL CREW</p><h1>Discover trips worth taking.</h1><p className={styles.introText}>Browse traveler plans and clearly marked sample itineraries, find your crew, and request a place.</p></div><label className={styles.search}><Search size={18}/><input aria-label="Search trips" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search destinations or activities"/></label></header>

    <div className={styles.layout}>
      <aside className={styles.filters}><div className={styles.filterHeading}><h2><SlidersHorizontal size={16}/> Refine trips</h2><button type="button" onClick={clearFilters}>Reset</button></div>
        <div className={styles.tabs}>{([{key:"all",label:"All",icon:Sparkles},{key:"small",label:"Small",icon:Users},{key:"large",label:"Large",icon:Compass},{key:"open",label:"Open",icon:MapPin}] as const).map(({key,label,icon:Icon})=><button type="button" key={key} onClick={()=>setTab(key)} className={`${styles.tab} ${tab===key?styles.activeTab:""}`}><Icon size={15}/>{label}</button>)}</div>
        <button className={styles.mobileToggle} onClick={()=>setShowFilters(!showFilters)} aria-expanded={showFilters}>{showFilters?"Hide filters":"More filters"}<SlidersHorizontal size={15}/></button>
        <div className={`${styles.filterFields} ${showFilters?"":styles.collapsed}`}>
          <FilterSelect label="Travel style" value={style} onChange={setStyle} options={[["","Any style"],["adventure","Adventure"],["culture","Culture & heritage"],["relaxed","Relaxed & coastal"]]}/>
          <FilterSelect label="Activity" value={interest} onChange={setInterest} options={[["","Any activity"],["hike","Hiking & trekking"],["food","Food & local culture"],["beach","Beach & coast"],["museum","Museums & history"]]}/>
          <FilterSelect label="Departure" value={horizon} onChange={value=>{setHorizon(value);setHorizonReferenceTime(Date.now());}} options={[["","Any date"],["30","Within 30 days"],["90","Within 90 days"]]}/>
          <div className={styles.ratingControl}><div><span>Maximum group size</span><b>{groupLimit}</b></div><input aria-label="Maximum group size" type="range" min="2" max="20" step="1" value={groupLimit} onChange={event=>setGroupLimit(Number(event.target.value))}/></div>
        </div><div className={styles.tip}><strong>Join with confidence</strong><br/>Your request goes to the trip host. You can review dates and plans before asking to join.</div>
      </aside>

      <section className={styles.resultsSection} aria-label="Available trips"><div className={styles.resultsHeading}><div><h2>Trips looking for a crew</h2><p>{visibleTrips.length} {visibleTrips.length===1?"trip":"trips"} available</p></div><span><MapPin size={13}/> Travio trips</span></div>
        {loading?<div className={styles.empty}><span className={styles.spinner}/><h3>Finding trips</h3><p>Loading current plans from Travio travelers.</p></div>:loadError?<div className={styles.empty}><Compass size={28}/><h3>Couldn’t load trips</h3><p>{loadError}</p><button type="button" onClick={()=>void loadTrips()}><RefreshCw size={14}/> Try again</button></div>:visibleTrips.length?<div className={styles.results}>{visibleTrips.map(trip=><div className={styles.cardSlot} key={trip.id}><TripCard data={trip}/></div>)}</div>:<div className={styles.empty}><CalendarDays size={28}/><h3>{trips.length?"No trips match those filters":"No trips posted yet"}</h3><p>{trips.length?"Adjust your filters to see more plans.":"Be the first to create a trip and invite other travelers along."}</p>{trips.length?<button type="button" onClick={clearFilters}>Clear filters</button>:<Link href="/my-trips#create-new-trips">Create a trip <span>→</span></Link>}</div>}
      </section>
    </div>
  </main>;
}

function FilterSelect({label,value,onChange,options}:{label:string;value:string;onChange:(value:string)=>void;options:string[][]}){return <label className={styles.selectLabel}><span>{label}</span><select value={value} onChange={event=>onChange(event.target.value)}>{options.map(([option,labelText])=><option key={option} value={option}>{labelText}</option>)}</select></label>;}
