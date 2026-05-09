import * as React from 'react';
import { Download } from 'lucide-react';
import type { LabResult } from '../types/patient';

interface LabResultsProps {
  labResults: LabResult[];
  className?: string;
}

export const LabResults: React.FC<LabResultsProps> = ({ 
  labResults, 
  className 
}) => {
  const downloadLabResult = (labName: string) => {
    alert(`Downloading ${labName}...`);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'in progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  if (!labResults || labResults.length === 0) {
    return (
      <div className={`text-center text-gray-500 dark:text-gray-400 py-8 ${className}`}>
        No lab results available
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Lab Results
      </h3>
      <div className="space-y-3">
        {labResults.map((lab, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">
                {lab.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {lab.date}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  lab.status
                )}`}
              >
                {lab.status}
              </span>
              <button
                onClick={() => downloadLabResult(lab.name)}
                className="p-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
                title="Download lab result"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
