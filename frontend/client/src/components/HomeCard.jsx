import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const HomeCard = () => {
  // Animation variants for cleaner control
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  };

  const textVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto "   >
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-gradient-to-r from-amber-200 via-amber-300   to-yellow-200 flex flex-col justify-center items-center w-full max-w-4xl mx-auto rounded-xl shadow-lg p-10 mt-10  transform transition-transform hover:scale-105 cursor-pointer border-outline outline-1 outline-gray-300 hover:outline-gray-500 "
    >
   
      <motion.h1
        variants={textVariants}
        className="text-3xl md:text-5xl font-bold text-center text-white font-serif mb-4   transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 cursor-pointer "
      >
        Welcome to <span className="text-gray-900 font-extrabold
        ">𝙸𝚗𝚏𝚘<span className="text-red-700 font-extrabold font-stretch-75% font-serif text-5xl">STREAM</span></span>
      </motion.h1>

      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-center  md:text-lg text-white font-serif max-w-2xl transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 cursor-pointer text-shadow-lg text-base"
      >
        Your one-stop destination for the latest news, trends, and AI-powered
        insights.
      </motion.p>
 
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 px-6 py-3 bg-white text-amber-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition"
      >
        <NavLink to="/news">
        Explore Now
        </NavLink>
      </motion.button>
    </motion.section>
    </div>
  );
};

export default HomeCard;
