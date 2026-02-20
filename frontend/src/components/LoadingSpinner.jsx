import React from 'react';

/**
 * Simple loading spinner for indicating in-progress operations.
 */
const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
};

export default LoadingSpinner;

