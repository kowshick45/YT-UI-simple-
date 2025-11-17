import React from "react";
import "./Watch.css";

function Watch() {
  return (
    <div className="watch-container">

      {/* LEFT SIDE: VIDEO PLAYER */}
      <div className="watch-left">
        <video 
          controls 
          autoPlay 
          className="watch-video"
          src="https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
        ></video>

        {/* TITLE */}
        <h2 className="watch-title">
          How to Study Effectively for Exams (Beginner Friendly)
        </h2>

        {/* CHANNEL + ACTIONS */}
        <div className="watch-channel-row">
          <div className="watch-channel-info">
            <img 
              src="https://i.pravatar.cc/50" 
              className="watch-channel-img" 
              alt="channel"
            />
            <div>
              <h4>StudyWithMe Channel</h4>
              <p>1.2M subscribers</p>
            </div>
          </div>

          <button className="subscribe-btn">Subscribe</button>

          <div className="watch-actions">
            <button>👍 1.5K</button>
            <button>👎</button>
            <button>📤 Share</button>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="watch-description">
          <p>25,000 views • Nov 2025</p>
          <p>
            This video covers the best study techniques to help you score high in exams.
            Follow the steps and stay consistent. Good luck!  
          </p>
        </div>

      </div>

      {/* RIGHT SIDE: SUGGESTED VIDEOS */}
      <div className="watch-right">
        {Array(10).fill("").map((_, index) => (
          <div className="suggested-video" key={index}>
            <img 
              src={`https://picsum.photos/300/200?random=${index}`} 
              alt="thumb"
              className="suggested-thumb"
            />
            <div>
              <h4>Study Tips Video {index + 1}</h4>
              <p>StudyWithMe</p>
              <p>50K views</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Watch;
