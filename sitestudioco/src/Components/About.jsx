import React from "react";
import { motion } from "framer-motion";
import Pic from "../assets/pic.svg";

const About = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay, ease: "easeOut" },
    }),
  };

  const slideLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const slideRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fade = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
  };

  return (
    <div>
      {/* MAIN SECTION */}
      <div className="bg-[#FDF0E9] min-h-screen flex flex-col md:flex-row py-32 justify-center items-center overflow-hidden relative">
        {/* VERTICAL PARTITION LINE */}
        <motion.div
          className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-[#F3D1BF] hidden md:block"
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />

        {/* LEFT IMAGE */}
        <motion.div
          className="left w-full md:w-1/2 flex justify-center items-center mb-10 md:mb-0"
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <img src={Pic} className="w-[70vh] md:w-[75vh]" alt="About Illustration" />
        </motion.div>

        {/* RIGHT TEXT PARTITION */}
        <motion.div
          className="right w-full md:w-1/2 min-h-screen bg-[#F8E1D4] flex flex-col justify-center items-start px-10 md:px-16"
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="uppercase tracking-widest font-semibold text-orange-500">
            Web Development
          </p>

          <h1 className="text-5xl font-bold text-[#391400] leading-tight my-5">
            Your website is often the first impression your audience gets — let's make it a great one.
          </h1>

          <motion.p
            className="w-[80%] text-[#391400] font-medium leading-tight mt-4 mb-6"
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            We design and develop modern, responsive, and SEO-optimized websites that not only look amazing but also perform flawlessly across devices.
            Whether you need a portfolio, eCommerce store, business website, or a complete web app — our experts deliver results that drive engagement and conversions.
          </motion.p>

          <motion.p
            className="w-[80%] text-[#3e1905] leading-8 mt-4 mb-6"
            variants={fadeUp}
            custom={0.4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
          </motion.p>

          <motion.div
            className="flex gap-6 pt-5"
            variants={fadeUp}
            custom={0.6}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <button className="uppercase bg-white tracking-tight font-semibold rounded p-3 px-6 text-[#391400] shadow hover:bg-[#ffe7d4] transition-all">
              About Us
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM STATS SECTION */}
      <motion.div
        className="bg-[#FDF0E9] h-40 flex justify-center items-center"
        variants={fade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="border border-[#F3D1BF] w-[90%] h-36 rounded-xl flex justify-around items-center text-center shadow-sm">
          {[
            { num: "5+", label: "Years of Experience" },
            { num: "10+", label: "Team Members" },
            { num: "15+", label: "Projects Completed" },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col justify-center items-center h-full px-4"
              variants={fadeUp}
              custom={index * 0.2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="text-[#391400] text-5xl my-2 font-bold">{item.num}</p>
              <p className="text-lg italic">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default About;
