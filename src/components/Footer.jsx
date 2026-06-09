import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = ({ theme }) => {
  return (
    <footer
  className={`w-full py-8 transition-all duration-300 ${
    theme
      ? "bg-gray-950 text-white border-t border-gray-800"
      : "bg-white text-gray-800 border-t border-gray-200"
  }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo / Brand */}
          <div>
            <h2 className="ml-6 text-2xl font-bold">
              Our<span className="ml-2 text-blue-500">Doctors</span>
            </h2>
            <p className="text-sm opacity-70 mt-1">
              Have high level experiences.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/" className="hover:text-blue-500 transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-blue-500 transition">
              About
            </Link>
            <Link to="/services" className="hover:text-blue-500 transition">
              Services
            </Link>
            <Link to="/contact" className="hover:text-blue-500 transition">
              Contact
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/share/18g6BiWtZA/"
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/rahulhalder_01?igsh=eTJ6ZzZlNnhqODln"
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/in/rahul-halder-02a533415/"
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://github.com/1rahulboss"
              className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`justify-center items-center mt-9 pt-6 text-center text-sm ${
            theme ? "border-t border-gray-800" : "border-t border-gray-200"
          }`}
        >
          &copy; {new Date().getFullYear()} All Rights Reserved | Created by{" "}
          <Link to="/" className="text-blue-500 font-medium">
            Rahul
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;