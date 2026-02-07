import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-white px-6 md:px-8 py-24 md:py-28">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* IMAGE */}
        <div className="relative mx-auto rounded-3xl overflow-hidden
          w-70 h-95
          md:w-130 md:h-180
          md:-translate-y-6
        ">
          <Image
            src="/maya.jpg"
            alt="Dr. Maya Reynolds, licensed clinical psychologist in Santa Monica"
            fill
            className="object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="text-center md:text-left">

          <h2 className="font-extrabold leading-tight
            text-4xl
            md:text-5xl
          ">
            Meet Dr. Maya Reynolds, PsyD
          </h2>

          <p className="mt-6 md:mt-8 text-base md:text-xl font-semibold leading-relaxed max-w-lg mx-auto md:mx-0">
            I’m a licensed clinical psychologist in Santa Monica helping adults who
            appear “fine” on the outside while quietly struggling with anxiety,
            trauma, or burnout.
          </p>

          <p className="mt-5 md:mt-6 text-base md:text-xl font-semibold leading-relaxed max-w-lg mx-auto md:mx-0">
            My approach is warm, collaborative, and grounded, integrating CBT,
            EMDR, mindfulness, and body-based techniques to support both emotional
            and nervous system healing.
          </p>

          <div className="mt-8 md:mt-12 flex justify-center md:justify-start">
            <button className="border border-primary px-8 md:px-10 py-4 md:py-5 text-base md:text-lg rounded-full font-semibold tracking-wide hover:bg-emerald-900 hover:text-white transition-all">
              Learn More About My Approach
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
