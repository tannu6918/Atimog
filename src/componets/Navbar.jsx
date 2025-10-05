// import { useState } from "react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-black text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">

//           {/* Logo */}
//           <div className="flex-shrink-0 text-2xl font-bold">
//             AMTIOG
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex space-x-6 items-center">
//             <a href="#" className="hover:text-red-500 transition">Home</a>
//             <a href="#" className="hover:text-red-500 transition">About Us</a>
//             <a href="#" className="hover:text-red-500 transition">Services</a>
         
//             <a href="#" className="hover:text-red-500 transition">Pricing</a>

//             {/* Contact Button */}
//             <a
//               href="#"
//               className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-semibold"
//             >
//               Contact Us
//             </a>
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-white focus:outline-none"
//             >
//               {isOpen ? (
//                 // Close Icon
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               ) : (
//                 // Hamburger Icon
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M4 6h16M4 12h16M4 18h16"
//                   />
//                 </svg>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-black px-4 pt-2 pb-4 space-y-2">
//           <a href="#" className="block hover:text-red-500">Home</a>
//           <a href="#" className="block hover:text-red-500">About Us</a>
//           <a href="#" className="block hover:text-red-500">Services</a>
//           <a href="#" className="block hover:text-red-500">Contact-Us</a>
//           <a href="#" className="block hover:text-red-500">Pricing</a>
//           <a
//             href="#"
//             className="block bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-semibold text-center"
//           >
//             Contact Us
//           </a>
//         </div>
//       )}
//     </nav>
//   );
// }


import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -80; // offset for fixed navbar
      const y =
        section.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setIsOpen(false); // close mobile menu after click
  };

  return (
    <nav className="bg-black text-white fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold cursor-pointer" onClick={() => scrollToSection("home")}>
            AMTIOG
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
           
            <button onClick={() => scrollToSection("about")} className="hover:text-red-500 transition">About Us</button>
            <button onClick={() => scrollToSection("services")} className="hover:text-red-500 transition">Services</button>
            <button onClick={() => scrollToSection("pricing")} className="hover:text-red-500 transition">Pricing</button>
            <button onClick={() => scrollToSection("contact")} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-semibold">
              Contact Us
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black px-4 pt-2 pb-4 space-y-2">
          
          <button onClick={() => scrollToSection("about")} className="block hover:text-red-500">About Us</button>
          <button onClick={() => scrollToSection("services")} className="block hover:text-red-500">Services</button>
          <button onClick={() => scrollToSection("pricing")} className="block hover:text-red-500">Pricing</button>
          <button onClick={() => scrollToSection("contact")} className="block hover:text-red-500">Contact Us</button>
        </div>
      )}
    </nav>
  );
}


