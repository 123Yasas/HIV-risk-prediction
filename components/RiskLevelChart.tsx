
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Prediction } from '../types';

interface RiskLevelChartProps {
  data: Prediction;
  color: string;
}

const RiskLevelChart: React.FC<RiskLevelChartProps> = ({ data, color }) => {
  const chartData = [
    {
      name: data.riskLevel,
      'Risk Score': data.riskScore,
    },
  ];
  
  const riskColorMap: {[key: string]: string} = {
      'text-green-500': '#22c55e',
      'text-orange-500': '#f97316',
      'text-red-500': '#ef4444',
      'text-red-700': '#b91c1c',
      'text-gray-800': '#1f2937',
  }

  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-xl font-bold text-gray-900 text-center mb-4">Risk Level</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis domain={[0, 1]} tickLine={false} axisLine={false} />
          <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '0.5rem' }}/>
          <Bar dataKey="Risk Score" barSize={60}>
             <Cell fill={riskColorMap[color]} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskLevelChart;
