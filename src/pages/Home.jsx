import React from 'react';
import Hero from "../components/Hero";
import Button from "../components/Button";

const Home = ({ theme }) => {
  return (
    <div
      className={`w-full min-h-screen ${
        theme ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <Hero />

      <section
        className={`w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-12 sm:py-16 md:py-20 ${
          theme ? "bg-black text-white" : "bg-white text-black"
        }`}
      >
        <div className="w-full max-w-6xl text-center">
          <h1 className="font-semibold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
            An extensible, wonderful telemedicine app for Android and iOS
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto">
            Connect with doctors instantly, schedule appointments, manage
            prescriptions, and access healthcare services from anywhere.
          </p>

          <div className="mt-8 sm:mt-10 flex justify-center">
            <Button />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;