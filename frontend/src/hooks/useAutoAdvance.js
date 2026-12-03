import { useEffect, useState } from 'react';

const isPageVisible = () =>
  typeof document === 'undefined' || document.visibilityState !== 'hidden';

// Whether the browser tab is visible (false when minimized or in another tab).
export const usePageVisible = () => {
  const [visible, setVisible] = useState(isPageVisible);

  useEffect(() => {
    const onChange = () => setVisible(isPageVisible());
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  return visible;
};

// Index of a slideshow that moves to the next slide every `delay` ms.
// The timer only runs while `active` is true (e.g. the slideshow is on screen)
// and the tab is visible, so hidden slideshows cost nothing.
export const useAutoAdvance = (length, delay, active = true) => {
  const [index, setIndex] = useState(0);
  const pageVisible = usePageVisible();
  const running = active && pageVisible && length > 1;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % length), delay);
    return () => clearInterval(timer);
  }, [running, length, delay]);

  return [index, setIndex];
};
