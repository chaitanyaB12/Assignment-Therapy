export default function Navbar() {
  return (
    <nav className="bg-[#f4efea] px-6 md:px-10 py-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <span className="font-bold text-lg md:text-xl">
          Dr. Maya Reynolds
        </span>

        <div className="space-x-6 text-sm md:text-base font-medium">
          <a href="#about" className="hover:underline">About</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>

      </div>
    </nav>
  );
}
