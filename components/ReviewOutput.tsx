
import React from 'react';

interface ReviewOutputProps {
  review: string | null;
}

const parseReviewText = (text: string) => {
  const lines = text.split('\n');
  const elements = [];
  let inCodeBlock = false;
  let codeBlockContent = [];
  let codeBlockLang = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('```')) {
      if (inCodeBlock) {
        elements.push(
          <pre key={`code-${elements.length}`} className="bg-gray-900/80 rounded-md p-4 my-4 overflow-x-auto">
            <code className={`language-${codeBlockLang} text-sm`}>{codeBlockContent.join('\n')}</code>
          </pre>
        );
        inCodeBlock = false;
        codeBlockContent = [];
        codeBlockLang = '';
      } else {
        inCodeBlock = true;
        codeBlockLang = line.substring(3).trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-lg font-semibold mt-4 mb-2 text-cyan-400">{line.substring(4)}</h3>);
    } else if (line.startsWith('## ')) {
        elements.push(<h2 key={i} className="text-xl font-bold mt-6 mb-3 border-b border-gray-600 pb-2 text-indigo-400">{line.substring(3)}</h2>);
    } else if (line.startsWith('# ')) {
        elements.push(<h1 key={i} className="text-2xl font-bold mt-8 mb-4 border-b-2 border-gray-500 pb-2 text-indigo-300">{line.substring(2)}</h1>);
    } else if (line.match(/^\s*-\s/) || line.match(/^\s*\*\s/)) {
        elements.push(<li key={i} className="ml-5 list-disc">{line.replace(/^\s*[-*]\s/, '')}</li>);
    } else if (line.trim() === '') {
        elements.push(<br key={i} />);
    } else {
        elements.push(<p key={i} className="my-1 text-gray-300">{line}</p>);
    }
  }
   if (inCodeBlock) {
      elements.push(
        <pre key={`code-${elements.length}`} className="bg-gray-900/80 rounded-md p-4 my-4 overflow-x-auto">
          <code className={`language-${codeBlockLang} text-sm`}>{codeBlockContent.join('\n')}</code>
        </pre>
      );
    }

  return elements;
};

export const ReviewOutput: React.FC<ReviewOutputProps> = ({ review }) => {
  if (!review) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-gray-500">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium">No feedback yet</h3>
          <p className="mt-1 text-sm">Your code review will appear here once it's complete.</p>
        </div>
      </div>
    );
  }

  return <div className="prose prose-invert max-w-none">{parseReviewText(review)}</div>;
};
