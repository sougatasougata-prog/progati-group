export default function FAQ() {
  const faqs = [
    {
      question: "What is a Psychometric Assessment?",
      answer:
        "A psychometric assessment is a scientific method to measure a student's aptitude, personality, interests, and abilities to help choose the right career.",
    },
    {
      question: "Who should take this assessment?",
      answer:
        "Students from Class 8 onwards, graduates, job seekers, and professionals who want career clarity can benefit from the assessment.",
    },
    {
      question: "How long does the assessment take?",
      answer:
        "The complete assessment usually takes 60–90 minutes, followed by a detailed counselling session.",
    },
    {
      question: "Will parents receive guidance?",
      answer:
        "Yes. Parents receive a detailed explanation of the assessment report along with expert career guidance.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-slate-600 mt-4">
          Everything you need to know about our assessment.
        </p>

        <div className="mt-12 space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-green-700">
                {faq.question}
              </h3>

              <p className="mt-3 text-slate-700 leading-7">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}