"use client";

import Image from "next/image";

export default function CareerCounselling() {
  return (
    <section className="py-24 bg-white" id="career-counselling">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div className="relative">
            <Image
              src="/images/career-counselling.jpg"
              alt="Career Counselling"
              width={700}
              height={500}
              className="rounded-3xl shadow-2xl object-cover"
            />
          </div>

          {/* Right Content */}
          <div>

            <p className="text-[#B7410E] font-semibold uppercase tracking-[3px] mb-5">
              ● Personal Guidance
            </p>

            <h2 className="text-5xl font-black text-slate-900 leading-tight">
              One-to-One
              <br />
              Career Counselling
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              Our personalized career counselling sessions help students
              discover their strengths, interests, personality traits,
              learning style and career opportunities through scientific
              Psychometric Assessment and DMIT analysis.
            </p>

            <p className="mt-6 text-lg leading-9 text-slate-600">
              Our expert counsellors provide individual guidance to help
              students and parents choose the right educational stream,
              competitive examinations and long-term career path with
              confidence.
            </p>

            <button className="mt-10 rounded-2xl bg-[#006B4F] px-8 py-4 text-white font-semibold hover:bg-[#005540] transition">
              Book Counselling
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}