import * as React from 'react';
import { Search, Download, Printer, Sun, Moon } from 'lucide-react';
import { useTheme } from '@hooks/index';

interface HeaderProps {
  onExport: () => void;
  onPrint: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  onExport, 
  onPrint, 
  className 
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <header className={`bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 ${className}`}>
      <nav className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              Tech.Care
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white w-64"
              />
            </div>

            <button
              onClick={onExport}
              className="p-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              title="Export Data (Ctrl+E)"
            >
              <Download className="w-5 h-5" />
            </button>

            <button
              onClick={onPrint}
              className="p-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              title="Print (Ctrl+P)"
            >
              <Printer className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 text-secondary-600 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300 transition-colors"
              title="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
