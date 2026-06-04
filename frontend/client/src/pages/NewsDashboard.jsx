import React, { useState } from "react";
import NewsFeed from "../components/NewsFeed";   // Headlines
import NewsSearch from "../components/NewsSearch"; // Search
import NewsSources from "../components/NewsSources"

const NewsDashboard = () => {
  const [activeTab, setActiveTab] = useState("headlines");

  const renderContent = () => {
    switch (activeTab) {
      case "headlines":
        return <NewsFeed />;
      case "sources":
        return <NewsSources />;
      default:
        return <NewsFeed />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-gray-200 to-gray-400 flex flex-col items-center py-10 mt-40">
   
      <div className="flex gap-6 mb-8">
        <button
          onClick={() => setActiveTab("headlines")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            activeTab === "headlines"
              ? "bg-amber-500 text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          Headlines
        </button>
        <button
          onClick={() => setActiveTab("sources")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            activeTab === "sources"
              ? "bg-amber-500 text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          Sources
        </button>
      </div>

     
      <div className="w-full max-w-6xl">{renderContent()}</div>
    </div>
  );
};

export default NewsDashboard;
