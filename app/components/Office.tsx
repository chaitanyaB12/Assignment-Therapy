import Image from "next/image";

export default function Office() {
  return (
    <section id="office" className="px-6 md:px-8 py-24 bg-amber-50">
      <div className="max-w-6xl mx-auto">

        <h2 className="font-medium text-4xl md:text-6xl text-center text-primary">
          Our Santa Monica Therapy Office
        </h2>

        <p className="text-center font-medium text-lg md:text-2xl max-w-2xl mx-auto mt-6">
          My office is a quiet, private space designed to feel calm and grounding,
          with natural light and a comfortable environment to help you feel at ease.
        </p>

        {/* Images */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="relative h-65 md:h-95 rounded-xl overflow-hidden">
            <Image
              src="/office1.jpg"
              alt="Therapy office interior with natural light in Santa Monica"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-65 md:h-95 rounded-xl overflow-hidden">
            <Image
              src="/office2.jpg"
              alt="Comfortable counseling space at Dr. Maya Reynolds’ Santa Monica office"
              fill
              className="object-cover"
            />
          </div>

        </div>

        <p className="text-center font-medium text-lg md:text-2xl mt-10">
          In-person sessions available in Santa Monica, with telehealth across California.
        </p>

      </div>
    </section>
  );
}
