export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-12">

        {/* Company */}
        <div>
          <h2 className="text-3xl font-bold text-[#22C55E]">
            PROGATI GROUP
          </h2>

          <p className="mt-3 text-[#D97757] italic">
            Together Towards Progress
          </p>

          <p className="mt-6 text-gray-300 leading-8">
            We help students, graduates and professionals discover their
            strengths through Scientific Psychometric Assessment and DMIT,
            enabling confident academic and career decisions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-gray-300">
            <li><a href="#">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-6">
            Our Services
          </h3>

          <ul className="space-y-4 text-gray-300">
            <li>Psychometric Assessment</li>
            <li>DMIT Assessment</li>
            <li>Career Counselling</li>
            <li>Stream Selection</li>
            <li>Parent Guidance</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-6">
            Contact Us
          </h3>

          <div className="space-y-4 text-gray-300">

            <p>
              📍 Dinhata, Cooch Behar,<br />
              West Bengal
            </p>

            <p>
              📞 +91 8945873084
            </p>

            <p>
              ✉ progatigroup20@gmail.com
            </p>

            <p>
              🕒 Mon – Sat<br />
              10:00 AM – 7:00 PM
            </p>

          </div>
        </div>

      </div>

      <div className="border-t border-slate-700 mt-16 pt-8 text-center text-gray-400">

        © 2026 <span className="text-white font-semibold">PROGATI GROUP</span>.
        All Rights Reserved.

      </div>

    </footer>
  );
}