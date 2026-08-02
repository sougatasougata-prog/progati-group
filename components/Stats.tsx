export default function Stats() {
  const stats = [
    {
      icon: "🧠",
      title: "Psychometric Assessment",
      description:
        "Discover strengths, aptitude, interests and personality through scientific assessment.",
      color: "#006B4F",
    },
    {
      icon: "🎯",
      title: "Career Counselling",
      description:
        "Professional guidance to help students and professionals make confident career decisions.",
      color: "#B7410E",
    },
    {
      icon: "🧬",
      title: "DMIT Assessment",
      description:
        "Understand inborn potential, learning style and natural abilities through fingerprint analysis.",
      color: "#006B4F",
    },
    {
      icon: "🚀",
      title: "Career Planning",
      description:
        "Build a personalized academic and career roadmap for long-term success.",
      color: "#B7410E",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Our Core Services
          </p>

          <h2 className="mt-3 text-5xl font-bold text-[#006B4F]">
            Helping You Build a Better Future
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 leading-8">
            Our scientific assessment programs are designed to help students,
            parents and professionals discover their true potential and make
            confident educational and career decisions.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  backgroundColor:
                    item.color === "#006B4F"
                      ? "rgba(0,107,79,0.1)"
                      : "rgba(183,65,14,0.1)",
                }}
              >
                {item.icon}
              </div>

              <h3
                className="text-2xl font-bold"
                style={{ color: item.color }}
              >
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}