'use client';

import { useEffect, useRef } from 'react';

// Muted, looping background-style video for the "Our Story" section.
// The file only starts downloading when the section scrolls near the screen,
// so it doesn't slow down the initial page load.
export default function OurStoryVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload !== 'auto') {
            video.preload = 'auto';
            video.load();
          }
          if (!prefersReducedMotion) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 w-full h-full object-cover"
      src="/videos/our-story.mp4"
      poster="/videos/our-story-poster.jpg"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Lake Logic pond management and fisheries work: fountains, aerial pond views, and fishing"
    />
  );
}
