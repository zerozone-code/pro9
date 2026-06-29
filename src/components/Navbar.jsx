import React, { useEffect, useState } from "react";
import LOGO from "../assets/logo.jpeg";
import { AnimatePresence, motion } from "motion/react";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setisDark] = useState(() => {
    const theme = localStorage.getItem("theme");

    if (theme) {
      return theme === "dark";
    }

    return false;
  });

  useEffect(() => {
    const document = window.document.documentElement;
    if (isDark) {
      localStorage.setItem("theme", "dark");
      document.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      document.classList.remove("dark");
    }
  }, [isDark]);
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-[#050b18]/80 backdrop-blur-xl bordre-b border-black/5 dark:border-white/5 transition-colors">
      <div className=" max-w-6xl mx-auto flex justify-between items-center h-20 px-6">
        {/* logo */}
        <div className=" text-xl font-black tracking-wider text-text-body flex items-center gap-2.5">
          <div className=" w-9 h-9 rounded-full overflow-hidden bg-linear-ro-br from-blue-600 to-blue-900 border border-white/10 flex items-center justify-center shadow-md">
            <img
              src={LOGO}
              alt="p9"
              className="w-full h-full object-cover scale-105"
            />
          </div>
          <div className=" leading-none">
            <span className="text-xs text-gray-400 font-bold block tracking-widest">
              MANDALAY
            </span>
            <span className=" font-black text-base">
              PRO 9 <span className=" text-brand-blue">MOBILE</span>
            </span>
          </div>
        </div>

        {/* desktop link */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-sm">
          <a href="#hero" className=" hover:text-brand-blue transition-colors">
            Home
          </a>
          <a href="#about" className=" hover:text-brand-blue transition-colors">
            About
          </a>
          <a
            href="#contact"
            className=" hover:text-brand-blue transition-colors"
          >
            Contact
          </a>
        </div>

        <div className=" flex items-center gap-4">
          {/* toggle mode */}
          <button
            onClick={() => setisDark(!isDark)}
            className="p-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 cursor-pointer w-10 h-10 flex items-center justify-center relative overflow-hidden"
          >
            <motion.span
              initial={false}
              animate={{ opacity: isDark ? 0 : 1, y: isDark ? 35 : 0 }}
              className=" absolute"
            >
              ☀️
            </motion.span>
            <motion.span
              initial={false}
              animate={{ opacity: isDark ? 1 : 0, y: isDark ? 0 : -35 }}
              className=" absolute"
            >
              🌙
            </motion.span>
          </button>

          {/* hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex font-semibold flex-col justify-center items-center gap-1.5 cursor-pointer z-50 relative bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-xl"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: "8px" } : { rotate: 0 }}
              className="w-5 h-0.5 bg-text-body block rounded-full"
            ></motion.span>
            <motion.span
              animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              className="w-5 h-0.5 bg-text-body block rounded-full"
            ></motion.span>
            <motion.span
              animate={isOpen ? { rotate: -45, y: "-8px" } : { rotate: 0 }}
              className="w-5 h-0.5 bg-text-body block rounded-full"
            ></motion.span>
          </button>
        </div>
      </div>

      {/* mobile */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-0 bg-white w-full dark:bg-[#050b18] border-b border-black/5 dark:border-white/5 p-6 flex flex-col gap-4 font-bold md:hidden shadow-xl"
          >
            <a
              className=" hover:text-brand-blue"
              href="#hero"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              className=" hover:text-brand-blue"
              href="#about"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              className=" hover:text-brand-blue"
              href="#contact"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
