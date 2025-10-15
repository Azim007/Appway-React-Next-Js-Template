"use client";

import { useState } from "react";

export default function VideoModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="video-popup-box">
      {/* Trigger Button */}
      <button onClick={() => setIsOpen(true)} className="play-btn">
        <i className="flaticon-play-button"></i>
        <span className="ripple"></span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="video-play-box">
          <div className="play-inner">
            {/* YouTube Iframe */}
            <iframe
              className=""
              src="https://www.youtube.com/embed/L61p2uyiMSo?autoplay=1"
              title="YouTube video"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 bg-white text-black rounded-full px-3 py-1 shadow-md hover:bg-gray-200 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
