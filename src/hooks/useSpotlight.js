import { useEffect } from 'react';

export function useSpotlight() {
  useEffect(() => {
    const spotlight = document.getElementById('spotlight');
    
    if (!spotlight) {
      console.warn('Spotlight element not found');
      return;
    }

    const handleMouseMove = (e) => {
      spotlight.style.left = e.clientX + 'px';
      spotlight.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
}
