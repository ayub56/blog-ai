
import React from 'react';

interface HeaderProps {
  onCreateNew: () => void;
  onGoHome: () => void;
  showCreateButton: boolean;
}

const Header: React.FC<HeaderProps> = ({ onCreateNew, onGoHome, showCreateButton }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={onGoHome} className="text-2xl font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
              AI Blog Generator
            </button>
          </div>
          {showCreateButton && (
            <div className="flex items-center">
              <button
                onClick={onCreateNew}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Create New Post
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
