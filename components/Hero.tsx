"use client";

import { motion } from "framer-motion";
import RotatingHeadline from "./RotatingHeadline";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
        }}
      />

      {/* Light overlay - keeps background visible */}
      <div className="absolute inset-0 bg-white/5" />

      {/* Green subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-[#006B4F]/10" />

      {/* =====================================================
          BACKGROUND GRID
      ===================================================== */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#006B4F 1px, transparent 1px), linear-gradient(90deg,#006B4F 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative green glow */}

      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#006B4F]/10 blur-3xl" />

      {/* Decorative saffron glow */}

      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#B7410E]/10 blur-3xl" />


      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">

        <div className="grid items-center gap-12 lg:grid-cols-2">


          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div className="pt-8 lg:pt-12">


            {/* =================================================
                COMPANY NAME
            ================================================= */}

            <div className="text-center">

              <motion.h2
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-5xl font-black text-[#FFD700] drop-shadow-lg md:text-6xl"
              >
                PROGATI GROUP
              </motion.h2>


              {/* Tagline */}

              <div className="mt-4 inline-flex rounded-full border border-[#B7410E]/20 bg-white/60 px-6 py-2 shadow-md backdrop-blur-sm">

                <span className="text-sm font-bold uppercase tracking-[4px] text-[#B7410E]">
                  Together Towards Progress
                </span>

              </div>

            </div>


            {/* =================================================
                ROTATING HEADLINE
            ================================================= */}

            <div className="mt-16">

              <RotatingHeadline />

            </div>


            {/* =================================================
                MAIN HEADING
            ================================================= */}

            <div className="mt-8 text-center">

              <h1 className="text-5xl font-black leading-tight md:text-7xl">

                {/* Scientific */}

                <span className="text-orange-400">
                  Scientific
                </span>

                <br />

                {/* Career */}

                <span className="text-white drop-shadow-lg">
                  Career
                </span>

                <br />

                {/* Guidance */}

                <span className="text-[#006B4F]">
                  Guidance
                </span>

              </h1>


              {/* =================================================
                  SUB HEADING
              ================================================= */}

              <h2 className="mt-6 text-3xl font-bold text-white drop-shadow-lg md:text-4xl">

                Through DMIT And Psychometric

                <br />

                Assessment

              </h2>


              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <p className="mx-auto mt-8 max-w-3xl text-xl font-semibold leading-9 text-yellow-300 drop-shadow-md">

                Discover your strengths, identify your abilities and
                confidently choose the right educational and career path
                through scientifically validated DMIT And Psychometric
                assessments and expert counselling.

              </p>

            </div>


            {/* =================================================
                TRUST STATISTICS
            ================================================= */}

            <div className="mt-16 grid gap-6 md:grid-cols-3">


              {/* 99% */}

              <div className="rounded-3xl border border-white/30 bg-white/80 p-6 text-center shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <div className="mb-3 text-4xl">
                  🎯
                </div>

                <h3 className="text-2xl font-black text-[#006B4F]">
                  99%
                </h3>

                <p className="mt-2 font-medium text-slate-700">
                  Scientific Assessment
                </p>

              </div>


              {/* Students */}

              <div className="rounded-3xl border border-white/30 bg-white/80 p-6 text-center shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <div className="mb-3 text-4xl">
                  👨‍🎓
                </div>

                <h3 className="text-2xl font-black text-[#B7410E]">
                  Students
                </h3>

                <p className="mt-2 font-medium text-slate-700">
                  School • College • Graduate
                </p>

              </div>


              {/* Future Ready */}

              <div className="rounded-3xl border border-white/30 bg-white/80 p-6 text-center shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <div className="mb-3 text-4xl">
                  🚀
                </div>

                <h3 className="text-2xl font-black text-[#006B4F]">
                  Future Ready
                </h3>

                <p className="mt-2 font-medium text-slate-700">
                  Career Planning & Expert Guidance
                </p>

              </div>

            </div>


            {/* =================================================
                TRUST BADGES
            ================================================= */}

            <div className="mt-12 flex flex-wrap justify-center gap-4">


              {/* Scientific Assessment */}

              <div className="rounded-full border border-[#006B4F]/20 bg-white/70 px-6 py-3 shadow-md backdrop-blur-sm">

                <span className="font-semibold text-[#B7410E]">
                  ✔ Scientific Assessment
                </span>

              </div>


              {/* Expert Counselling */}

              <div className="rounded-full border border-[#B7410E]/20 bg-white/70 px-6 py-3 shadow-md backdrop-blur-sm">

                <span className="font-semibold text-[#B7410E]">
                  ✔ Expert Counselling
                </span>

              </div>


              {/* Personalized Roadmap */}

              <div className="rounded-full border border-white/50 bg-white/80 px-6 py-3 shadow-md">

                <span className="font-semibold text-slate-700">
                  ✔ Personalized Career Roadmap
                </span>

              </div>

            </div>

          </div>


          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div className="relative flex min-h-[700px] flex-col items-center">


            {/* =================================================
                TRISHUL + INDIAN FLAG
            ================================================= */}

            <motion.div
              className="relative z-30 mb-4"
              animate={{
                y: [0, -10, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >

              <img
                src="/images/trishul-flag.png"
                alt="Indian Tricolour with Trishul"
                className="h-56 w-48 rounded-xl object-cover shadow-10xl"
              />

            </motion.div>


            {/* =================================================
                ABACUS CARD
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.3,
              }}
              className="relative z-40 w-[330px] rounded-3xl border border-orange-200 bg-white p-6 shadow-2xl"
            >

              {/* Abacus header */}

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


              {/* Facilities */}

              <div className="mt-5 space-y-3 text-sm text-slate-600">

                <p>
                  ✔ Faster Calculation
                </p>

                <p>
                  ✔ Improve Memory
                </p>

                <p>
                  ✔ Better Concentration
                </p>

                <p>
                  ✔ Brain Development
                </p>

              </div>


              {/* Enquire button */}

              <button
                className="mt-6 w-full rounded-xl bg-[#B7410E] py-3 font-semibold text-white transition hover:bg-[#9d360b]"
              >
                Enquire Now
              </button>

            </motion.div>


            {/* =================================================
                BRAIN / FINGER IMAGE
            ================================================= */}

            <motion.img
              src="/images/brain-finger.png"
              alt="Brain and Finger Illustration"
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: 0.5,
              }}
              className="relative z-10 mt-8 w-full max-w-[560px] rounded-3xl object-cover shadow-2xl"
            />

          </div>

        </div>

      </div>

    </section>
  );
}