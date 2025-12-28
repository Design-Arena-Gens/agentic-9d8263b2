"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

interface Video {
  id: string;
  title: string;
  description: string;
  deity: string;
  story: string;
  timestamp: string;
  imagePrompt: string;
}

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const response = await fetch("/api/videos");
      if (!response.ok) throw new Error("Failed to load videos");
      const data = await response.json();
      setVideos(data.videos || []);
    } catch (err) {
      setError("Failed to load videos");
    } finally {
      setLoading(false);
    }
  };

  const generateVideos = async () => {
    setGenerating(true);
    setError("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to generate videos");
      const data = await response.json();
      setVideos(data.videos);
    } catch (err) {
      setError("Failed to generate videos. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-orange-600 mb-4">
            🕉️ Hindu Mythology Videos
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            Daily AI-generated videos celebrating Hindu gods and their timeless
            stories
          </p>
          <button
            onClick={generateVideos}
            disabled={generating}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {generating ? "Generating..." : "🎬 Generate Today's Videos"}
          </button>
          {error && (
            <p className="mt-4 text-red-600 font-medium">{error}</p>
          )}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading videos...</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-xl text-gray-600 mb-4">
              No videos generated yet today
            </p>
            <p className="text-gray-500">
              Click the button above to generate 3 divine stories!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-br from-orange-400 to-red-500 h-48 flex items-center justify-center">
                  <div className="text-6xl">{getDeityEmoji(video.deity)}</div>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {video.title}
                  </h2>
                  <p className="text-sm text-orange-600 font-semibold mb-3">
                    {video.deity}
                  </p>
                  <p className="text-gray-700 mb-4">{video.description}</p>
                  <div className="bg-orange-50 p-4 rounded-lg mb-4">
                    <h3 className="font-semibold text-orange-800 mb-2">
                      The Story:
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {video.story}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="text-xs text-gray-500 font-mono">
                      {video.imagePrompt}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-4">
                    Generated: {format(new Date(video.timestamp), "PPpp")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 text-center text-gray-600 text-sm">
          <p>
            This agent generates 3 unique videos daily about Hindu mythology
          </p>
          <p className="mt-2">
            Celebrating the rich culture and divine stories of Hinduism
          </p>
        </div>
      </div>
    </main>
  );
}

function getDeityEmoji(deity: string): string {
  const emojiMap: { [key: string]: string } = {
    Ganesha: "🐘",
    Ganesh: "🐘",
    Shiva: "🔱",
    Vishnu: "🦅",
    Brahma: "🪷",
    Lakshmi: "💰",
    Saraswati: "📚",
    Durga: "🦁",
    Kali: "⚔️",
    Krishna: "🪈",
    Rama: "🏹",
    Hanuman: "🐒",
    Parvati: "🌸",
    Indra: "⚡",
    Agni: "🔥",
    Surya: "☀️",
    Chandra: "🌙",
    Varuna: "🌊",
    Vayu: "💨",
    Yama: "⚖️",
  };

  for (const [key, emoji] of Object.entries(emojiMap)) {
    if (deity.toLowerCase().includes(key.toLowerCase())) {
      return emoji;
    }
  }

  return "🕉️";
}
