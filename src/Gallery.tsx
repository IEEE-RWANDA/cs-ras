"use client";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import archive from "./archive.json";

const slides = [
  {
    image: "aircraft.jpg",
    imageAlt: "A Zipline delivery aircraft on the launch rail in Muhanga",
    imageSource: "https://www.flickr.com/photos/ieeerwanda/55473202112/",
  },
  ...archive.filter((e) =>
    ["metaverse.jpg", "research-paper-workshop-group.jpg"].includes(e.image),
  ),
];
const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function Gallery({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => {
      setIndex((index + 1) % slides.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [index, reducedMotion]);

  return (
    <section
      className="hero"
      aria-label="Chapter introduction and IEEE Rwanda photographs"
    >
      <div className="slides">
        {slides.map((slide, i) => (
          <Image
            key={slide.image}
            src={"/" + slide.image}
            alt={slide.imageAlt}
            aria-hidden={i !== index}
            unoptimized
            fill
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <div className="wrap">
        <div className="headline">{children}</div>
      </div>
    </section>
  );
}
