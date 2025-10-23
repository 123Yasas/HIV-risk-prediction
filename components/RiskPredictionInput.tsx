
import React, { useState, useCallback, DragEvent } from 'react';
import { UploadIcon } from './icons';

interface RiskPredictionInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

const RiskPredictionInput: React.FC<RiskPredictionInputProps> = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileRead = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result;
      if (typeof content === 'string') {
        setText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileRead(e.target.files[0]);
    }
  };
  
  const handleDragOver = useCallback((e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  const handleDrop = useCallback((e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        if(e.dataTransfer.files[0].type === 'text/plain'){
            handleFileRead(e.dataTransfer.files[0]);
        }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(text);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="userInfo" className="block text-sm font-medium text-gray-700 mb-1">
          Enter Patient Information
        </label>
        <textarea
          id="userInfo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., Age: 35, gender: male, reason: blood transfusion, medical history: none"
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
          disabled={isLoading}
        />
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or upload text file (.txt)</span>
        </div>
      </div>
      
      <div>
        <label
            htmlFor="file-upload"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer transition ${isDragging ? 'border-indigo-500 bg-indigo-50' : ''}`}
        >
          <div className="space-y-1 text-center">
            <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <div className="flex text-sm text-gray-600">
              <p className="pl-1">
                {isDragging ? "Drop the file here..." : "Drag and drop file or click to upload"}
              </p>
            </div>
            <p className="text-xs text-gray-500">Limit 2MB per file • TXT</p>
          </div>
           <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".txt" disabled={isLoading} />
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading || !text}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Analyzing...' : 'Predict Risk'}
      </button>
    </form>
  );
};

export default RiskPredictionInput;
