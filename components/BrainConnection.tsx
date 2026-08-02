import Image from "next/image";

export default function BrainConnection() {
  const features = [
    {
      title: "Brain Mapping",
      description:
        "Each finger has a neurological relationship with specific areas of the brain.",
      icon: "🧠",
    },
    {
      title: "Learning Style",
      description:
        "Understand the natural way an individual learns and processes information.",
      icon: "📘",
    },
    {
      title: "Multiple Intelligence",
      description:
        "Discover innate talents and intelligence profiles for better development.",
      icon: "⭐",
    },
    {
      title: "Career Guidance",
      description:
        "Use scientific insights to support educational and career planning.",
      icon: "🎯",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-white via-slate-50 to-green-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Scientific Foundation
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Brain & Finger Connection
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
            DMIT is based on the scientific study of dermatoglyphics. It helps
            understand natural abilities, learning style, personality and
            multiple intelligence through fingerprint analysis.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-200 p-6">
            <Image
              src="/images/brain-finger.jpg"
              alt="Brain Finger Connection"
              width={900}
              height={900}
              className="w-full h-auto rounded-2xl"
              priority
            />
          </div>

          {/* Right Content */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10">
            <h3 className="text-3xl font-bold text-[#006B4F]">
              What is DMIT?
            </h3>

            <p className="mt-6 text-slate-700 leading-8">
              Dermatoglyphics Multiple Intelligence Test (DMIT) is a scientific
              biometric assessment based on fingerprint patterns. It helps
              identify natural learning abilities, personality traits,
              intelligence preferences and potential career directions.
            </p>

            <p className="mt-6 text-slate-700 leading-8">
              Fingerprints are formed before birth and remain unchanged
              throughout life. Their patterns are associated with neurological
              development, making them a valuable tool for educational guidance
              and self-understanding.
            </p>

            <div className="mt-8 rounded-2xl border-l-4 border-[#006B4F] bg-[#006B4F]/10 p-6">
              <p className="text-[#006B4F] font-semibold">
                Understanding your natural strengths helps you make better
                educational and career decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl bg-white border border-slate-200 shadow-lg p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-5xl mb-5">{feature.icon}</div>

              <h4 className="text-xl font-bold text-[#006B4F]">
                {feature.title}
              </h4>

              <p className="mt-4 text-slate-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}