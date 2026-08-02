"use client";

import { motion } from "framer-motion";
import RotatingHeadline from "./RotatingHeadline";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
{/* Background Image */}
<div
  className="absolute inset-0 bg-cover bg-center scale-105"
  style={{
    backgroundImage: "url('/images/hero-bg.jpg')",
  }}
/>

<div className="absolute inset-0 bg-black/10" />

<div className="absolute inset-0 bg-gradient-to-r from-[#006B4F]/10 via-transparent to-transparent" />
      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#006B4F]/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#B7410E]/10 blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#006B4F 1px, transparent 1px), linear-gradient(90deg,#006B4F 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

  {/* LEFT SIDE */}
  <div className="pt-12 lg:pt-16">

    {/* Company Name */}
        <div className="text-center">
<motion.h2
  animate={{ y: [0, -10, 0] }}
  transition={{
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="text-5xl md:text-6xl font-black text-[#FFD700] drop-shadow-lg"
>
  PROGATI GROUP
</motion.h2>

          <div className="mt-4 inline-flex rounded-full border border-[#B7410E]/20 bg-[#B7410E]/10 px-6 py-2">

           <span className="text-sm font-bold uppercase tracking-[4px] text-[#B7410E]">
  Together Towards Progress
</span>

          </div>

        </div>

        {/* Rotating Text */}

        <div className="mt-16">
          <RotatingHeadline />
        </div>

        {/* Main Heading */}

        <div className="mt-8 text-center">

        <h1 className="text-5xl md:text-7xl font-black leading-tight text-orange-400">
  Scientific <span className="text-[#006B4F]">Career</span> Guidance
</h1>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
  Through DMIT And Psychometric Assessment
</h2>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-yellow-300 font-bold tracking-wide">
            Discover your strengths, identify your abilities and confidently
            choose the right educational and career path through scientifically
            validated DMIT And Psychometric assessments and expert counselling.
          </p>

          {/* CTA Buttons */}

          <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

            <button className="rounded-2xl bg-[#006B4F] px-8 py-4 text-lg font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-[#005540]">
              Book Assessment
            </button>

            <button className="rounded-3xl border-2 border-[#006B4F] px-8 py-4 text-lg font-semibold text-[#006B4F] transition hover:bg-[#006B4F] hover:text-white">
              Explore Services
            </button>

          </div>

        </div>
                {/* Trust Statistics */}

        <div className="mt-50 grid gap-30 md:grid-cols-3 max-w-3xl ml-auto">

          <div className="rounded-3xl border border-slate-200 bg-white/150 backdrop-blur-md p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            <div className="text-5xl mb-4">🎯</div>

            <h3 className="text-2xl font-black text-[#006B4F]">
              99%
            </h3>

            <p className="mt-3 text-slate-200 font-medium">
              Scientific Assessment
            </p>

          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-md p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            <div className="text-5xl mb-4">👨‍🎓</div>

            <h3 className="text-1xl font-black text-[#B7410E]">
              Students
            </h3>

            <p className="mt-3 text-slate-600 font-medium">
              School • College • Graduate
            </p>

          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/100 backdrop-blur-md p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            <div className="text-5xl mb-4">🚀</div>

            <h3 className="text-1xl font-black text-[#006B4F]">
              Future Ready
            </h3>

            <p className="mt-3 text-slate-600 font-medium">
              Career Planning & Expert Guidance
            </p>

          </div>

        </div>

        {/* Trust Badges */}

        <div className="mt-20 flex flex-wrap justify-center gap-5">

          <div className="rounded-full border border-[#006B4F]/20 bg-[#006B4F]/10 px-6 py-3">
            <span className="font-semibold text-[#B7410E]">
  ✔ Scientific Assessment
</span>
          </div>

          <div className="rounded-full border border-[#B7410E]/20 bg-[#B7410E]/10 px-6 py-3">
            <span className="font-semibold text-[#B7410E]">
              ✔ Expert Counselling
            </span>
          </div>

          <div className="rounded-full border border-slate-200 bg-white px-6 py-3 shadow-md">
            <span className="font-semibold text-slate-700">
              ✔ Personalized Career Roadmap
            </span>
          </div>

        </div>
  </div>


  {/* RIGHT SIDE */}

<div className="relative flex justify-center">

  {/* Main Illustration */}

  <img
    src="/images/brain-finger.png"
    alt="Brain Illustration"
    className="w-full max-w-xl"
  />

  {/* Floating Abacus Card */}
<div className="absolute -top-95 right-6 w-80 rounded-3xl bg-white p-6 shadow-2xl border border-orange-200 z-20">
    <div className="flex items-center gap-4">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-4xl">
        🧮
      </div>

      <div>

        <h3 className="text-xl font-bold text-[#B7410E]">
          ABACUS
        </h3>

        <p className="font-semibold text-[#006B4F]">
          Facilities Available Here
        </p>

      </div>

    </div>

    <div className="mt-5 space-y-2 text-sm text-slate-600">

      <p>✔ Faster Calculation</p>

      <p>✔ Improve Memory</p>

      <p>✔ Better Concentration</p>

      <p>✔ Brain Development</p>

    </div>

    <button className="mt-6 w-full rounded-xl bg-[#B7410E] py-3 font-semibold text-white hover:bg-[#9d360b]">
      Enquire Now
    </button>

  </div>

</div>

</div>
      </div>
    </section>
  );
}