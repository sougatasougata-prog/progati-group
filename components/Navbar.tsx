import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="PROGATI GROUP"
            width={52}
            height={52}
          />

          <div>
            <h1 className="text-2xl font-bold text-emerald-700">
              PROGATI GROUP
            </h1>

            <p className="text-sm text-[#B7410E] font-medium tracking-wide italic">
  Together Towards Progress
</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-10">

          <a
            href="#"
            className="text-slate-800 font-semibold hover:text-emerald-700 transition"
          >
            Home
          </a>

          <a
            href="#about"
            className="text-slate-800 font-semibold hover:text-emerald-700 transition"
          >
            About
          </a>

          <a
            href="#services"
            className="text-slate-800 font-semibold hover:text-emerald-700 transition"
          >
            Services
          </a>

          <a
            href="#contact"
            className="text-slate-800 font-semibold hover:text-emerald-700 transition"
          >
            Contact
          </a>

        </nav>

      </div>
    </header>
  );
}