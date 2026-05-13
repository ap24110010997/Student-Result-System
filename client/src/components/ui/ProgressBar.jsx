import React from 'react';

const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  className = '',
  variant = 'primary',
  showLabel = false,
  animated = true,
  ...props 
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const variantClasses = {
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600',
    accent: 'bg-accent-600'
  };

  const classes = [
    'w-full bg-slate-200 rounded-full h-2 overflow-hidden',
    className
  ].filter(Boolean).join(' ');

  const barClasses = [
    'h-full rounded-full transition-all duration-500 ease-out',
    variantClasses[variant],
    animated && 'animate-pulse'
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      <div
        className={barClasses}
        style={{ width: `${percentage}%` }}
      />
      {showLabel && (
        <span className="text-xs text-slate-600 mt-1 block text-center">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
};

export default ProgressBar;
