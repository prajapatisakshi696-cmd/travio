"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import TravelCard from "./TravelCard";
import styles from "./SimilarTravelers.module.css";

const travelers = [
  { id: 1, name: "Rajesh Kumar", age: 28, rating: 4.8, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80", location: "Mumbai, India", trips: 15, responseRate: 98 },
  { id: 2, name: "Amit Sharma", age: 29, rating: 4.7, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", location: "Delhi, India", trips: 12, responseRate: 95 },
  { id: 3, name: "Karan Mehta", age: 31, rating: 4.9, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80", location: "Bangalore, India", trips: 18, responseRate: 99 },
  { id: 4, name: "Arjun Singh", age: 27, rating: 4.6, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80", location: "Jaipur, India", trips: 10, responseRate: 92 },
  { id: 5, name: "Rohan Patel", age: 30, rating: 4.8, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80", location: "Ahmedabad, India", trips: 14, responseRate: 96 },
  { id: 6, name: "Vikram Reddy", age: 33, rating: 4.7, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80", location: "Kolkata, India", trips: 16, responseRate: 94 },
];

export default function SimilarTravelers() {
  const sectionRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => gsap.fromTo("[data-community-card]", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, ease: "power2.out" }), sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}><Sparkles size={13}/> Meet your people</p><h2>Travelers you may like</h2><p>Connect with people who share your sense of adventure.</p></div>
        <Link href="/explore" className={styles.allLink}>Explore all <ArrowRight size={15}/></Link>
      </div>
      <div className={styles.grid}>
        {travelers.map((traveler) => <div data-community-card key={traveler.id}><TravelCard traveler={traveler}/></div>)}
      </div>
    </section>
  );
}
