import * as React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { DiagnosisHistory } from '../types/patient';
import { useTheme } from '@hooks/index';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface BloodPressureChartProps {
  data: DiagnosisHistory[];
  className?: string;
}

export const BloodPressureChart: React.FC<BloodPressureChartProps> = ({ 
  data, 
  className 
}) => {
  const { isDark } = useTheme();

  const chartData = {
    labels: data.map(item => `${item.month} ${item.year}`),
    datasets: [
      {
        label: 'Systolic',
        data: data.map(item => item.blood_pressure.systolic),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Diastolic',
        data: data.map(item => item.blood_pressure.diastolic),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Blood Pressure Trends',
        font: {
          size: 16,
          weight: 'bold',
        },
        color: isDark ? '#ffffff' : '#333333',
      },
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          color: isDark ? '#ffffff' : '#333333',
        },
      },
      tooltip: {
        backgroundColor: isDark ? '#1f2937' : '#ffffff',
        titleColor: isDark ? '#ffffff' : '#333333',
        bodyColor: isDark ? '#ffffff' : '#333333',
        borderColor: isDark ? '#374151' : '#e5e7eb',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 60,
        max: 160,
        title: {
          display: true,
          text: 'Blood Pressure (mmHg)',
          color: isDark ? '#ffffff' : '#333333',
        },
        ticks: {
          color: isDark ? '#ffffff' : '#333333',
        },
        grid: {
          color: isDark ? '#374151' : '#e5e7eb',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Month',
          color: isDark ? '#ffffff' : '#333333',
        },
        ticks: {
          color: isDark ? '#ffffff' : '#333333',
        },
        grid: {
          color: isDark ? '#374151' : '#e5e7eb',
        },
      },
    },
  };

  if (!data || data.length === 0) {
    return (
      <div className={`flex items-center justify-center h-64 text-gray-500 ${className}`}>
        No blood pressure data available
      </div>
    );
  }

  return (
    <div className={`w-full h-80 ${className}`}>
      <Line data={chartData} options={options} />
    </div>
  );
};
