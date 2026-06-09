import React, { useEffect, useState } from 'react';

const BottomtoTop = () => {
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBtn(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {showBtn && (
        <button
          onClick={scrollToTop}
          className="bottom-top fixed z-10 bottom-10 right-5 w-14 h-14 rounded-full bg-amber-400 shadow-lg flex items-center justify-center text-2xl font-bold cursor-pointer hover:scale-110 transition"
        >
          ↑
        </button>
      )}
    </>
  );
};

export default BottomtoTop;