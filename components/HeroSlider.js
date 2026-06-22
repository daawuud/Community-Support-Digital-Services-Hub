"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/site";
import { cn } from "@/lib/utils";

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index) => {
    setActive((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="heroSlider" aria-label="Community support image slider">
      {heroSlides.map((slide, index) => (
        <img
          alt={slide.alt}
          className={cn("slide", index === active && "active")}
          key={slide.id}
          src={slide.image}
        />
      ))}

      <div className="sliderScrim" />

      <div className="slideCaption" aria-live="polite">
        <strong>{heroSlides[active].label}</strong>
        <span>{heroSlides[active].text}</span>
      </div>

      <div className="sliderControls" aria-label="Slider controls">
        <button
          aria-label="Previous slide"
          className="sliderButton"
          onClick={() => goTo(active - 1)}
          type="button"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="sliderDots" aria-label="Choose slide">
          {heroSlides.map((slide, index) => (
            <button
              aria-label={`Show ${slide.label}`}
              className={cn("dot", index === active && "active")}
              key={slide.id}
              onClick={() => goTo(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next slide"
          className="sliderButton"
          onClick={() => goTo(active + 1)}
          type="button"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
