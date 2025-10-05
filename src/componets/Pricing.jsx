// import React from "react";

// const  Pricing = () => {
//   const plans = [
//     {
//       name: "Basic",
//       price: "$19/month",
//       features: ["1 Website", "Basic Support", "Limited Features"],
//     },
//     {
//       name: "Standard",
//       price: "$49/month",
//       features: ["5 Websites", "Priority Support", "All Core Features"],
//       popular: true,
//     },
//     {
//       name: "Premium",
//       price: "$99/month",
//       features: ["Unlimited Websites", "24/7 Support", "Advanced Features"],
//     },
//   ];

//   return (
//     <div className="bg-black py-16 px-8">
//       <h2 className="text-4xl font-bold text-center mb-10">Pricing Plans</h2>
//       <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {plans.map((plan, index) => (
//           <div
//             key={index}
//             className={`${
//               plan.popular
               
//             } bg-zinc-900 text-white  p-6 rounded-2xl shadow-lg hover:shadow-xl transition`}
//           >
//             <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
//             <p className="text-3xl font-bold mb-4">{plan.price}</p>
//             <ul className="mb-6 space-y-2 text-gray-400">
//               {plan.features.map((feature, i) => (
//                 <li key={i}>✅ {feature}</li>
//               ))}
//             </ul>
//             <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
//               Choose Plan
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Pricing;


// ///////////////////////////////////////////////////


import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Pricing = () => {
  const pricingRef = useRef(null);

  const plans = [
    {
      name: "Basic",
      price: "$19/month",
      features: ["1 Website", "Basic Support", "Limited Features"],
    },
    {
      name: "Standard",
      price: "$49/month",
      features: ["5 Websites", "Priority Support", "All Core Features"],
      popular: true,
    },
    {
      name: "Premium",
      price: "$99/month",
      features: ["Unlimited Websites", "24/7 Support", "Advanced Features"],
    },
  ];

  useEffect(() => {
    const scroller = document.querySelector("[data-scroll-container]");

    // Animate cards one by one when they enter view
    gsap.fromTo(
      pricingRef.current.children,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: pricingRef.current,
          scroller,
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section  id="pricing" className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h3 className="text-red-500 text-l uppercase font-bold mb-2">
          Our Pricing
        </h3>
        <h2 className="text-4xl font-bold mb-12">Choose Your Plan</h2>

        {/* Pricing Grid */}
        <div
          ref={pricingRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 rounded-xl p-8 shadow-lg text-left relative ${
                plan.popular ? "border-2 border-red-500" : ""
              } hover:-translate-y-2 hover:shadow-red-600/40`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-red-600 text-xs font-bold px-3 py-1 rounded-full">
                  Popular
                </span>
              )}

              <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold mb-4">{plan.price}</p>
              <ul className="mb-6 space-y-2 text-gray-400">
                {plan.features.map((feature, i) => (
                  <li key={i}>✅ {feature}</li>
                ))}
              </ul>

              <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition w-full">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;



