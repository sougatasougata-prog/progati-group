export default function WhyChoose() {
  const features = [
    {
      icon: "🧠",
      title: "Scientific Approach",
      desc: "Evidence-based psychometric assessments designed to understand every individual's strengths, interests and aptitude.",
      color: "bg-[#006B4F]/10 text-[#006B4F]",
    },
    {
      icon: "🎯",
      title: "Personalized Guidance",
      desc: "One-to-one counselling sessions that help students and professionals make informed career decisions.",
      color: "bg-[#B7410E]/10 text-[#B7410E]",
    },
    {
      icon: "👨‍🏫",
      title: "Experienced Experts",
      desc: "Qualified career counsellors dedicated to guiding every individual toward the right educational and professional path.",
      color: "bg-[#006B4F]/10 text-[#006B4F]",
    },
    {
      icon: "🚀",
      title: "Future Focused",
      desc: "Helping learners prepare for future opportunities with confidence and clarity.",
      color: "bg-[#B7410E]/10 text-[#B7410E]",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Why PROGATI GROUP?
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            We combine scientific assessments with expert guidance to help
            students, parents and professionals make confident educational
            and career decisions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 ${item.color}`}
              >
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-[#006B4F]">
                {item.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-8">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}