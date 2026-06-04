import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {BASE_URL} from "../utils/Api";

const NewsFeed = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchHeadlines = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}api/news/headlines?country=us&category=technology`
        );
        setArticles(res.data.articles || []);
      } catch (error) {
        console.error("Error fetching headlines:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHeadlines();
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading headlines...</p>;
  }

  // Show only first 3 initially
  const visibleArticles = showAll ? articles : articles.slice(0, 3);

  return (
    <div className="w-full max-w-6xl mx-auto px-6 mt-10">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-800 mb-6"
      >
        Latest Headlines
      </motion.h2>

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
        {visibleArticles.map((article, index) => (
          <motion.div
            key={index}
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white rounded-lg shadow-md p-6 transition-transform"
          >
            <img
              src={article.urlToImage ||  "/dummy.png"}
              
              alt={article.title}
              className="w-full h-48 object-cover rounded-md mb-4"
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

   
      {articles.length > 3 && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 bg-amber-500 text-white rounded-lg shadow hover:bg-amber-600 transition"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default NewsFeed;
