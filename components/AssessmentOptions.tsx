export default function AssessmentOptions() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Choose Your Assessment
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Find the Right Assessment for You
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            We offer two scientifically designed assessment services. Select the
            one that best matches your age and career planning needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Psychometric */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all">

            <div className="bg-[#006B4F] text-white p-8">
              <h3 className="text-3xl font-bold">
                Psychometric Assessment
              </h3>

              <p className="mt-3 text-green-100">
                Scientific career assessment for academic and professional growth.
              </p>
            </div>

            <div className="p-8">

              <h4 className="font-bold text-[#006B4F] text-xl">
                Suitable For
              </h4>

              <ul className="mt-4 space-y-3 text-slate-600">
                <li>✔ Class VIII to XII Students</li>
                <li>✔ College Students</li>
                <li>✔ Graduates</li>
                <li>✔ Working Professionals</li>
              </ul>

              <hr className="my-8" />

              <h4 className="font-bold text-[#006B4F] text-xl">
                Includes
              </h4>

              <ul className="mt-4 space-y-3 text-slate-600">
                <li>✔ Personality Assessment</li>
                <li>✔ Aptitude Analysis</li>
                <li>✔ Interest Mapping</li>
                <li>✔ Career Recommendations</li>
              </ul>

              <button className="mt-10 w-full bg-[#006B4F] hover:bg-[#00563F] text-white py-4 rounded-xl font-semibold transition">
                Book Psychometric Test
              </button>

            </div>
          </div>

          {/* DMIT */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all">

            <div className="bg-[#B7410E] text-white p-8">
              <h3 className="text-3xl font-bold">
                DMIT Assessment
              </h3>

              <p className="mt-3 text-orange-100">
                Fingerprint-based assessment for identifying inborn potential.
              </p>
            </div>

            <div className="p-8">

              <h4 className="font-bold text-[#B7410E] text-xl">
                Suitable For
              </h4>

              <ul className="mt-4 space-y-3 text-slate-600">
                <li>✔ Children</li>
                <li>✔ Students of All Classes</li>
                <li>✔ Teenagers</li>
                <li>✔ Adults</li>
              </ul>

              <hr className="my-8" />

              <h4 className="font-bold text-[#B7410E] text-xl">
                Includes
              </h4>

              <ul className="mt-4 space-y-3 text-slate-600">
                <li>✔ Brain Dominance Report</li>
                <li>✔ Learning Style Analysis</li>
                <li>✔ Talent Identification</li>
                <li>✔ Personalized Guidance</li>
              </ul>

              <button className="mt-10 w-full bg-[#B7410E] hover:bg-[#96340C] text-white py-4 rounded-xl font-semibold transition">
                Book DMIT Test
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}