import * as React from 'react';
import type { Diagnostic } from '../types/patient';

interface DiagnosticListProps {
  diagnostics: Diagnostic[];
  className?: string;
}

export const DiagnosticList: React.FC<DiagnosticListProps> = ({ 
  diagnostics, 
  className 
}) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'under review':
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'closed':
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'active':
      case 'in progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  if (!diagnostics || diagnostics.length === 0) {
    return (
      <div className={`text-center text-gray-500 dark:text-gray-400 py-8 ${className}`}>
        No diagnostic data available
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Diagnostic List
      </h3>
      <div className="space-y-4">
        {diagnostics.map((diagnostic, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
          >
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">
                {diagnostic.name}
              </h4>
              {diagnostic.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {diagnostic.description}
                </p>
              )}
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                diagnostic.status
              )}`}
            >
              {diagnostic.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
