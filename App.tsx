
import React, { useState } from 'react';
import { Prediction, RiskLevel } from './types';
import { predictHivRisk } from './services/geminiService';
import RiskPredictionInput from './components/RiskPredictionInput';
import PredictionResult from './components/PredictionResult';
import RiskLevelChart from './components/RiskLevelChart';
import Spinner from './components/Spinner';

function App() {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (text: string) => {
    if (!text.trim()) {
      setError("Please enter some information before predicting.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const result = await predictHivRisk(text);
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (level: RiskLevel | undefined) => {
    switch (level) {
      case RiskLevel.Low:
        return 'text-green-500';
      case RiskLevel.Moderate:
        return 'text-orange-500';
      case RiskLevel.High:
        return 'text-red-500';
      case RiskLevel.VeryHigh:
        return 'text-red-700';
      default:
        return 'text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
            HIV Risk Prediction
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Analyze patient information to assess potential HIV risk levels using AI.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md">
            <RiskPredictionInput onSubmit={handlePredict} isLoading={isLoading} />
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md min-h-[300px] flex flex-col justify-center items-center">
            {isLoading && <Spinner />}
            {error && <div className="text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
            
            {prediction && (
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="md:col-span-2">
                   <PredictionResult prediction={prediction} colorClass={getRiskColor(prediction.riskLevel)} />
                </div>
                <div className="md:col-span-2 h-64">
                  <RiskLevelChart data={prediction} color={getRiskColor(prediction.riskLevel)} />
                </div>
              </div>
            )}

            {!isLoading && !error && !prediction && (
               <div className="text-center text-gray-500">
                 <p className="text-lg">Your prediction results will appear here.</p>
                 <p className="text-sm">Enter information on the left and click "Predict".</p>
               </div>
            )}
          </div>
        </main>
        <footer className="text-center mt-12 text-sm text-gray-500">
            <p>Disclaimer: This tool is for informational purposes only and does not constitute medical advice. Consult a healthcare professional for any health concerns.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
