
import React from 'react';

interface CodeInputProps {
  code: string;
  onCodeChange: (code: string) => void;
  language: string;
}

export const CodeInput: React.FC<CodeInputProps> = ({ code, onCodeChange, language }) => {
  return (
    <div className="relative h-[60vh]">
      <textarea
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        placeholder={`Paste your ${language} code here...`}
        className="w-full h-full p-4 font-mono text-sm bg-gray-900/70 border border-gray-700 rounded-lg text-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
        spellCheck="false"
      />
    </div>
  );
};
