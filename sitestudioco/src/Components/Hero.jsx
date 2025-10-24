import React from "react";
import { motion } from "framer-motion";
import HeroImg from "../assets/hero-3.svg";
import star from "../assets/Star.png";

const Hero = () => {
  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } },
  };

  const rotateStar = {
    animate: {
      rotate: 360,
      transition: {
        repeat: Infinity,
        duration: 30,
        ease: "linear",
      },
    },
  };

  return (
    <div className="flex flex-col md:flex-row justify-center items-center max-w-7xl mx-auto py-28 sm:px-6 lg:px-8 overflow-hidden">
      {/* LEFT TEXT */}
      <motion.div
        className="left text-white flex flex-col items-start"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="uppercase tracking-widest font-medium text-orange-500"
          variants={fadeUp}
        >
          Welcome to SiteStudioCo
        </motion.p>

        <motion.h1
          className="text-5xl md:text-6xl font-bold leading-tight tracking-tight my-5 relative"
          variants={fadeUp}
        >
          We{" "}
          <span className="relative z-10 inline-block">
            Help
            <motion.img
              className="absolute -top-4 left-20 w-30 z-[-1]"
              src={star}
              alt="star"
              variants={rotateStar}
              animate="animate"
            />
          </span>
          <br /> Businesses Build, Grow,
          <br /> And Scale Their Digital Presence.
        </motion.h1>

        <motion.p
          className="w-[80%] text-gray-400 leading-tight mt-4 mb-6"
          variants={fadeUp}
        >
          From stunning websites to reliable cloud infrastructure and creative brand designs — we've got everything covered to make your online journey effortless and impactful.
        </motion.p>

        <motion.div className="flex gap-6 pt-3" variants={fadeUp}>
          <a target="_blank" href="https://github.com/sitestudioco/sitestudioco.github.io" className="uppercase bg-orange-600 font-medium rounded p-3 px-6 text-white shadow hover:bg-orange-700 transition-all">
            Check our Github
          </a>
          <button className="border-b-2 border-amber-600  hover:text-orange-300 transition-all">
            Contact Us
          </button>
        </motion.div>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.img
        src={HeroImg}
        alt="Hero"
        className="w-[70vh] md:w-[78vh] mt-12 md:mt-0"
        variants={slideInRight}
        initial="hidden"
        animate="visible"
      />
    </div>
  );
};

export default Hero;
