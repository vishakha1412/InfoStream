import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {BASE_URL} from "../utils/Api";

const NewsTicker = () => {
  const [headlines, setHeadlines] = useState([]);

  const fetchHeadlines = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}api/news/headlines?country=us&category=technology`
      );
      const titles = res.data.articles?.map((a) => a.title) || [];
      setHeadlines(titles);
    } catch (error) {
      console.error("Error fetching headlines:", error);
    }
  };

  useEffect(() => {
   
    fetchHeadlines();

     
    const interval = setInterval(fetchHeadlines, 300000);

    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gray-100 rounded-lg shadow-md overflow-hidden">
     
 
      <div className="bg-gray-500 text-white py-2 px-4 relative">
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
          className="flex space-x-12 text-sm md:text-lg font-semibold whitespace-nowrap"
        >
          {headlines.length > 0 ? (
            headlines.map((headline, i) => (
              <span key={i} className="whitespace-nowrap">
                {headline}
              </span>
            ))
          ) : (
            <span>Loading headlines...</span>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default NewsTicker;
