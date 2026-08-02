export default function AssessmentOptions() {
  return (
    <section id="assessment" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Assessment Programs
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Choose Your Assessment
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto leading-8">
            We offer two scientifically designed assessment programs to help
            students, parents and professionals discover their strengths,
            abilities and make informed educational and career decisions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Psychometric */}
          <div className="group rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            <div className="bg-[#006B4F] p-8">
              <h3 className="text-4xl font-bold text-white">
                Psychometric Assessment
              </h3>

              <p className="mt-3 text-green-100 text-lg">
                Scientific career assessment for academic and professional
                growth.
              </p>
            </div>

            <div className="p-8">

              <h4 className="text-2xl font-bold text-[#006B4F] mb-5">
                Suitable For
              </h4>

              <ul className="space-y-3 text-slate-700">
                <li>✔ Class VIII to XII Students</li>
                <li>✔ College Students</li>
                <li>✔ Graduates</li>
                <li>✔ Working Professionals</li>
              </ul>

              <hr className="my-8" />

              <h4 className="text-2xl font-bold text-[#006B4F] mb-5">
                Includes
              </h4>

              <ul className="space-y-3 text-slate-700">
                <li>✔ Personality Assessment</li>
                <li>✔ Aptitude Analysis</li>
                <li>✔ Interest Profiling</li>
                <li>✔ Learning Style Analysis</li>
                <li>✔ Career Recommendation</li>
                <li>✔ Detailed Report</li>
                <li>✔ One-to-One Career Counselling</li>
              </ul>

            </div>
          </div>

          {/* DMIT */}
          <div className="group rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            <div className="bg-[#B7410E] p-8">
              <h3 className="text-4xl font-bold text-white">
                DMIT Assessment
              </h3>

              <p className="mt-3 text-orange-100 text-lg">
                Fingerprint-based assessment to identify inborn potential and
                natural abilities.
              </p>
            </div>

            <div className="p-8">

              <h4 className="text-2xl font-bold text-[#006B4F] mb-5">
                Suitable For
              </h4>

              <ul className="space-y-3 text-slate-700">
                <li>✔ Children</li>
                <li>✔ Students of All Classes</li>
                <li>✔ Teenagers</li>
                <li>✔ Adults</li>
              </ul>

              <hr className="my-8" />

              <h4 className="text-2xl font-bold text-[#006B4F] mb-5">
                Includes
              </h4>

              <ul className="space-y-3 text-slate-700">
                <li>✔ Brain Dominance Report</li>
                <li>✔ Multiple Intelligence Analysis</li>
                <li>✔ Learning Style Analysis</li>
                <li>✔ Personality Insights</li>
                <li>✔ Talent Identification</li>
                <li>✔ Career Guidance</li>
                <li>✔ Expert Consultation</li>
              </ul>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}