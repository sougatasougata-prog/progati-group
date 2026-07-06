export default function About() {
  const highlights = [
    "Scientific Assessment",
    "Personalized Career Guidance",
    "Experienced Counsellors",
    "Future-Focused Planning",
  ];

  return (
    <section
      id="about"
      className="py-28 bg-gradient-to-br from-white via-slate-50 to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-[#B7410E] font-semibold">
            About PROGATI GROUP
          </p>

          <h2 className="mt-4 text-5xl font-extrabold text-[#006B4F]">
            Together Towards Progress
          </h2>

          <div className="w-28 h-1 bg-gradient-to-r from-[#006B4F] to-[#B7410E] rounded-full mx-auto mt-6"></div>

        </div>

        {/* Main Card */}

        <div className="bg-white rounded-[32px] border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-10 md:p-14">

          <p className="text-lg leading-9 text-slate-600">
            <span className="font-bold text-[#006B4F]">PROGATI GROUP</span> is
            committed to helping students, graduates and professionals discover
            their true potential through scientific assessment and expert career
            guidance.
          </p>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            We believe every individual has unique strengths, interests and
            abilities. Our mission is to empower informed educational and career
            decisions through <span className="font-semibold text-[#B7410E]">
            Psychometric Assessment</span>, <span className="font-semibold text-[#006B4F]">
            DMIT</span>, and personalized counselling.
          </p>

          {/* Highlights */}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

            {highlights.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#006B4F] text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <h3 className="font-semibold text-slate-900">
                  {item}
                </h3>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}