import React from "react";
import { motion } from "framer-motion";

const HowWeWork = () => {
  // Animation variants for reusable effects
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay,
        ease: "easeOut",
      },
    }),
  };

  const slideLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#FDF0E9] min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-32 py-20 md:py-32 overflow-hidden">
      
      {/* LEFT SECTION */}
      <motion.div
        className="md:w-2/3 w-full flex flex-col justify-center md:pr-10"
        variants={slideLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="uppercase tracking-widest font-semibold text-orange-500">
          HOW WE WORK
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#391400] leading-tight my-5">
          Making Your Projects Look Awesome
        </h1>
        <p className="text-[#391400] leading-7 mt-4 mb-6 md:w-[80%]">
          Technical skills, design, and business understanding — we provide a
          full range of services to make your vision come to life.
        </p>
        <div className="pt-5">
          <button className="uppercase bg-white tracking-tight font-semibold rounded p-3 px-6 text-[#391400] shadow hover:bg-[#ffe7d4] transition-all">
            Read More
          </button>
        </div>
      </motion.div>

      {/* Divider Line */}
      <div className="md:w-[1px] bg-[#e0cabc] h-[400px] md:h-auto md:self-stretch hidden md:block mx-8"></div>

      {/* RIGHT SECTION */}
      <div className="md:w-1/3 w-full flex flex-col justify-center md:pl-10">
        {[ 
          "Full service range included", 
          "Technical skills & business understanding", 
          "Wide range of expertise"
        ].map((text, index) => (
          <motion.div
            key={index}
            className="flex items-center gap-6 mb-10 last:mb-0"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index * 0.3}
          >
            <p className="text-5xl font-bold text-[#391400]">{index + 1}</p>
            <p className="text-[#391400] text-xl font-semibold">{text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HowWeWork;
