// import React from "react";

// const Contact = () => {
//   return (
//     <section className="py-12 bg-black">
//       <div className="max-w-6xl mx-auto px-6">
//         <h2 className="text-4xl font-bold text-center text-white mb-6">
//           Contact Us
//         </h2>
//         <p className="text-center text-white mb-12">
//           Have questions? We'd love to hear from you. Fill out the form below
//           and we’ll get back to you shortly.
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
//           {/* Left Side Info */}
//           <div className="space-y-6 ">
//             <div className="  bg-zinc-900  shadow-md p-6 rounded-2xl">
//               <h3 className="text-xl font-semibold text-gray-200 mb-2">
//                 📍 Address
//               </h3>
//               <p className="text-gray-400">
//                 JP Institute of Engineering and Technology, <br /> Meerut, India
//               </p>
//             </div>

//             <div className="bg-zinc-900 shadow-md p-6 rounded-2xl">
//               <h3 className="text-xl font-semibold text-gray-200 mb-2">
//                 📞 Phone
//               </h3>
//               <p className="text-gray-400">+91 98765 43210</p>
//             </div>

//             <div className="bg-zinc-900 shadow-md p-6 rounded-2xl">
//               <h3 className="text-xl font-semibold text-gray-200 mb-2">
//                 📧 Email
//               </h3>
//               <p className="text-gray-400">support@example.com</p>
//             </div>
//           </div>

//           {/* Right Side Form */}
//           <form className="bg-zinc-900 shadow-md rounded-2xl p-8 space-y-6">
//             <div>
//               <label
//                 htmlFor="name"
//                 className="block text-sm font-medium text-gray-200"
//               >
//                 Name
//               </label>
//               <input
//                 type="text"
//                 id="name"
//                 placeholder="Your Name"
//                 className="mt-2 w-full px-4 py-2    border rounded-lg focus:ring-2  text-gray-400  focus:outline-none bg-zinc-800"
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-200"
//               >
//                 Email
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 placeholder="your@email.com"
//                 className="mt-2 w-full px-4 py-2 border rounded-lg focus:ring-2 text-gray-400 focus:outline-none bg-zinc-800"
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="message"
//                 className="block text-sm font-medium text-gray-200"
//               >
//                 Message
//               </label>
//               <textarea
//                 id="message"
//                 rows="4"
//                 placeholder="Write your message..."
//                 className="mt-2 w-full px-4 py-2 border rounded-lg focus:ring-2  text-gray-400 focus:outline-none bg-zinc-800"
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;


import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const contactRef = useRef(null);

  useEffect(() => {
    const scroller = document.querySelector("[data-scroll-container]");

    gsap.fromTo(
      contactRef.current.children,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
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
    <section  id="contact" className="py-12 bg-black">
      <div className="max-w-6xl mx-auto px-6" ref={contactRef}>
        <h2 className="text-4xl font-bold text-center text-red-500 mb-6">
          Contact Us
        </h2>
        <p className="text-center text-white mb-12">
          Have questions? We'd love to hear from you. Fill out the form below
          and we’ll get back to you shortly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Side Info */}
          <div className="space-y-6">
            {[
              {
                title: "📍 Address",
                content: (
                  <>
                    JP Institute of Engineering and Technology, <br />
                    Meerut, India
                  </>
                ),
              },
              { title: "📞 Phone", content: "+91 98765 43210" },
              { title: "📧 Email", content: "support@example.com" },
            ].map((info, idx) => (
              <div
                key={idx}
                className="bg-zinc-900 shadow-lg hover:shadow-red-600/40 transition-all rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold text-gray-200 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-400">{info.content}</p>
              </div>
            ))}
          </div>

          {/* Right Side Form */}
          <form className="bg-zinc-900 shadow-lg hover:shadow-red-600/40 transition-all rounded-2xl p-8 space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-200"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Your Name"
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:ring-2 text-gray-400 focus:outline-none bg-zinc-800"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-200"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="your@email.com"
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:ring-2 text-gray-400 focus:outline-none bg-zinc-800"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-200"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="4"
                placeholder="Write your message..."
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:ring-2 text-gray-400 focus:outline-none bg-zinc-800"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

