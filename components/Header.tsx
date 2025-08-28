
import React from 'react';
import { CodeIcon } from './icons/CodeIcon';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="inline-flex items-center justify-center gap-3 bg-gray-800 px-6 py-3 rounded-full border border-gray-700">
        <CodeIcon />
        <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
          Gemini Code Reviewer
        </h1>
      </div>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Paste your code below, select the language, and let AI provide an expert review in seconds.
      </p>
    </header>
  );
};
