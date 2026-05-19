import React, { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    gsap.fromTo(
      ".faq-item",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#faq",
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      "#faq-heading",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#faq",
          start: "top 85%",
        },
      }
    );
  }, []);

  const faqs = [
    {
      question: "What tech stack is used in this template?",
      answer: "The template is built using modern front-end technologies: React, Vite, Tailwind CSS, Three.js, React Three Fiber (R3F), and GSAP (GreenSock Animation Platform) for high-performance timeline and scroll-based cinematic animations.",
    },
    {
      question: "Does the template include the 3D model files?",
      answer: "Yes! The Commercial and Extended/Agency licenses include fully pre-optimized 3D models (.glb format) in the public assets. The Extended/Agency license also includes original high-fidelity Blender files and Figma UI designs.",
    },
    {
      question: "Is it easy to change colors, models, and texts?",
      answer: "Absolutely. All main text, color options, sizes, and model options are centralized inside a simple, well-documented constants file: `src/constants/index.js`. You can swap resources, copy lists, and make brand changes in under 5 minutes without writing deep logic.",
    },
    {
      question: "Are the animations optimized for mobile screens?",
      answer: "Yes, all animations are fully responsive. GSAP scroll triggers and Three.js canvases are optimized to load lightweight assets, scale dynamically, and toggle animation densities on mobile screens to preserve memory and battery life.",
    },
    {
      question: "Can I use this template for client websites?",
      answer: "Yes, the Commercial license allows you to build a commercial project for yourself or a client. If you are an agency creating multiple client sites, the Extended/Agency license grants unlimited commercial deployments.",
    },
    {
      question: "How do I deploy this template on my own hosting?",
      answer: "Since it is a standard Vite React project, you can deploy it instantly with one command. Simply run `npm run build` and drag the `dist` folder onto Surge, Netlify, Vercel, Cloudflare Pages, or AWS S3.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="common-padding bg-zinc relative w-full overflow-hidden border-t border-gray-300/10">
      <div className="screen-max-width">
        <div className="mb-16 text-center">
          <h2 id="faq-heading" className="text-gray text-3xl font-medium md:text-5xl lg:text-6xl">
            Frequently Asked Questions.
          </h2>
          <p className="text-gray mt-4 text-lg font-light">
            Everything you need to know about the template.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="faq-item rounded-2xl bg-gray-300 border border-gray-300/10 transition-all duration-300"
              >
                <button
                  className="flex w-full items-center justify-between p-6 text-left cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-lg font-semibold text-white md:text-xl">
                    {faq.question}
                  </span>
                  <span
                    className={`ml-4 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-white transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-blue/10 text-blue" : ""
                    }`}
                  >
                    <svg
                      className="size-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[300px] border-t border-gray-300/10" : "max-h-0"
                  }`}
                >
                  <p className="text-gray p-6 text-base font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
