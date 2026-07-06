export default function Parents() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <img
            src="/parents.jpg"
            alt="Parents and Student"
            className="rounded-3xl shadow-xl w-full"
          />
        </div>

        <div>

          <h2 className="text-4xl font-bold text-green-700">
            A Better Future Begins with the Right Guidance
          </h2>

          <p className="mt-6 text-lg text-gray-700 leading-8">
            Every child has unique strengths. Our scientific psychometric
            assessment helps parents understand their child's aptitude,
            interests and personality before making important academic and
            career decisions.
          </p>

          <ul className="mt-8 space-y-4 text-lg text-slate-800 font-medium">
            <li>✅ Scientific Career Assessment</li>
            <li>✅ Personalized Career Guidance</li>
            <li>✅ Stream Selection Support</li>
            <li>✅ Parent Counselling</li>
          </ul>

          <button className="mt-10 bg-green-700 text-white px-8 py-4 rounded-full hover:bg-green-800 transition">
            Book an Assessment
          </button>

        </div>

      </div>
    </section>
  );
}