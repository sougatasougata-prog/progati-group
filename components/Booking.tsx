export default function Booking() {
  return (
    <section
      id="booking"
      className="py-28 bg-gradient-to-br from-white via-slate-50 to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-[#B7410E] font-semibold">
            Assessment Booking
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Choose the Right Assessment
          </h2>

          <div className="w-28 h-1 bg-gradient-to-r from-[#006B4F] to-[#B7410E] mx-auto mt-6 rounded-full"></div>

          <p className="mt-8 text-lg text-slate-600 max-w-3xl mx-auto">
            Select the assessment that best suits your needs. Our experts will
            guide you through every step of the process.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Psychometric */}

          <div className="rounded-[30px] bg-white border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)] overflow-hidden hover:-translate-y-2 transition-all duration-500">

            <div className="h-2 bg-[#006B4F]"></div>

            <div className="p-10">

              <h3 className="text-3xl font-bold text-[#006B4F]">
                Psychometric Assessment
              </h3>

              <p className="mt-4 text-slate-600 leading-8">
                Scientific assessment to understand aptitude, personality,
                interests and career suitability.
              </p>

              <div className="mt-8 space-y-4 text-slate-700">

                <p>✔ Class 8 onwards</p>
                <p>✔ Graduates</p>
                <p>✔ Professionals</p>
                <p>✔ Career Counselling</p>
                <p>✔ Stream Selection</p>

              </div>

              <button className="mt-10 w-full bg-[#006B4F] hover:bg-[#00543f] text-white py-4 rounded-xl font-semibold transition">
                Book Psychometric Assessment
              </button>

            </div>

          </div>

          {/* DMIT */}

          <div className="rounded-[30px] bg-white border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)] overflow-hidden hover:-translate-y-2 transition-all duration-500">

            <div className="h-2 bg-[#B7410E]"></div>

            <div className="p-10">

              <h3 className="text-3xl font-bold text-[#B7410E]">
                DMIT Assessment
              </h3>

              <p className="mt-4 text-slate-600 leading-8">
                Suitable for all age groups to understand inborn potential,
                learning style and natural strengths.
              </p>

              <div className="mt-8 space-y-4 text-slate-700">

                <p>✔ Suitable for all age groups</p>
                <p>✔ Young Children</p>
                <p>✔ Students</p>
                
                <p>✔ Parents Guidance</p>

              </div>

              <button className="mt-10 w-full bg-[#B7410E] hover:bg-[#9d360c] text-white py-4 rounded-xl font-semibold transition">
                Book DMIT Assessment
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}