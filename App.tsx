
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LanguageSelector } from './components/LanguageSelector';
import { CodeInput } from './components/CodeInput';
import { ReviewOutput } from './components/ReviewOutput';
import { Loader } from './components/Loader';
import { reviewCode } from './services/geminiService';
import { PROGRAMMING_LANGUAGES } from './constants';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [language, setLanguage] = useState<string>(PROGRAMMING_LANGUAGES[0]);
  const [review, setReview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      setError('Please enter some code to review.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setReview(null);

    try {
      const result = await reviewCode(code, language);
      setReview(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
                <h2 className="text-xl font-semibold text-white">Your Code</h2>
                <LanguageSelector
                  language={language}
                  onLanguageChange={setLanguage}
                />
              </div>
              <CodeInput code={code} onCodeChange={setCode} language={language} />
              <button
                onClick={handleReview}
                disabled={isLoading}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100"
              >
                {isLoading ? (
                  <>
                    <Loader />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <SparklesIcon />
                    <span>Review Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Output Section */}
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
              <h2 className="text-xl font-semibold text-white mb-4">AI Feedback</h2>
              <div className="h-[60vh] lg:h-full overflow-y-auto pr-2">
                {isLoading && (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <Loader />
                    <p className="mt-4 text-lg">Gemini is thinking...</p>
                    <p className="text-sm">This may take a moment.</p>
                  </div>
                )}
                {error && (
                  <div className="flex items-center justify-center h-full text-red-400">
                    <p>Error: {error}</p>
                  </div>
                )}
                {!isLoading && !error && (
                  <ReviewOutput review={review} />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
