import React, { useState } from 'react';

const Button = () => {
  const [counter, setCounter] = useState(() => {
    const saved = localStorage.getItem("Count");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [stars, setStars] = useState(() => {
    const saved = localStorage.getItem("Counts");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [forks, setForks] = useState(() => {
    const saved = localStorage.getItem("Countss");
    return saved ? parseInt(saved, 10) : 0;
  });

  const incrementDownload = () => {
    setCounter((prev) => {
      const newVal = prev + 1;
      localStorage.setItem("Count", newVal);
      return newVal;
    });
  };

  const incrementStars = () => {
    setStars((prev) => {
      const newVal = prev + 1;
      localStorage.setItem("Counts", newVal);
      return newVal;
    });
  };

  const incrementForks = () => {
    setForks((prev) => {
      const newVal = prev + 1;
      localStorage.setItem("Countss", newVal);
      return newVal;
    });
  };

  const Card = ({ title, count, onClick, color }) => (
    <div
      className={`w-full sm:w-auto flex items-center justify-between gap-4 border rounded-xl px-4 sm:px-6 py-3 sm:py-4 ${color}`}
    >
      <button
        onClick={onClick}
        className="text-sm sm:text-lg md:text-xl font-medium whitespace-nowrap"
      >
        {title}
      </button>

      <div className="h-6 w-px bg-gray-400" />

      <span className="text-sm sm:text-lg md:text-xl font-semibold min-w-[30px] text-center">
        {count}
      </span>
    </div>
  );

  return (
    <div className="w-full flex flex-col items-center gap-6 px-4 sm:px-6 md:px-10 py-8">
      {/* Top Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <button className="w-full sm:w-auto text-sm sm:text-lg md:text-xl px-6 sm:px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Google Play
        </button>

        <button className="w-full sm:w-auto text-sm sm:text-lg md:text-xl px-6 sm:px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition">
          F-Droid
        </button>
      </div>

      {/* Counter Cards */}
      <div className="flex justify-center lg:flex-row gap-4 w-full lg:w-auto items-center">
        <Card
          title="Download"
          count={counter}
          onClick={incrementDownload}
          color="bg-[#dadada] text-[#000]"
        />

        <Card
          title="Stars"
          count={stars}
          onClick={incrementStars}
          color="bg-[#dadada] text-[#000]"
        />

        
      </div>
      <Card
          title="Forks"
          count={forks}
          onClick={incrementForks}
          color="bg-[#dadada] text-[#000]"
        />
    </div>
  );
};

export default Button;