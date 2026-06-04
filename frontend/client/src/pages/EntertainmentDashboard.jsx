import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {BASE_URL} from "../utils/Api";

const EntertainmentDashboard = () => {
  const [activeTab, setActiveTab] = useState("bollywood");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tickerHeadlines, setTickerHeadlines] = useState([]);

  const fetchNews = async (category) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${BASE_URL}api/news/search?q=${category}&language=en`
      );
      setArticles(res.data.articles || []);
   
      const titles = res.data.articles?.slice(0, 5).map((a) => a.title) || [];
      setTickerHeadlines(titles);
    } catch (error) {
      console.error("Error fetching entertainment news:", error);
    } finally {
      setLoading(false);
    }
  };

 
  useEffect(() => {
    fetchNews("bollywood");
  }, []);

 
  useEffect(() => {
    const interval = setInterval(() => fetchNews(activeTab), 300000);
    return () => clearInterval(interval);
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    fetchNews(tab);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-gray-200 to-gray-400 flex flex-col items-center py-20">
       
      <div className="w-full bg-gray-100 rounded-lg shadow-md overflow-hidden mb-8">
        <div className="bg-amber-500 text-white px-4 py-2 font-bold text-lg">
          Latest Entertainment News
        </div>
        <div className="bg-gray-500 text-white py-2 px-4 relative">
          <motion.div
            animate={{ x: ["100%", "-100%"] }}
            transition={{
              duration: 15,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
            className="flex space-x-12 text-sm md:text-lg font-semibold whitespace-nowrap"
          >
            {tickerHeadlines.length > 0 ? (
              tickerHeadlines.map((headline, i) => (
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

     
      <div className="flex gap-6 mb-8">
        {["bollywood", "hollywood", "reality shows"].map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              activeTab === tab
                ? "bg-amber-500 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

     
      <div className="w-full max-w-6xl">
        {loading ? (
          <p className="text-center text-gray-600">Loading {activeTab} news...</p>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {articles.map((article, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-lg shadow-md p-6 transition-transform"
              >
                <img
                  src={article.urlToImage || "https://via.placeholder.com/400x200?text=No+Image"}
                  alt={article.title}
                  className="w-full h-48 object-cover rounded-md mb-4 "
                />
                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {article.description || "No description available."}
                </p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 font-semibold hover:underline"
                >
                  Read More →
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EntertainmentDashboard;
