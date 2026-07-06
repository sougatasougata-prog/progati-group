export default function WhyAssessment() {
  const traditional = [
    "Career decisions based on guesswork",
    "Influenced by others' opinions",
    "Uncertainty in stream selection",
    "Limited understanding of strengths",
    "Higher chance of wrong career choices",
  ];

  const scientific = [
    "Scientific Psychometric Assessment",
    "Personalized career recommendations",
    "Data-driven stream selection",
    "Identifies aptitude, interests & personality",
    "Confident academic & career planning",
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Why Scientific Assessment?
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Choosing a career should be based on scientific insights—not
            assumptions. Compare the difference below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Traditional */}
          <div className="bg-white rounded-3xl border border-red-200 shadow-lg overflow-hidden">

            <div className="bg-red-600 text-white p-6">
              <h3 className="text-3xl font-bold">
                Traditional Approach
              </h3>
            </div>

            <div className="p-8 space-y-5">
              {traditional.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">✖</span>
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Scientific */}
          <div className="bg-white rounded-3xl border border-[#006B4F]/30 shadow-xl overflow-hidden">

            <div className="bg-[#006B4F] text-white p-6">
              <h3 className="text-3xl font-bold">
                Scientific Assessment
              </h3>
            </div>

            <div className="p-8 space-y-5">
              {scientific.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-[#006B4F] text-xl">✔</span>
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}