export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          Why Choose PROGATI GROUP?
        </h2>

        <p className="text-center text-slate-700 mt-4 text-lg">
          Helping students discover their strengths and choose the right career.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Card 1 */}
          <div className="bg-green-50 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
            <div className="text-5xl">🎯</div>

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Career Guidance
            </h3>

            <p className="mt-4 text-slate-700 leading-7">
              Get personalized guidance to choose the right academic stream
              and career path based on your strengths and interests.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-yellow-50 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
            <div className="text-5xl">🧠</div>

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Psychometric Assessment
            </h3>

            <p className="mt-4 text-slate-700 leading-7">
              Scientific assessment to identify aptitude, personality,
              interests, learning style and hidden potential.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-blue-50 rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
            <div className="text-5xl">🚀</div>

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Career Planning
            </h3>

            <p className="mt-4 text-slate-700 leading-7">
              Receive a personalized career roadmap with the best courses,
              colleges and future career opportunities.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}