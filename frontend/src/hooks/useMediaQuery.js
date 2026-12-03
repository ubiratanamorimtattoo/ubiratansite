import { useEffect, useState } from 'react';

const matches = (query) =>
  typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false;

// True while the CSS media query matches, e.g. useMediaQuery('(min-width: 1024px)').
export const useMediaQuery = (query) => {
  const [value, setValue] = useState(() => matches(query));

  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setValue(list.matches);
    onChange();
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);

  return value;
};
