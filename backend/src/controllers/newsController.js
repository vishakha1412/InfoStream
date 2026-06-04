import axios from "axios";
import dotenv from "dotenv";

dotenv.config();    

const NEWS_API_BASE = "https://newsapi.org/v2";
const API_KEY = process.env.NEWS_API_KEY;

 
export const getTopHeadlines = async (req, res) => {
  try {
     
    const { country = "us", category } = req.query;
    const response = await axios.get(`${NEWS_API_BASE}/top-headlines`, {
      params: { country, category, apiKey: API_KEY },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch headlines" });
  }
};

// Search articles
export const searchArticles = async (req, res) => {
  try {
    const { q, from, to, language = "en", sortBy = "publishedAt" } = req.query;
    const response = await axios.get(`${NEWS_API_BASE}/everything`, {
      params: { q, from, to, language, sortBy, apiKey: API_KEY },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to search articles" });
  }
};

// Get sources
export const getSources = async (req, res) => {
  try {
    const response = await axios.get(`${NEWS_API_BASE}/top-headlines/sources`, {
      params: { apiKey: API_KEY },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch sources" });
  }
};

export const Trending=async(req,res)=>{
   try {
    const response = await axios.get(
      "https://newsapi.org/v2/top-headlines",
      {
        params: {
          country: "us",          // India (you can change to 'us' or others)
          category: "general",    // or 'entertainment', 'health', etc.
          apiKey: API_KEY,
        },
      }
    );
    res.json({ articles: response.data.articles });
  } catch (error) {
    console.error("Error fetching trending news:", error);
    res.status(500).json({ error: "Failed to fetch trending news" });
  }
}
