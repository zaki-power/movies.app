import React, { useEffect, useRef } from "react";
import "../../../css/header.css";
import { motion } from "framer-motion"; // Correct import
import { animate } from "motion"; // Correct usage of motion library

function Header() {
  const prevY = useRef(window.scrollY);

  useEffect(() => {
    const scrollFunction = () => {
      const header = document.querySelector(".header-style"); // Get the DOM element
      if (prevY.current < window.scrollY) {

        animate(header, { y: -80 }, { duration: 0.5, easing: "linear" });
      } else {

        animate(header, { y: 0 }, { duration: 0.5, easing: "linear" });
      }
      prevY.current = window.scrollY;
    };


    window.addEventListener("scroll", scrollFunction);


    return () => {
      window.removeEventListener("scroll", scrollFunction);
    };
  }, []);

  return (
    <>
      <motion.div
        className="header-style"
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>movie app</div>
        <div>
          <button>home</button>
          <button>favorite movie</button>
        </div>
      </motion.div>
    </>
  );
}

export default Header;