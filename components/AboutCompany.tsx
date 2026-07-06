export default function AboutCompany() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Who We Are
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            About PROGATI GROUP
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-4xl mx-auto leading-8">
            PROGATI GROUP is committed to helping students, graduates and
            professionals discover their true potential through Scientific
            Psychometric Assessment and DMIT. We empower individuals to make
            informed academic and career decisions with confidence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10">
            <h3 className="text-3xl font-bold text-[#006B4F] mb-6">
              Our Mission
            </h3>

            <p className="text-slate-600 leading-8">
              To provide scientific career guidance that helps every individual
              understand their strengths, interests, personality and natural
              abilities before making important educational and career choices.
            </p>

            <div className="mt-8 h-1 w-24 bg-[#B7410E] rounded-full"></div>
          </div>

          {/* Right Grid */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="font-bold text-[#006B4F] text-xl">
                Mission
              </h4>
              <p className="mt-3 text-slate-600">
                Scientific guidance for every student.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
              <div className="text-4xl mb-4">🌍</div>
              <h4 className="font-bold text-[#006B4F] text-xl">
                Vision
              </h4>
              <p className="mt-3 text-slate-600">
                Creating confident future leaders.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
              <div className="text-4xl mb-4">🧠</div>
              <h4 className="font-bold text-[#006B4F] text-xl">
                Scientific
              </h4>
              <p className="mt-3 text-slate-600">
                Reliable assessment based on research.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="font-bold text-[#006B4F] text-xl">
                Values
              </h4>
              <p className="mt-3 text-slate-600">
                Integrity, trust and lifelong support.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}