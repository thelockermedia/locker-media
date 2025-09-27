import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function LockerMediaSite() {
  // SAMPLE CONTENT STARTS HERE

  const sampleArticles = [
    { id: 1, category: "Celebrity Tea", title: "Famous Star Sparks Dating Rumors", excerpt: "A cryptic post sent social feeds into a frenzy.", time: "2 hours ago" },
    { id: 2, category: "World News", title: "Cultural Moment Shakes Industry", excerpt: "From protests to pop culture — how this is changing conversation.", time: "6 hours ago" },
    { id: 3, category: "Viral", title: "Viral Dance Challenge", excerpt: "Celebs and creators tried it — some nailed it, others failed hilariously.", time: "1 day ago" }
  ];

  const sampleEvents = [
    { id: 1, title: "The Locker Live: Episode 1", date: "Oct 10, 2025", location: "Los Angeles - Hybrid" },
    { id: 2, title: "Exclusive Interview: Rising Pop Icon", date: "Oct 20, 2025", location: "Virtual Stream" }
  ];

  const slides = [
    { id: 1, title: "Viral Clip", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 2, title: "Red Carpet Moment", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 3, title: "Behind the Scenes Clip", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => { setCurrentSlide((s) => (s + 1) % slides.length); }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md flex items-center justify-center bg-white text-black font-bold text-lg">LM</div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">The Locker Media</h1>
            <p className="text-sm text-gray-300">Pop culture. Tea. Trends. Unfiltered.</p>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-extrabold">THE LATEST TEA — ALL IN ONE PLACE</h2>
        <p className="mt-4 text-gray-300">Founded in 2023, The Locker Media brings you celebrity gossip, viral videos, fashion, and music.</p>
      </section>

      {/* Add more sections like slideshows, articles, events here as needed */}
    </div>
