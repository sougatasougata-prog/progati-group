"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "Helping Students",
    subtitle: "Find Their True Potential",
  },
  {
    title: "Helping Parents",
    subtitle: "Make Better Decisions",
  },
  {
    title: "Helping Professionals",
    subtitle: "Build Better Careers",
  },
  {
    title: "Empowering Every Learner",
    subtitle: "With Scientific Insights",
  },
  {
    title: "Guiding Dreams",
    subtitle: "Towards Successful Careers",
  },
  {
    title: "Unlocking Hidden Potential",
    subtitle: "Through Psychometric Assessment",
  },
];

export default function RotatingHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-24 flex items-center justify-center overflow-hidden">
      <div
        key={index}
        className="animate-fadeUp text-center"
      >
        <p className="uppercase tracking-[5px] text-[#B7410E] font-bold text-sm">
          {slides[index].title}
        </p>

        <h3 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#006B4F]">
          {slides[index].subtitle}
        </h3>
      </div>
    </div>
  );
}