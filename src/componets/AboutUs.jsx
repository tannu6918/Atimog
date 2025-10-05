import { Link } from "react-router-dom";
import React from "react";

export default function AboutUs() {
  return (
    <section id="about" className="bg-zinc-900 text-white py-20 flex items-center justify-center text-center ">
      <div className="max-w-4xl px-6">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold uppercase leading-tight mb-6">
          Use Our Services <br /> to Help Grow Your Business
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-100 mb-8">
          Solutions to help you reach and engage millions of customers at every
          stage of their journey.
        </p>

        {/* CTA Button */}
        <a
          href="#"
          className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-md text-lg shadow-lg transition"
        >
          Start Now
        </a>
      </div>
    </section>
  );
}
