 import React from "react";
import { motion } from "framer-motion";
 
import HomeCard from "./components/HomeCard";
import NewsTicker from "./components/NewsTicker";
import NewsFeed from "./components/NewsFeed";
import NewsSources from "./components/NewsSources";

export const App = () => {
 
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-full bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600
 flex flex-col items-center justify-start py-10">
     
      <div className="w-full max-w-6xl px-6 mt-5">
     <HomeCard/>
     </div>


  <div className="w-full max-w-6xl px-6 mt-10  bg-gradient-to-r from-gray-200 to-gray-100 rounded-full shadow-md p-2 flex items-center justify-center">
      <NewsTicker/>
      </div>


      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-gray-800 mt-10 mb-6 font-serif hover:text-gray-600 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 cursor-pointer backdrop:blur-sm bg-white bg-opacity-30 rounded-lg px-4 py-2 shadow-lg animate-bounce"
      >
        Latest News
      </motion.h2>

      
 
<motion.div
  initial={{ opacity: 0, y: -30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}

 className="w-full max-w-6xl px-6 mt-5    rounded-lg shadow-md p-6" >
<NewsFeed />
</motion.div>
 


    </div>
  );
};
