import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Pricing = () => {
  useEffect(() => {
    gsap.fromTo(
      ".pricing-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#pricing",
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      "#pricing-heading",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#pricing",
          start: "top 85%",
        },
      }
    );
  }, []);

  const tiers = [
    {
      name: "Starter Template",
      price: "$29",
      description: "Ideal for single personal projects and quick custom sites.",
      features: [
        "Fully responsive React codebase",
        "GSAP scroll & cinematic animations",
        "Pre-configured Tailwind CSS",
        "Vite build system support",
        "1 Domain License",
        "6 Months Updates & Support",
      ],
      isPopular: false,
      buttonText: "Get Starter",
    },
    {
      name: "Commercial License",
      price: "$49",
      description: "Best for professional product launches and high-converting sites.",
      features: [
        "Everything in Starter",
        "Fully customizable 3D Three.js model viewer",
        "Interactive size & color customized controls",
        "Premium Video Carousel Component",
        "Unlimited personal & 1 commercial domain",
        "Lifetime Free Updates",
        "Priority Discord support",
      ],
      isPopular: true,
      buttonText: "Buy Commercial",
    },
    {
      name: "Extended / Agency",
      price: "$149",
      description: "For agencies and teams building premium customer experiences.",
      features: [
        "Everything in Commercial",
        "Unlimited domains & projects",
        "3D original source file (.glb / Blender model)",
        "Figma UI design workspace access",
        "Whitelabeling rights",
        "1-on-1 setup assistance session",
        "24/7 dedicated enterprise support",
      ],
      isPopular: false,
      buttonText: "Buy Agency",
    },
  ];

  return (
    <section id="pricing" className="common-padding bg-zinc relative w-full overflow-hidden border-t border-gray-300/10">
      <div className="screen-max-width">
        <div className="mb-16 text-center">
          <h2 id="pricing-heading" className="text-gray text-3xl font-medium md:text-5xl lg:text-6xl">
            Choose Your License.
          </h2>
          <p className="text-gray mt-4 text-lg font-light">
            Start building immersive 3D landing pages that sell.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`pricing-card relative flex flex-col justify-between rounded-3xl p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 border ${
                tier.isPopular
                  ? "bg-blue/10 border-blue shadow-[0_0_30px_rgba(41,151,255,0.15)]"
                  : "bg-gray-300 border-gray-300/20 hover:border-gray-300/40"
              }`}
            >
              {tier.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue px-3 py-1 text-xs font-semibold text-black uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <div>
                <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                <p className="text-gray mt-2 text-sm font-light leading-relaxed">{tier.description}</p>
                <div className="my-6 flex items-baseline">
                  <span className="text-5xl font-bold text-white">{tier.price}</span>
                  <span className="text-gray ml-2 text-sm">one-time</span>
                </div>
                <ul className="space-y-4 border-t border-gray-300/10 pt-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start text-sm text-gray-200">
                      <svg
                        className="mr-3 size-5 shrink-0 text-blue"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <button
                  className={`w-full py-4 text-center text-sm font-semibold rounded-2xl transition-all duration-300 cursor-pointer ${
                    tier.isPopular
                      ? "bg-blue text-black hover:bg-transparent hover:text-blue border border-transparent hover:border-blue shadow-lg"
                      : "bg-white/10 text-white hover:bg-white hover:text-black border border-transparent"
                  }`}
                  onClick={() => alert(`Redirecting to payment for ${tier.name}...`)}
                >
                  {tier.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
