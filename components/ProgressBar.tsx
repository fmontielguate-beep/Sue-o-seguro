
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div>
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-sky-700">Módulo {current} de {total}</span>
             <span className="text-sm font-semibold text-sky-700">{Math.round(percentage)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
            <div
                className="bg-teal-400 h-4 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    </div>
  );
};

export default ProgressBar;
