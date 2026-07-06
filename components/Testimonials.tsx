export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          What Students & Parents Say
        </h2>

        <p className="text-center text-slate-600 mt-4 text-lg">
          Trusted by students and parents for scientific career guidance.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Testimonial 1 */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <p className="text-slate-700 italic">
              "The psychometric assessment helped my daughter choose the right stream with confidence."
            </p>

            <h4 className="mt-6 text-xl font-bold text-green-700">
              Mrs. Ananya Roy
            </h4>

            <p className="text-gray-500">
              Parent
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <p className="text-slate-700 italic">
              "I finally understood my strengths and selected the right career path."
            </p>

            <h4 className="mt-6 text-xl font-bold text-green-700">
              Rahul Das
            </h4>

            <p className="text-gray-500">
              Student
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <p className="text-slate-700 italic">
              "Professional counselling and scientific assessment made the decision easy."
            </p>

            <h4 className="mt-6 text-xl font-bold text-green-700">
              Mr. S. Chatterjee
            </h4>

            <p className="text-gray-500">
              Parent
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}