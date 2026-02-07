import Image from "next/image";

const services = [
  {
    title: "Anxiety & Panic Therapy",
    desc: "Support for chronic worry, racing thoughts, body tension, and panic using CBT, mindfulness, and nervous system regulation.",
    image: "/service1.jpg"
  },
  {
    title: "Trauma & EMDR Therapy",
    desc: "Carefully paced trauma work for single-incident and complex trauma, focused on safety, stabilization, and long-term healing.",
    image: "/service2.jpg"
  },
  {
    title: "Burnout & Perfectionism",
    desc: "Therapy for professionals and creatives experiencing exhaustion, high internal pressure, and emotional burnout.",
    image: "/service3.jpg"
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-secondary px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">

        <h2 className="font-extrabold text-4xl md:text-5xl text-center mb-14 md:mb-20">
          My Specialties
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s) => (
            <div
              key={s.title}
              className="border border-primary/40 bg-stone-300 p-10 md:p-12 flex flex-col items-center text-center h-115 md:h-140 justify-between"
            >
              <div>
                <h3 className="font-heading text-xl md:text-2xl">
                  {s.title}
                </h3>

                <p className="mt-4 md:mt-6 text-base md:text-lg leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="w-44 h-44 md:w-56 md:h-56 relative rounded-full overflow-hidden mt-8">
                <Image src={s.image} alt={s.title} fill className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
