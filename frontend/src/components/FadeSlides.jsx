import React from 'react';

// Cross-fading slideshow that only keeps three slides in the page at a time:
// the current one, the previous one (still fading out) and the next one
// (already loading, so it appears without a blank frame). The other slides are
// not mounted, so their images are neither kept in memory nor decoded.
//
// renderSlide(index, isActive) returns the content of a slide.
const FadeSlides = ({ count, index, renderSlide, slideClassName = '', duration = 'duration-1000' }) => {
  const visible = new Set([index]);
  if (count > 1) {
    visible.add((index + 1) % count);
    visible.add((index - 1 + count) % count);
  }

  return Array.from({ length: count }, (_, i) =>
    visible.has(i) ? (
      <div
        key={i}
        className={`absolute inset-0 transition-opacity ${duration} ${slideClassName} ${
          i === index ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden={i !== index}
      >
        {renderSlide(i, i === index)}
      </div>
    ) : null
  );
};

export default FadeSlides;
