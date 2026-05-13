import React from 'react';

const SkipLink = ({ children = 'Skip to main content', ...props }) => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-lg z-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
      {...props}
    >
      {children}
    </a>
  );
};

export default SkipLink;
