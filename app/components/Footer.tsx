export default function Footer() {
  return (
    <footer className="bg-stone-200 px-6 md:px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <p className="text-sm opacity-70">
          © 2026 Dr. Maya Reynolds, PsyD — Santa Monica, CA
        </p>

        <div className="space-x-6 text-sm font-medium">
          <a href="#about" className="hover:underline">About</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>

      </div>
    </footer>
  );
}
