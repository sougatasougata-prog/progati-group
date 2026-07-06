export default function Process() {
  const steps = [
    {
      no: "01",
      title: "Book Assessment",
      desc: "Choose Psychometric Assessment or DMIT and schedule your appointment.",
    },
    {
      no: "02",
      title: "Take the Assessment",
      desc: "Complete the scientific assessment with our expert guidance.",
    },
    {
      no: "03",
      title: "Receive Your Report",
      desc: "Get a detailed analysis of strengths, aptitude, interests and personality.",
    },
    {
      no: "04",
      title: "Expert Counselling",
      desc: "Our counsellors explain the report and answer all your questions.",
    },
    {
      no: "05",
      title: "Career Roadmap",
      desc: "Receive personalized academic and career recommendations.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Our Process
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            How It Works
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            A simple, scientific and structured process to help you make
            confident academic and career decisions.
          </p>

        </div>

        <div className="grid md:grid-cols-5 gap-8">

          {steps.map((step) => (

            <div
              key={step.no}
              className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition"
            >

              <div className="w-16 h-16 rounded-full bg-[#006B4F] text-white flex items-center justify-center text-2xl font-bold mx-auto">
                {step.no}
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#006B4F]">
                {step.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-7">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}