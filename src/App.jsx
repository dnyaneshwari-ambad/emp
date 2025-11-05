import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import VideoGrid from "./components/VideoGrid";
import VideoPlayer from "./components/VideoPlayer";
import Profile from "./components/Profile";
import Footer from "./components/Footer";

import videos from "./data/videos";

function Home({ query }) {
  const list = query
    ? videos.filter(
        (v) =>
          v.title.toLowerCase().includes(query.toLowerCase()) ||
          v.channel.toLowerCase().includes(query.toLowerCase())
      )
    : videos;
  return (
    <main className="p-4">
      <h2 className="text-2xl font-semibold mb-4">{query ? `Search results for "${query}"` : "Recommended"}</h2>
      <VideoGrid list={list} />
    </main>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  // trending is just a slice for demo
  const trending = videos.slice(0, 8);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <NavBar onSearch={setSearchQuery} />
        <div className="container mx-auto px-4 flex gap-6 mt-4">
          <Sidebar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home query={searchQuery} />} />
              <Route path="/search/:query" element={<Home />} />
              <Route path="/watch/:id" element={<VideoPlayer />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/trending" element={<main className="p-4"><h2 className="text-2xl font-semibold mb-4">Trending</h2><VideoGrid list={trending} /></main>} />
              <Route path="*" element={<main className="p-4">Page not found</main>} />
            </Routes>

            <Footer />
          </div>
        </div>
      </div>
    </Router>
  );
}
