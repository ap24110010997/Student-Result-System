import React from 'react';

const Skeleton = ({ 
  className = '', 
  variant = 'default',
  ...props 
}) => {
  const baseClasses = 'animate-pulse bg-slate-200 rounded';
  
  const variantClasses = {
    default: 'h-4 w-full',
    text: 'h-4 w-full',
    heading: 'h-8 w-3/4',
    card: 'h-32 w-full',
    avatar: 'h-10 w-10 rounded-full',
    button: 'h-10 w-20',
    input: 'h-10 w-full',
    table: 'h-12 w-full',
    badge: 'h-6 w-16'
  };

  const classes = [
    baseClasses,
    variantClasses[variant],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props} />
  );
};

export const SkeletonCard = () => (
  <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-6">
    <div className="space-y-4">
      <Skeleton variant="heading" />
      <div className="space-y-2">
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-4/5" />
      </div>
      <div className="flex justify-between">
        <Skeleton variant="button" />
        <Skeleton variant="button" />
      </div>
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="overflow-x-auto">
    <table className="table">
      <thead>
        <tr>
          <th><Skeleton variant="badge" /></th>
          <th><Skeleton variant="badge" /></th>
          <th><Skeleton variant="badge" /></th>
          <th><Skeleton variant="badge" /></th>
          <th><Skeleton variant="badge" /></th>
          <th><Skeleton variant="badge" /></th>
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, index) => (
          <tr key={index}>
            <td><Skeleton variant="badge" /></td>
            <td><Skeleton variant="text" /></td>
            <td><Skeleton variant="text" /></td>
            <td><Skeleton variant="badge" /></td>
            <td><Skeleton variant="badge" /></td>
            <td><Skeleton variant="button" /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const SkeletonStats = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {Array.from({ length: 4 }).map((_, index) => (
      <div key={index} className="bg-white rounded-xl shadow-soft border border-slate-200 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton variant="text" className="w-20" />
            <Skeleton variant="heading" className="w-16" />
          </div>
          <Skeleton variant="avatar" />
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;
