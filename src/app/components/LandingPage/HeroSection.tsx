"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, MapPin } from "lucide-react";

const slides = [
  {
    image: "/images/hero-img.jpg",
    location: "DOLOMITES · ITALY",
    title: <>Find your kind<br />of wild.</>,
    description: "Big mountain air, turquoise water, and a travel crew that just gets you.",
  },
  {
    image: "/images/vietnam.jpg",
    location: "DA LAT · VIETNAM",
    title: <>Take the<br />scenic route.</>,
    description: "Slow mornings, winding roads, and little places you’ll remember forever.",
  },
  {
    image: "/images/hero-bg.png",
    location: "GO TOGETHER · ANYWHERE",
    title: <>The best trips<br />are shared.</>,
    description: "Meet like-minded travelers and turn your next getaway into a story.",
  },
  {
    image: "/Goa.jpg",
    location: "GOA · INDIA",
    title: <>Let the coast<br />set the pace.</>,
    description: "Trade the routine for warm sunsets, open water, and new travel friends.",
  },
];

export default function HeroSection() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  const goToSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const findTrips = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (travelDate) params.set("date", travelDate);
    router.push(`/explore${params.size ? `?${params.toString()}` : ""}`);
  };

  const slide = slides[activeSlide];

  return (
    <section
      className="hero-section hero-slider"
      aria-label="Featured travel destinations"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          className="hero-slide-image"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 1.1, ease: "easeInOut" }}
        >
          <Image src={slide.image} alt="" fill priority={activeSlide === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="hero-slider-shade" />

      <div className="hero-slider-inner">
        <div className="hero-copy">
          <motion.p
            key={`location-${activeSlide}`}
            className="hero-kicker"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <MapPin size={15} /> {slide.location}
          </motion.p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.45 }}
            >
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-subtitle">{slide.description}</p>
            </motion.div>
          </AnimatePresence>

          <form className="hero-search" onSubmit={findTrips}>
            <label className="hero-search-field">
              <MapPin size={18} aria-hidden="true" />
              <span className="sr-only">Destination</span>
              <input value={destination} onChange={(event) => setDestination(event.target.value)} type="search" placeholder="Where do you want to go?" />
            </label>
            <label className="hero-search-field hero-date-field">
              <span className="hero-calendar-icon" aria-hidden="true">✳</span>
              <span className="sr-only">Travel date</span>
              <input value={travelDate} onChange={(event) => setTravelDate(event.target.value)} type="date" />
            </label>
            <button type="submit" className="find-trips-btn">Find my trip <ArrowRight size={17} /></button>
          </form>

          <div className="hero-slider-footer">
            <a href="#why-travio" className="hero-discover-link"><ArrowDown size={16} /> Discover Travio</a>
            <div className="hero-slider-controls" aria-label="Choose featured destination">
              <button type="button" onClick={() => goToSlide(-1)} aria-label="Previous slide"><ArrowLeft size={18} /></button>
              <div className="hero-slider-dots">
                {slides.map((item, index) => (
                  <button
                    key={item.location}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show slide ${index + 1}: ${item.location}`}
                    aria-current={index === activeSlide ? "true" : undefined}
                    className={index === activeSlide ? "active" : ""}
                  />
                ))}
              </div>
              <span className="hero-slide-count">0{activeSlide + 1} <span>/ 0{slides.length}</span></span>
              <button type="button" onClick={() => goToSlide(1)} aria-label="Next slide"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
