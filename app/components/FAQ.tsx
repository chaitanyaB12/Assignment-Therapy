"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do you offer in-person and virtual sessions?",
    a: "Yes. I offer in-person therapy in Santa Monica as well as secure telehealth sessions for clients across California."
  },
  {
    q: "What issues do you specialize in?",
    a: "I primarily work with anxiety, trauma, burnout, perfectionism, and chronic stress using CBT, EMDR, mindfulness, and body-based approaches."
  },
  {
    q: "How long are therapy sessions?",
    a: "Individual sessions are typically 50 minutes."
  },
  {
    q: "Who do you usually work with?",
    a: "Many of my clients are professionals, creatives, and high-achieving adults who feel overwhelmed internally while appearing functional on the outside."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-6 md:px-8 py-28 md:py-32">
      <div className="max-w-4xl mx-auto">

        <h2 className="font-medium text-5xl md:text-6xl text-center mb-16">
          Frequently Asked Questions
        </h2>

        <div className="divide-y divide-primary/30">
          {faqs.map((item, i) => (
            <div key={i} className="py-8">

              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between text-left"
              >
                <span className="text-xl md:text-2xl font-medium pr-6">
                  {item.q}
                </span>

                <span className="text-3xl font-medium">
                  {openIndex === i ? "–" : "+"}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-52 opacity-100 mt-6" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-lg md:text-xl font-medium leading-relaxed">
                  {item.a}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}