
import React from 'react';
import { Prediction } from '../types';
import { CheckIcon } from './icons';

interface PredictionResultProps {
  prediction: Prediction;
  colorClass: string;
}

const PredictionResult: React.FC<PredictionResultProps> = ({ prediction, colorClass }) => {
  return (
    <div className="space-y-4 text-left w-full">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Prediction Result</h2>
        <div className="flex items-center gap-2 mt-1">
          <p className={`text-4xl font-extrabold ${colorClass}`}>{prediction.riskLevel}</p>
          <CheckIcon className="h-8 w-8 text-green-500 bg-green-100 rounded-full p-1" />
        </div>
        <p className="text-sm text-gray-600 mt-2">{prediction.explanation}</p>
      </div>
      <div>
        <h3 className="text-xl font-bold text-gray-900">Highlighted Input</h3>
        <div className="mt-2 p-3 bg-green-50 rounded-lg text-green-800 text-sm border border-green-200">
          <p className="font-mono">{prediction.highlightedInput}</p>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
