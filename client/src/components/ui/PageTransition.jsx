import React from 'react';

const PageTransition = ({ 
  children, 
  className = '',
  animation = 'fade-in',
  ...props 
}) => {
  const animationClasses = {
    'fade-in': 'animate-fade-in',
    'slide-up': 'animate-slide-up',
    'slide-down': 'animate-slide-down',
    'scale-in': 'animate-scale-in'
  };

  const classes = [
    animationClasses[animation],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default PageTransition;
