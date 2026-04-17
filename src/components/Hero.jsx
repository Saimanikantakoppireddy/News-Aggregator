import React from 'react';

const Hero = () => {
  return (
    <div className="hero">
      {/* Optimized image with width, height, and srcset */}
      <img
        src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&fm=webp&fit=crop"
        srcSet="
          https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=400&fm=webp&fit=crop 400w,
          https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&fm=webp&fit=crop 800w,
          https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&fm=webp&fit=crop 1200w,
          https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=4000&fm=webp&fit=crop 4000w
        "
        sizes="(max-width: 400px) 400px,
               (max-width: 800px) 800px,
               (max-width: 1200px) 1200px,
               100vw"
        alt="News Hero"
        width="800"
        height="400"
        data-testid="hero-image"
      />
      <div className="hero-content">
        <h1>Tech News Aggregator</h1>
        <p>Your source for top HackerNews stories.</p>
      </div>
    </div>
  );
};

export default Hero;
