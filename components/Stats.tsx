export default function Stats() {
  const stats = [
    { number: "1500+", label: "Students Guided" },
    { number: "500+", label: "Career Assessments" },
    { number: "98%", label: "Satisfied Parents" },
    { number: "10+", label: "Years of Experience" },
  ];

  return (
    <section className="bg-green-700 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Our Impact
        </h2>

        <div className="grid md:grid-cols-4 gap-10 text-center">

          {stats.map((item) => (
            <div key={item.label}>
              <h3 className="text-5xl font-bold">
                {item.number}
              </h3>

              <p className="mt-3 text-lg">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}