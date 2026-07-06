export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f8fafc] to-[#eef7f3]" />

      {/* Top Left Blur */}
      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#006B4F]/10 blur-3xl"></div>

      {/* Bottom Right Blur */}
      <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#B7410E]/10 blur-3xl"></div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#006B4F 1px, transparent 1px), linear-gradient(90deg,#006B4F 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-32">

        {/* Company Name */}
        <div className="text-center">

          <h2 className="text-5xl md:text-6xl font-black tracking-wide text-[#006B4F]">
            PROGATI GROUP
          </h2>

          <div className="mt-3 inline-block px-6 py-2 rounded-full bg-[#B7410E]/10 border border-[#B7410E]/20">
            <span className="text-[#B7410E] font-semibold tracking-[3px] uppercase text-sm">
              Together Towards Progress
            </span>
          </div>

        </div>

        {/* Main Heading */}

        <div className="mt-20 text-center">

          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">

            <span className="text-[#0F172A]">
              Discover Your
            </span>

            <br />

            <span className="text-[#B7410E]">
              True Potential
            </span>

            <br />

            <span className="text-[#006B4F]">
              Build Your Future
            </span>

            <br />

            <span className="text-[#0F172A]">
              With Confidence.
            </span>

          </h1>

          <div className="mt-10 h-1 w-40 mx-auto rounded-full bg-gradient-to-r from-[#006B4F] to-[#B7410E]"></div>

          <p className="mt-10 max-w-4xl mx-auto text-xl leading-9 text-slate-600">

            Scientific Career Guidance through
            <span className="font-semibold text-[#006B4F]">
              {" "}Psychometric Assessment
            </span>
            {" "}and
            <span className="font-semibold text-[#B7410E]">
              {" "}DMIT
            </span>
            , helping students, graduates and professionals make informed academic and career decisions.

          </p>

        </div>

        {/* Bottom Feature Bar */}

        <div className="mt-20 grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 text-center">

            <h3 className="text-[#006B4F] text-3xl font-bold">
              Scientific
            </h3>

            <p className="mt-3 text-slate-600">
              Evidence-based career assessment.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 text-center">

            <h3 className="text-[#B7410E] text-3xl font-bold">
              Trusted
            </h3>

            <p className="mt-3 text-slate-600">
              Helping students and parents make confident decisions.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 text-center">

            <h3 className="text-[#006B4F] text-3xl font-bold">
              Future Ready
            </h3>

            <p className="mt-3 text-slate-600">
              Personalized guidance for academic and career success.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}