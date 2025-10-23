
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
        <div
        className="w-12 h-12 rounded-full animate-spin
                    border-4 border-solid border-indigo-500 border-t-transparent"
        ></div>
        <p className="text-gray-600">Analyzing information...</p>
    </div>
  );
};

export default Spinner;
