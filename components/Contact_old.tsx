export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-r from-green-700 to-green-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Contact PROGATI GROUP
        </h2>

        <p className="text-center mt-4 text-green-100">
          We'd love to help you choose the right career path.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mt-16">

          {/* Contact Details */}
          <div>
            <h3 className="text-2xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6 text-lg">

              <p>📞 +91 89458 73084</p>

              <p>📧 progatigroup20@gmail.com</p>

              <p>
                📍 Dinhata, Cooch Behar,
                West Bengal, India
              </p>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl p-4 text-black"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl p-4 text-black"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl p-4 text-black"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full border rounded-xl p-4 text-black"
              />

              <button
                className="w-full bg-green-700 text-white py-4 rounded-xl hover:bg-green-800 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}