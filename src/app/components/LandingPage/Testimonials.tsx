"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { ArrowDown, Quote, Star } from "lucide-react";

const allTestimonials = [
  { name: "Ananya Sharma", role: "Solo traveler", text: "Travio helped me find travel buddies who shared my pace and interests. Planning together made the whole trip feel easier.", rating: 5, initial: "A", tone: "teal" },
  { name: "Rahul Verma", role: "Adventure seeker", text: "I found a group heading to the mountains and got to compare plans before deciding to join. It made my first group trip feel approachable.", rating: 5, initial: "R", tone: "blue" },
  { name: "Priya Mehta", role: "Backpacker", text: "It was simple to find trips that fit my dates and connect with people who wanted to explore the same places.", rating: 5, initial: "P", tone: "gold" },
  { name: "Kunal Singh", role: "Explorer", text: "A smooth way to discover new itineraries and meet great people along the way.", rating: 5, initial: "K", tone: "violet" },
  { name: "Neha Kapoor", role: "Travel blogger", text: "I enjoy the community feel and how easy it is to discover ideas for my next journey.", rating: 4, initial: "N", tone: "rose" },
];

const INITIAL_COUNT = 3;

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);
  const visibleTestimonials = showAll ? allTestimonials : allTestimonials.slice(0, INITIAL_COUNT);

  return (
    <section className="testimonials-section">
      <div className="testimonials-inner">
        <header className="testimonials-heading">
          <p className="testimonials-eyebrow"><Quote size={14}/> Example traveler stories</p>
          <h2>What travelers <span>say</span></h2>
          <p>Illustrative sample content, not reviews from actual Travio travelers.</p>
        </header>
        <div className="testimonials-grid">
          {visibleTestimonials.map((item,index)=><article key={item.name} className="testimonial-card" style={{"--testimonial-index":index} as CSSProperties}>
            <div className="testimonial-top"><span className="testimonial-quote-mark">“</span><div className="testimonial-rating" aria-label={`${item.rating} out of 5 stars`}>{Array.from({length:5},(_,star)=><Star key={star} size={14} className={star < item.rating ? "fill-current" : ""}/>)}</div></div>
            <blockquote>{item.text}</blockquote>
            <div className="testimonial-divider"/>
            <div className="testimonial-user"><span className={`testimonial-avatar ${item.tone}`}>{item.initial}</span><span className="testimonial-user-copy"><strong>{item.name}</strong><small>{item.role}</small></span><span className="testimonial-mark">TRAVIO</span></div>
          </article>)}
        </div>
        {allTestimonials.length > INITIAL_COUNT && <div className="testimonials-action"><button type="button" onClick={()=>setShowAll(!showAll)}>{showAll ? "Show fewer stories" : "Read more stories"}<ArrowDown size={15} className={showAll ? "rotate-180" : ""}/></button></div>}
      </div>
    </section>
  );
}
