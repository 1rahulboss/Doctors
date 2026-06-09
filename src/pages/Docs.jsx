import React from 'react';
import {
  FaUserMd,
  FaComments,
  FaVideo,
  FaWallet,
  FaSearch,
  FaStar,
  FaShieldAlt,
} from "react-icons/fa";

const Docs = ({ theme }) => {
  const docs = [
    {
      icon: <FaUserMd />,
      title: "Doctor Registration",
      text: "Doctors can create professional profiles with qualifications, specialization, experience, and verification documents.",
    },
    {
      icon: <FaSearch />,
      title: "Find Doctors",
      text: "Search doctors by specialty, disease, treatment type, or doctor name and choose the best healthcare professional.",
    },
    {
      icon: <FaComments />,
      title: "Text Consultation",
      text: "Communicate securely with doctors through real-time messaging.",
    },
    {
      icon: <FaVideo />,
      title: "Audio & Video Calls",
      text: "Get professional medical advice through high-quality audio and video consultations.",
    },
    {
      icon: <FaWallet />,
      title: "Wallet System",
      text: "Recharge your wallet using bKash, Nagad, or Rocket and pay securely for consultations.",
    },
    {
      icon: <FaStar />,
      title: "Ratings & Reviews",
      text: "Rate doctors and read reviews from other patients before consulting.",
    },
  ];

  const doctorWorkflow = [
    "Create an account as a Doctor.",
    "Complete your personal and professional information.",
    "Create and customize your profile.",
    "Set your consultation fees.",
    "Receive consultation requests from patients.",
    "Provide chat, audio, or video consultations.",
  ];

  const patientWorkflow = [
    "Create an account as a Patient.",
    "Search and select a doctor.",
    "Recharge your wallet.",
    "Start a consultation session.",
    "Chat, call, or video call the doctor.",
    "Rate and review your experience.",
  ];

  return (
    <div
      className={`w-full min-h-screen overflow-hidden ${
        theme
          ? "bg-black text-white"
          : "bg-white text-black"
      }`}
    >
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Doctors Documentation
        </h1>

        <p
          className={`max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed ${
            theme ? "text-gray-300" : "text-gray-600"
          }`}
        >
          Learn how Doctors works, explore platform features,
          understand consultation workflows, payments,
          security, and more.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 md:pb-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12">
          Core Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {docs.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 ${
                theme
                  ? "bg-gray-900 border border-gray-800"
                  : "bg-gray-100 border border-gray-200 shadow-sm"
              }`}
            >
              <div className="text-blue-500 text-3xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-lg sm:text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p
                className={`leading-relaxed text-sm sm:text-base ${
                  theme ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section
        className={`py-12 sm:py-16 md:py-20 ${
          theme ? "bg-gray-950" : "bg-gray-50"
        }`}
      >
        {/* Doctor Workflow */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12">
            Doctor Workflow
          </h2>

          <div className="space-y-4 md:space-y-6">
            {doctorWorkflow.map((step, index) => (
              <div
                key={index}
                className={`p-4 sm:p-5 rounded-xl ${
                  theme
                    ? "bg-gray-900 border border-gray-800"
                    : "bg-white border border-gray-200 shadow-sm"
                }`}
              >
                <span className="font-bold text-blue-500">
                  Step {index + 1}:
                </span>{" "}
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* Patient Workflow */}
        <div className="mt-12 md:mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12">
            Patient Consultation Workflow
          </h2>

          <div className="space-y-4 md:space-y-6">
            {patientWorkflow.map((step, index) => (
              <div
                key={index}
                className={`p-4 sm:p-5 rounded-xl ${
                  theme
                    ? "bg-gray-900 border border-gray-800"
                    : "bg-white border border-gray-200 shadow-sm"
                }`}
              >
                <span className="font-bold text-blue-500">
                  Step {index + 1}:
                </span>{" "}
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center">
          Consultation Pricing
        </h2>

        <div
          className={`max-w-3xl mx-auto rounded-2xl p-6 sm:p-8 md:p-10 text-center ${
            theme
              ? "bg-gray-900 border border-gray-800"
              : "bg-gray-100 border border-gray-200 shadow-sm"
          }`}
        >
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-500 mb-6">
            ৳538
          </h3>

          <div className="space-y-3">
            <p
              className={`text-sm sm:text-base ${
                theme ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Patient pays ৳538 per consultation.
            </p>

            <p
              className={`text-sm sm:text-base ${
                theme ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Platform commission: ৳39
            </p>

            <p
              className={`text-sm sm:text-base ${
                theme ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Doctor receives: ৳499
            </p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section
        className={`py-12 sm:py-16 md:py-20 ${
          theme ? "bg-gray-950" : "bg-gray-50"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaShieldAlt className="text-5xl sm:text-6xl md:text-7xl text-blue-500 mx-auto mb-6" />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
            Security & Privacy
          </h2>

          <p
            className={`text-base sm:text-lg leading-relaxed max-w-3xl mx-auto ${
              theme ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Doctors uses secure authentication, protected payments,
            encrypted communication, and modern technologies to
            ensure patient and doctor privacy. All consultations
            and payment transactions are handled securely to
            maintain trust and confidentiality.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Docs;