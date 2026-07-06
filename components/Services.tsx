export default function Services() {
  const services = [
    {
      title: "Psychometric Assessment",
      description:
        "Scientific assessment to identify strengths, interests, aptitude and personality.",
    },
    {
      title: "Career Counselling",
      description:
        "Expert guidance for choosing the right career path with confidence.",
    },
    {
      title: "Stream Selection",
      description:
        "Helping students choose Science, Commerce or Arts based on their abilities.",
    },
    {
      title: "Parent Guidance",
      description:
        "Helping parents make informed educational and career decisions for their children.",
    },
    {
      title: "Career Planning",
      description:
        "Personalized roadmap for higher education and long-term career success.",
    },
    {
      title: "Skill Development",
      description:
        "Identify and develop future-ready skills required for academic and professional growth.",
    },
  ];

  return (
    <section
      id="services"
      className="py-28 bg-gradient-to-br from-slate-50 via-white to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[5px] text-[#B7410E] font-semibold">
            What We Offer
          </p>

          <h2 className="mt-5 text-5xl font-extrabold text-[#006B4F]">
            Our Services
          </h2>

          <div className="w-28 h-1 rounded-full bg-gradient-to-r from-[#006B4F] to-[#B7410E] mx-auto mt-6"></div>

          <p className="mt-8 text-lg leading-8 text-slate-600 max-w-3xl mx-auto">
            Comprehensive scientific assessments and expert career guidance
            designed to help students, graduates and professionals build a
            successful future.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="group rounded-[30px] overflow-hidden bg-white border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)] hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(15,23,42,0.15)] transition-all duration-500"
            >

              {/* Premium Top Border */}

              <div className="h-1 bg-gradient-to-r from-[#006B4F] via-[#0ea5a4] to-[#B7410E]"></div>

              <div className="p-8">

                {/* Number */}

                <div className="w-16 h-16 rounded-full border-4 border-[#006B4F] bg-white text-[#006B4F] text-2xl font-bold flex items-center justify-center shadow-md mb-8 group-hover:bg-[#006B4F] group-hover:text-white transition">

                  {String(index + 1).padStart(2, "0")}

                </div>

                {/* Title */}

                <h3 className="text-2xl font-bold text-slate-900 mb-5">
                  {service.title}
                </h3>

                {/* Description */}

                <p className="text-slate-600 leading-8">
                  {service.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}