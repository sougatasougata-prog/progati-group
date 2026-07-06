export default function Psychometric() {
  const features = [
    {
      icon: "🧠",
      title: "Discover Hidden Strengths",
      desc: "Identify natural talents, aptitude and personality scientifically."
    },
    {
      icon: "🎯",
      title: "Choose the Right Career",
      desc: "Find the career path that matches your unique potential."
    },
    {
      icon: "📚",
      title: "Select the Right Stream",
      desc: "Science, Commerce or Arts based on data, not guesswork."
    },
    {
      icon: "💡",
      title: "Boost Self Confidence",
      desc: "Understand yourself better and make confident decisions."
    },
    {
      icon: "👨‍👩‍👧",
      title: "Support for Parents",
      desc: "Help parents make informed academic and career decisions."
    },
    {
      icon: "🚀",
      title: "Build a Better Future",
      desc: "A strong career starts with the right assessment today."
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-green-50 to-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-green-700">
          Why Psychometric Assessment?
        </h2>

        <p className="text-center text-gray-600 text-xl mt-6 max-w-3xl mx-auto">
          Scientific assessment helps students discover their true potential
          before choosing a career.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {features.map((item) => (

            <div
              key={item.title}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-3 hover:shadow-2xl transition duration-300"
            >

              <div className="text-6xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6 text-green-700">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}