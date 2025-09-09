import React from "react";
import { motion } from "framer-motion";

export default function Hero({ darkMode }) {
  const circleVariants = {
    animate: (i) => ({
      scale: [1, 1.18, 1],
      rotate: [0, 360, 0],
      opacity: [0.55, 0.92, 0.55],
      transition: {
        duration: 5 + i,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.7,
      },
    }),
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.25, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 90, damping: 14 } }
  };

  return (
    <section
      className={`hero-section no-glass ${darkMode ? "dark-hero" : "light-hero"}`}
      aria-label="Hero section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        flexDirection: "column"
      }}
    >
      <motion.div className="circle-bg-wrapper" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            custom={i}
            className={`moving-circle circle${i + 1}`}
            variants={circleVariants}
            animate="animate"
          />
        ))}
      </motion.div>

      <motion.div
        style={{ zIndex: 3, textAlign: "center" }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="hero-title"
          variants={itemVariants}
        >
          Welcome to <span className="highlight-text">Leo9</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          variants={itemVariants}
        >
          {darkMode
            ? "Shape your imagination into glowing digital reality."
            : "Bring your creativity to modern light!"}
        </motion.p>

        <motion.button
          className="hero-large-btn"
          variants={itemVariants}
          whileHover={{
            scale: 1.15,
            boxShadow: darkMode
              ? "0 0 30px 5px #06ffe2, 0 0 60px 15px #0ff3"
              : "0 0 40px #ff62dc, 0 0 80px #ffb8e5cc",
            background: darkMode
              ? "radial-gradient(ellipse farthest-corner at 60% 40%, #2afcff 80%, #0ff 100%)"
              : "radial-gradient(ellipse farthest-corner at 60% 40%, #fedbfe 60%, #ff65c8 100%)",
          }}
          whileTap={{ scale: 0.93 }}
        >
          Get Started
        </motion.button>
      </motion.div>
    </section>
  );
}
