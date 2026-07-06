export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-slate-50 via-white to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#B7410E] font-semibold">
            Contact Us
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#006B4F]">
            Let's Start Your Career Journey
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Whether you're a student, parent or professional, we're here to
            guide you towards informed academic and career decisions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10">

            <h3 className="text-3xl font-bold text-[#006B4F] mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">

              <div>
                <h4 className="font-semibold text-[#B7410E]">Office</h4>
                <p className="text-slate-600 mt-2">
                  Dinhata, Cooch Behar<br />
                  West Bengal, India
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#B7410E]">Phone</h4>
                <p className="text-slate-600 mt-2">
                  +91 8945873084
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#B7410E]">Email</h4>
                <p className="text-slate-600 mt-2">
                  progatigroup20@gmail.com
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#B7410E]">Working Hours</h4>
                <p className="text-slate-600 mt-2">
                  Monday – Saturday<br />
                  10:00 AM – 7:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Right Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10">

            <h3 className="text-3xl font-bold text-[#006B4F] mb-8">
              Send an Enquiry
            </h3>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:border-[#006B4F]"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="w-full border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:border-[#006B4F]"
              />

              <select
                className="w-full border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:border-[#006B4F]"
              >
                <option>Choose Assessment</option>
                <option>Psychometric Assessment</option>
                <option>DMIT Assessment</option>
              </select>

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:border-[#006B4F]"
              />

              <button
                className="w-full bg-[#006B4F] hover:bg-[#00543f] text-white py-4 rounded-xl font-semibold transition"
              >
                Send Enquiry
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}