import React, { useEffect, useState } from "react";
import axios from "axios";
import {BASE_URL} from "../utils/Api";

const NewsSources = () => {
  const [sources, setSources] = useState([]);

  useEffect(() => {
    const fetchSources = async () => {
      try {
        const res = await axios.get(`${BASE_URL}api/news/sources`);
        setSources(res.data.sources || []);
      } catch (error) {
        console.error("Error fetching sources:", error);
      }
    };
    fetchSources();
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto px-6 mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Sources</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((src) => (
          <li
            key={src.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition"
          >
            <img
              src={src.urlToLogo || "https://via.placeholder.com/100?text=No+Logo"}
              alt={src.name}
              className="w-16 h-16 object-contain mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800">{src.name}</h3>
            <p className="text-sm text-gray-600">{src.description}</p>
            <p className="text-xs text-gray-500 mt-2">
              Category: {src.category} | Language: {src.language} | Country: {src.country}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewsSources;
