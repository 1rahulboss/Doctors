import React from 'react';

const Hero = () => {
  return (
    <section className="hero-header w-full bg-blue-600 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-[70vh] sm:min-h-[75vh] lg:min-h-[85vh] flex items-center">
          <div className="w-full max-w-5xl text-center lg:text-left">
            <h5 className="inline-block text-white uppercase border-b-4 border-white/30 pb-1 mb-4 sm:mb-6 font-semibold tracking-wider text-xs sm:text-sm md:text-base">
              Welcome To Doctors.
            </h5>

            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight mb-6 sm:mb-8">
              Best Healthcare Solution In Your City
            </h1>

            <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 mb-8">
              Connect with verified doctors, schedule appointments,
              chat instantly, and receive quality healthcare from
              anywhere at any time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <a
                href="#"
                className="w-full sm:w-auto text-center bg-white text-blue-600 px-8 py-3 md:px-10 md:py-4 rounded-full font-medium hover:bg-gray-100 transition duration-300"
              >
                Find Doctor
              </a>

              <a
                href="#"
                className="w-full sm:w-auto text-center border-2 border-white text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-medium hover:bg-white hover:text-blue-600 transition duration-300"
              >
                Appointment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;