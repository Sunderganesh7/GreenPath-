import React, { useEffect, useRef, useState } from 'react';

export const BackgroundVideo = () => {
  const videoRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  const handleVideoReady = () => {
    setIsReady(true);
    const video = videoRef.current;
    if (video && video.paused) {
      video.play().catch(() => {});
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 2) {
      handleVideoReady();
    }
  }, []);

  return (
    <>
      <div className="gp-video-bg" aria-hidden="true">
        <video
          ref={videoRef}
          className={`gp-video-element${isReady ? ' is-ready' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={handleVideoReady}
          onCanPlay={handleVideoReady}
        >
          <source src="/green-path.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="gp-video-overlay" aria-hidden="true" />
    </>
  );
};
