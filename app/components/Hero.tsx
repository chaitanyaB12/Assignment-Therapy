import Image from "next/image";


export default function Hero() {
  return (
    <section className="bg-secondary px-6 md:px-8 py-16 md:py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* IMAGE */}
        <div className="relative mx-auto rounded-3xl overflow-hidden
          w-70 h-95
          md:w-130 md:h-180
          md:-translate-y-6
        ">
          <Image
            src="/hero.jpg"
            alt="Calm therapeutic setting"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* COPY */}
        <div className="text-center md:text-left">

          <h1 className="font-extrabold leading-tight
            text-4xl
            md:text-7xl
          ">
            Anxiety & Trauma Therapy in Santa Monica
          </h1>

          <p className="mt-5 md:mt-6 text-base md:text-lg font-semibold max-w-md mx-auto md:mx-0">
            Support for adults feeling overwhelmed by anxiety, burnout, or the
            lasting effects of trauma — in a calm, grounded space.
          </p>

          <div className="mt-8 md:mt-10 flex justify-center md:justify-start">
            <button className="border border-primary px-8 md:px-10 py-4 md:py-5 text-base md:text-lg rounded-full font-semibold tracking-wide hover:bg-emerald-900 hover:text-white transition-all">
              Connect With Me
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
