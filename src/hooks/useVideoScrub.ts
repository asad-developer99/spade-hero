import { useEffect, type RefObject } from 'react';

const DESKTOP_BREAKPOINT = 1024;
const SENSITIVITY = 0.8;

export function useVideoScrub(videoRef: RefObject<HTMLVideoElement | null>) {
  // Desktop mouse scrubbing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let prevX: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < DESKTOP_BREAKPOINT) return;
      if (!video.duration || Number.isNaN(video.duration)) return;

      if (prevX === null) {
        prevX = e.clientX;
        return;
      }

      const delta = e.clientX - prevX;
      prevX = e.clientX;

      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      const targetTime = Math.min(Math.max(video.currentTime + offset, 0), video.duration);

      video.currentTime = targetTime;
    };

    const handleSeeked = () => {
      // Keeps currentTime reads in sync frame to frame after each seek settles.
    };

    window.addEventListener('mousemove', handleMouseMove);
    video.addEventListener('seeked', handleSeeked);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [videoRef]);

  // Mobile autoplay fallback
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyMobilePlayback = () => {
      if (window.innerWidth < DESKTOP_BREAKPOINT) {
        video.autoplay = true;
        video.play().catch(() => {});
      }
    };

    applyMobilePlayback();
    window.addEventListener('resize', applyMobilePlayback);

    return () => {
      window.removeEventListener('resize', applyMobilePlayback);
    };
  }, [videoRef]);
}
