import React from 'react';
import { FaApple, FaAndroid } from "react-icons/fa";

const Download = ({ theme }) => {
  const platforms = [
    {
      icon: <FaApple />,
      name: "macOS",
      version: "Intel & M Series",
    },
    {
      icon: <FaAndroid />,
      name: "Android",
      version: "Android 8+",
    },
  ];

  const features = [
    {
      title: "Healthcare at Your Fingertips",
      text: "Consult experienced doctors anytime, anywhere using your smartphone.",
    },
    {
      title: "Verified Medical Experts",
      text: "Every doctor goes through a verification process to ensure quality healthcare services.",
    },
    {
      title: "Text, Audio & Video Consultation",
      text: "Choose the communication method that works best for your medical needs.",
    },
    {
      title: "Fast & Easy Doctor Search",
      text: "Find specialists instantly by disease, treatment type, specialty, or doctor name.",
    },
    {
      title: "Secure Wallet & Payments",
      text: "Enjoy safe transactions and easy wallet recharge with popular payment methods.",
    },
    {
      title: "Trusted by Patients",
      text: "Read authentic reviews and ratings to confidently choose the right healthcare professional.",
    },
  ];

  return (
    <div
      className={`relative w-full min-h-screen py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 transition-all duration-300 overflow-hidden ${
        theme
          ? "bg-[#020817] text-white"
          : "bg-white text-gray-900"
      }`}
    >
      {/* Background Blur */}
      {theme && (
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 left-0 sm:left-20 w-60 sm:w-96 h-60 sm:h-96 bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-indigo-600/20 rounded-full blur-[180px]" />
        </div>
      )}

      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/20 text-blue-500 text-sm font-medium">
            Download App
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-6 leading-tight">
            Download Doctors App
          </h1>

          <p
            className={`max-w-2xl mx-auto mt-5 text-sm sm:text-base md:text-lg ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Download the latest version of Doctors App and connect with
            experienced healthcare professionals anytime, anywhere.
          </p>
        </div>

        {/* Hero Card */}
        <div
          className={`rounded-3xl p-6 sm:p-8 md:p-12 lg:p-14 mb-16 md:mb-20 backdrop-blur-xl ${
            theme
              ? "bg-white/5 border border-white/10"
              : "bg-gray-100 border border-gray-300 shadow-xl"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Fast, Secure &
                <br />
                Always Available
              </h2>

              <p
                className={`mb-8 text-sm sm:text-base md:text-lg ${
                  theme ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Download the latest version of Doctors App and get treatment
                from verified healthcare professionals through chat, voice,
                and video consultations.
              </p>

              <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-full font-semibold">
                Download Now
              </button>
            </div>

            <div className="flex justify-center">
              <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl md:text-4xl font-bold">
                    App
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Platforms */}
        <section>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12">
            Available Platforms
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {platforms.map((item, index) => (
              <div
                key={index}
                className={`rounded-3xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 ${
                  theme
                    ? "bg-white/5 border border-white/10"
                    : "bg-gray-100 border border-gray-300 shadow-md"
                }`}
              >
                <div className="text-4xl md:text-5xl text-center mb-5 text-blue-500">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold text-center">
                  {item.name}
                </h3>

                <p
                  className={`text-sm text-center mt-2 ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {item.version}
                </p>

                <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition">
                  Download
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mt-16 md:mt-24">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-12">
            Why Download Doctors App?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`rounded-3xl p-6 md:p-8 ${
                  theme
                    ? "bg-white/5 border border-white/10"
                    : "bg-gray-100 border border-gray-300 shadow-md"
                }`}
              >
                <h3 className="text-xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p
                  className={`leading-relaxed ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="mt-16 md:mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500">
                200K+
              </h3>
              <p className={theme ? "text-gray-400" : "text-gray-600"}>
                Downloads
              </p>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500">
                250K+
              </h3>
              <p className={theme ? "text-gray-400" : "text-gray-600"}>
                Happy Users
              </p>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500">
                2000+
              </h3>
              <p className={theme ? "text-gray-400" : "text-gray-600"}>
                Consultations
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Download;