import React from 'react';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaInstagram
} from "react-icons/fa";

const Contact = ({ theme }) => {
  return (
    <div
      className={`w-full min-h-screen overflow-hidden ${
        theme
          ? "bg-black text-white"
          : "bg-white text-black"
      }`}
    >
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Contact Us
        </h1>

        <p
          className={`max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed ${
            theme ? "text-gray-300" : "text-gray-600"
          }`}
        >
          Have questions, suggestions, or need support? We'd love to
          hear from you. Reach out to us anytime.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
          {/* Contact Info */}
          <div
            className={`rounded-2xl p-6 md:p-8 ${
              theme
                ? "bg-gray-900 border border-gray-800"
                : "bg-gray-100 border border-gray-200"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">
              Get In Touch
            </h2>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-start gap-4">
                <FaEnvelope className="text-xl sm:text-2xl text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">
                    Email
                  </h3>
                  <p
                    className={`text-sm sm:text-base ${
                      theme ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    1rahulhalder2026@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-xl sm:text-2xl text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">
                    Phone
                  </h3>
                  <p
                    className={`text-sm sm:text-base ${
                      theme ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    +880 1600 944493
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-xl sm:text-2xl text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">
                    Location
                  </h3>
                  <p
                    className={`text-sm sm:text-base ${
                      theme ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <h3 className="font-semibold mb-4 text-lg">
                Follow Us
              </h3>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://www.facebook.com/share/18g6BiWtZA/"
                  className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition duration-300"
                >
                  <FaFacebookF />
                </a>
                
                <a
                  href="https://www.instagram.com/rahulhalder_01?igsh=eTJ6ZzZlNnhqODln"
                  className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition duration-300"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.linkedin.com/in/rahul-halder-02a533415/"
                  className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition duration-300"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://github.com/1rahulboss"
                  className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition duration-300"
                >
                  <FaGithub />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`rounded-2xl p-6 md:p-8 ${
              theme
                ? "bg-gray-900 border border-gray-800"
                : "bg-gray-100 border border-gray-200"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">
              Send Message
            </h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className={`w-full p-3 sm:p-4 rounded-xl outline-none ${
                  theme
                    ? "bg-black border border-gray-700"
                    : "bg-white border border-gray-300"
                }`}
              />

              <input
                type="email"
                placeholder="Your Email"
                className={`w-full p-3 sm:p-4 rounded-xl outline-none ${
                  theme
                    ? "bg-black border border-gray-700"
                    : "bg-white border border-gray-300"
                }`}
              />

              <input
                type="text"
                placeholder="Subject"
                className={`w-full p-3 sm:p-4 rounded-xl outline-none ${
                  theme
                    ? "bg-black border border-gray-700"
                    : "bg-white border border-gray-300"
                }`}
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className={`w-full p-3 sm:p-4 rounded-xl outline-none resize-none ${
                  theme
                    ? "bg-black border border-gray-700"
                    : "bg-white border border-gray-300"
                }`}
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 sm:py-4 rounded-xl font-semibold transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
