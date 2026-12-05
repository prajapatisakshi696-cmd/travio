"use client";

import { useState } from "react";
import { CalendarDays, Check, ChevronDown, Compass, MapPin, Plus, Sparkles, Trash2 } from "lucide-react";
import styles from "./CreateNewTrips.module.css";

type Activity = { activity:string; date:string };

export default function CreateNewTrips({ onTripCreated }: { onTripCreated?: () => void }) {
  const [title,setTitle]=useState("");
  const [destination,setDestination]=useState("");
  const [startDate,setStartDate]=useState("");
  const [endDate,setEndDate]=useState("");
  const [maxTravelers,setMaxTravelers]=useState("4");
  const [error,setError]=useState("");
  const [showSuccess,setShowSuccess]=useState(false);
  const [isSubmitting,setIsSubmitting]=useState(false);
  const [isItineraryOpen,setIsItineraryOpen]=useState(true);
  const [activities,setActivities]=useState<Activity[]>([]);

  const addActivity=()=>setActivities(current=>[...current,{activity:"",date:""}]);
  const updateActivity=(index:number,field:keyof Activity,value:string)=>setActivities(current=>current.map((activity,i)=>i===index?{...activity,[field]:value}:activity));
  const removeActivity=(index:number)=>setActivities(current=>current.filter((_,i)=>i!==index));
  const handleCreateTrip=async()=>{
    if(isSubmitting)return;
    if(!title.trim()||!destination.trim()||!startDate||!endDate){setError("Please complete the trip title, destination, and dates.");return;}
    if(new Date(endDate)<new Date(startDate)){setError("Your return date must be after your start date.");return;}
    setError("");setIsSubmitting(true);
    try {
      const response=await fetch("/api/trips",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title,destination,startDate,endDate,maxTravelers:Number(maxTravelers),activities:activities.filter(item=>item.activity.trim()).map(item=>({activity:item.activity.trim(),date:item.date}))})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Could not save your trip.");
      setShowSuccess(true);onTripCreated?.();
    } catch (submitError) {
      setError(submitError instanceof Error?submitError.message:"Could not save your trip. Please try again.");
    } finally { setIsSubmitting(false); }
  };
  const resetForm=()=>{setTitle("");setDestination("");setStartDate("");setEndDate("");setMaxTravelers("4");setError("");setShowSuccess(false);setIsItineraryOpen(true);setActivities([]);};

  return <section id="create-new-trips" className={styles.section}>
    <div className={styles.heading}><p><Sparkles size={14}/> MAKE IT HAPPEN</p><h2>Plan your next adventure</h2><span>Start with the essentials. You can shape the details as you go.</span></div>
    <div className={styles.formCard}>
      <div className={styles.formIntro}><span><Compass size={18}/></span><div><h3>Trip details</h3><p>Give your journey a name, a place, and some dates.</p></div><b>01 / 02</b></div>
      {error&&<div className={styles.error} role="alert">{error}</div>}
      <div className={styles.fields}>
        <label className={styles.field}><span>Trip name <i>Required</i></span><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. A week in the mountains"/></label>
        <label className={styles.field}><span>Destination <i>Required</i></span><div><MapPin size={16}/><input value={destination} onChange={e=>setDestination(e.target.value)} placeholder="City, region, or country"/></div></label>
        <label className={styles.field}><span>Start date <i>Required</i></span><div><CalendarDays size={16}/><input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)}/></div></label>
        <label className={styles.field}><span>End date <i>Required</i></span><div><CalendarDays size={16}/><input type="date" min={startDate||undefined} value={endDate} onChange={e=>setEndDate(e.target.value)}/></div></label>
        <label className={styles.field}><span>Group size</span><select className={styles.selectInput} value={maxTravelers} onChange={e=>setMaxTravelers(e.target.value)}>{[2,3,4,5,6,8,10,12,15,20].map(count=><option key={count} value={count}>{count} travelers total</option>)}</select></label>
      </div>

      <div className={styles.itinerary}>
        <button type="button" className={styles.itineraryToggle} onClick={()=>setIsItineraryOpen(!isItineraryOpen)} aria-expanded={isItineraryOpen}><span><span className={styles.itineraryIcon}><Compass size={16}/></span><span><strong>Itinerary ideas</strong><small>Add activities you’re excited about. This is optional.</small></span></span><ChevronDown className={isItineraryOpen?styles.chevronOpen:""} size={17}/></button>
        {isItineraryOpen&&<div className={styles.itineraryBody}>{activities.map((activity,index)=><div className={styles.activityRow} key={index}><label className={styles.field}><span>Activity</span><input value={activity.activity} onChange={e=>updateActivity(index,"activity",e.target.value)} placeholder="e.g. Sunrise hike"/></label><label className={styles.field}><span>Date</span><input type="date" value={activity.date} onChange={e=>updateActivity(index,"date",e.target.value)}/></label><button type="button" onClick={()=>removeActivity(index)} aria-label="Remove activity" className={styles.remove}><Trash2 size={16}/></button></div>)}<button type="button" onClick={addActivity} className={styles.addActivity}><Plus size={15}/> Add an activity</button></div>}
      </div>
      <div className={styles.formFooter}><p><span><Check size={13}/></span>Your trip is saved to your account when you create it.</p><button type="button" onClick={handleCreateTrip} disabled={isSubmitting}>{isSubmitting?"Saving trip…":"Create trip"} {!isSubmitting&&<Plus size={16}/>}</button></div>
    </div>
    {showSuccess&&<div className={styles.modalBackdrop} role="presentation"><section className={styles.successModal} role="dialog" aria-modal="true" aria-labelledby="trip-created-title"><span><Check size={24}/></span><p>YOUR NEXT CHAPTER</p><h3 id="trip-created-title">Trip created!</h3><div><strong>{title}</strong><small>{destination} · {startDate} to {endDate}</small></div><button type="button" onClick={resetForm}>Done</button></section></div>}
  </section>;
}
