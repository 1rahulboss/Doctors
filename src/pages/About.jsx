import React, { lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUserMd,
  FaVideo,
  FaComments,
  FaWallet,
  FaStar,
  FaShieldAlt,
  FaCode,
} from "react-icons/fa";

const About = ({ theme }) => {
  const features = [
    {
      icon: <FaUserMd size={30} />,
      title: "Verified Doctors",
      desc: "Consult experienced and verified healthcare professionals.",
    },
    {
      icon: <FaVideo size={30} />,
      title: "Video Consultation",
      desc: "Connect with doctors through high-quality video calls.",
    },
    {
      icon: <FaComments size={30} />,
      title: "Real-Time Chat",
      desc: "Instant text messaging support with doctors.",
    },
    {
      icon: <FaWallet size={30} />,
      title: "Secure Wallet",
      desc: "Recharge and pay safely using trusted payment methods.",
    },
    {
      icon: <FaStar size={30} />,
      title: "Ratings & Reviews",
      desc: "Choose doctors based on real patient feedback.",
    },
    {
      icon: <FaShieldAlt size={30} />,
      title: "Secure Platform",
      desc: "Protected communication and secure transactions.",
    },
  ];

  return (
    <div
      className={`w-full min-h-screen ${
        theme ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            About Doctors
          </h1>

          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
            Connecting patients and doctors through secure, fast, and reliable
            digital healthcare solutions.
          </p>
        </div>
      </section>

      {/* About Platform */}
      <section
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 ${
          theme ? "bg-[#222]" : "bg-white"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
              alt="Doctors App"
              className="rounded-2xl shadow-xl w-screen h-64 sm:h-80 md:h-[400px] object-cover"
              loading="lazy"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Healthcare At Your Fingertips
            </h2>

            <p className="text-base sm:text-lg mb-4 leading-relaxed">
              Doctors is a modern healthcare consultation platform that enables
              patients to connect with verified doctors through text messaging,
              audio calls, and video consultations.
            </p>

            <p className="text-base sm:text-lg mb-4 leading-relaxed">
              Our mission is to make quality healthcare accessible to everyone,
              regardless of location. Patients can search doctors by specialty,
              treatment type, disease, or doctor name and receive professional
              guidance from trusted medical experts.
            </p>

            <p className="text-base sm:text-lg leading-relaxed">
              Built with modern technologies and a secure payment system,
              Doctors provides a smooth and trustworthy healthcare experience
              for both patients and doctors.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className={`py-12 md:py-20 ${
          theme ? "bg-black" : "bg-gray-50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Platform Features
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                  theme ? "bg-[#222]" : "bg-white"
                }`}
              >
                <div className="text-blue-600 mb-4">{item.icon}</div>

                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p
                  className={`leading-relaxed ${
                    theme ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600">
                1000+
              </h3>
              <p className="mt-2 text-sm sm:text-base">Patients</p>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600">
                100+
              </h3>
              <p className="mt-2 text-sm sm:text-base">Doctors</p>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600">
                5000+
              </h3>
              <p className="mt-2 text-sm sm:text-base">Consultations</p>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600">
                4.9★
              </h3>
              <p className="mt-2 text-sm sm:text-base">
                Average Rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer */}
      <section
        className={`py-12 md:py-20 ${
          theme
            ? "bg-slate-900 text-white"
            : "bg-gray-100 text-black"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full overflow-hidden border-4 border-cyan-400 mb-6">
            <div className="developer w-full h-full"></div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About The Developer
          </h2>

          <h3 className="text-xl sm:text-2xl text-cyan-400 font-semibold mb-4">
            Rahul Halder
          </h3>

          <p className="text-base sm:text-lg leading-7 sm:leading-8 max-w-3xl mx-auto">
            I am a passionate Full Stack Developer focused on creating modern
            web and mobile applications that solve real-world problems. Doctors
            is designed to make healthcare consultation easier, faster, and more
            accessible for everyone.
          </p>

          <div className="flex justify-center mt-8">
            <div
              className={`flex flex-wrap justify-center items-center gap-2 text-center px-4 py-3 rounded-xl ${
                theme ? "bg-slate-800" : "bg-white"
              }`}
            >
              <FaCode />
              <span className="text-sm sm:text-base">
                HTML • React • Node.js • Express.js • MongoDB
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready To Get Started?
          </h2>

          <p className="text-base sm:text-lg mb-8">
            Download Doctors today and connect with trusted healthcare
            professionals anytime, anywhere.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/download"
              className="w-full sm:w-auto bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition text-center"
            >
              Download App
            </Link>

            <Link
              to="/docs"
              className="w-full sm:w-auto border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition text-center"
            >
              Documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;