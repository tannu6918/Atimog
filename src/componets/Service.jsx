// export default function Services() {
//   const services = [
//     {
//       title: "Digital Marketing",
//       desc: "We help you grow your brand with data-driven marketing strategies that deliver real results.",
//       icon: "📈",
//     },
//     {
//       title: "Web Development",
//       desc: "Responsive, modern, and fast websites that convert visitors into customers.",
//       icon: "💻",
//     },
//     {
//       title: "Graphic Design",
//       desc: "Creative and professional designs that make your brand stand out from the competition.",
//       icon: "🎨",
//     },
//     {
//       title: "SEO Optimization",
//       desc: "Boost your website ranking and increase visibility with expert SEO services.",
//       icon: "🔍",
//     },
//   ];

//   return (
//     <section className="bg-black text-white py-16">
//       <div className="max-w-7xl mx-auto px-6 text-center">
        
//         {/* Section Heading */}
//         <h3 className="text-red-500 text-sm uppercase font-semibold mb-2">
//           Our Services
//         </h3>
//         <h2 className="text-4xl font-bold mb-12">
//           What We Offer
//         </h2>

//         {/* Services Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="bg-zinc-900 hover:bg-zinc-800 transition rounded-xl p-6 shadow-lg text-left"
//             >
//               <div className="text-4xl mb-4">{service.icon}</div>
//               <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
//               <p className="text-gray-400">{service.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// //////////////////////////////////

// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function Services() {
//   const servicesRef = useRef(null);

//   const services = [
//     {
//       title: "Digital Marketing",
//       desc: "We help you grow your brand with data-driven marketing strategies that deliver real results.",
//       icon: "📈",
//        popular: true,
//     },
//     {
//       title: "Web Development",
//       desc: "Responsive, modern, and fast websites that convert visitors into customers.",
//       icon: "💻",
//     },
//     {
//       title: "Graphic Design",
//       desc: "Creative and professional designs that make your brand stand out from the competition.",
//       icon: "🎨",
//     },
//     {
//       title: "SEO Optimization",
//       desc: "Boost your website ranking and increase visibility with expert SEO services.",
//       icon: "🔍",
//     },
//   ];

//   useEffect(() => {
//     const scroller = document.querySelector("[data-scroll-container]");

//     // Animate each service card one by one
//     gsap.fromTo(
//       servicesRef.current.children,
//       { y: 60, opacity: 0 },
//       {
//         y: 0,
//         opacity: 1,
//         duration: 1,
//         stagger: 0.25, // delay between cards
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: servicesRef.current,
//           scroller,
//           start: "top 80%",
//           end: "top 50%",
//           toggleActions: "play none none reverse",
//         },
//       }
//     );

//     return () => {
//       ScrollTrigger.getAll().forEach((st) => st.kill());
//     };
//   }, []);

//   return (
//     <section className="bg-black text-white py-16">
//       <div className="max-w-7xl mx-auto px-6 text-center">
        
//         {/* Section Heading */}
//         <h3 className="text-red-500 text-l uppercase font-bold mb-2">
//           Our Services
//         </h3>
//         <h2 className="text-4xl font-bold mb-12">What We Offer</h2>

//         {/* Services Grid */}
//         <div
//           ref={servicesRef}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
//         >
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className={`bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 rounded-xl p-6 shadow-lg text-left  relative ${ 
//                 service.popular ? "" : ""
//               } hover:-translate-y-2 hover:shadow-red-600/40`}
//             >
//               <div className="text-4xl mb-4">{service.icon}</div>
//               <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
//               <p className="text-gray-400">{service.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const servicesRef = useRef(null);

  const services = [
    {
      title: "Digital Marketing",
      desc: "We help you grow your brand with data-driven marketing strategies that deliver real results.",
      icon: "📈",
      popular: true, // Popular card
    },
    {
      title: "Web Development",
      desc: "Responsive, modern, and fast websites that convert visitors into customers.",
      icon: "💻",
    },
    {
      title: "Graphic Design",
      desc: "Creative and professional designs that make your brand stand out from the competition.",
      icon: "🎨",
    },
    {
      title: "SEO Optimization",
      desc: "Boost your website ranking and increase visibility with expert SEO services.",
      icon: "🔍",
    },
  ];

  useEffect(() => {
    const scroller = document.querySelector("[data-scroll-container]");

    gsap.fromTo(
      servicesRef.current.children,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: servicesRef.current,
          scroller,
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play none none reverse",
          once: false,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section id="services" className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h3 className="text-red-500 text-l uppercase font-bold mb-2">
          Our Services
        </h3>
        <h2 className="text-4xl font-bold mb-12">What We Offer</h2>

        {/* Services Grid */}
        <div
          ref={servicesRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 rounded-xl p-6 shadow-lg text-left relative ${
                service.popular ? "border-2 border-red-500" : ""
              } hover:-translate-y-2 hover:shadow-red-600/40`}
            >
              {service.popular && (
                <span className="absolute top-4 right-4 bg-red-600 text-xs font-bold px-3 py-1 rounded-full">
                  Popular
                </span>
              )}
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
