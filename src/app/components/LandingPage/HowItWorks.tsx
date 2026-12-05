"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, MapPinned, Sparkles, UsersRound } from "lucide-react";

const steps = [
  { title: "Tell us how you travel", detail: "Choose your destination, dates, budget, and the experiences you enjoy.", icon: Compass },
  { title: "Find your travel crew", detail: "Browse compatible travelers and compare their trip plans and interests.", icon: UsersRound },
  { title: "Shape a trip together", detail: "Connect, share ideas, and put together an itinerary that works for everyone.", icon: MapPinned },
  { title: "Make the journey yours", detail: "Get ready to explore with your plans and people in one place.", icon: Sparkles },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const ActiveIcon = steps[activeStep].icon;

  return (
    <section className="how-it-works-section">
      <div className="how-it-works-inner">
        <header className="how-it-works-heading">
          <p className="how-it-works-eyebrow"><Sparkles size={14}/> Simple by design</p>
          <h2>From “where to?” to <span>let’s go.</span></h2>
          <p>Four easy steps to find your people and plan a trip worth remembering.</p>
        </header>

        <div className="how-it-works-layout">
          <div className="how-it-works-photo">
            <Image src="/images/luggage.png" alt="Luggage ready for a new adventure" fill sizes="(max-width: 800px) 100vw, 520px" className="object-cover" priority/>
            <div className="how-photo-shade" aria-hidden="true"/>
            <div className="how-photo-label"><span><ActiveIcon size={18}/></span><p><small>STEP 0{activeStep + 1}</small><strong>{steps[activeStep].title}</strong></p></div>
            <div className="how-photo-mark"><Compass size={23}/></div>
          </div>

          <div className="how-steps" role="list" aria-label="How Travio works">
            {steps.map(({title,detail,icon: Icon},index)=>{
              const active = activeStep === index;
              return <button key={title} type="button" role="listitem" aria-current={active ? "step" : undefined} onClick={()=>setActiveStep(index)} className={`how-step ${active ? "active" : ""}`}>
                <span className="how-step-number">{active ? <Icon size={17}/> : `0${index+1}`}</span>
                <span className="how-step-copy"><span className="how-step-title">{title}</span><span className="how-step-detail">{detail}</span></span>
                <ArrowRight className="how-step-arrow" size={17}/>
              </button>;
            })}
            <Link href="/explore" className="how-start-link">Start exploring <ArrowRight size={16}/></Link>
            <p className="how-note"><BadgeCheck size={14}/> Your plans and matches stay easy to find.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
