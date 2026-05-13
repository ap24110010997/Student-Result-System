import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  padding = 'normal',
  hover = true,
  clickable = false,
  ...props 
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    normal: 'p-6',
    lg: 'p-8'
  };

  const classes = [
    'card',
    paddingClasses[padding],
    hover && 'hover:shadow-medium hover:-translate-y-1 transition-all duration-300 ease-out',
    clickable && 'cursor-pointer active:scale-95',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
