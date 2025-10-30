'use client';

import { useState } from 'react';
import { generateIdeas } from '@/lib/api';
import { SavedIdea } from '@/lib/types';
import IdeaForm from '@/components/IdeaForm';
import IdeaList from '@/components/IdeaList';
import ErrorAlert from '@/components/ErrorAlert';

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [ideas, setIdeas] = useState<SavedIdea[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentPersona, setCurrentPersona] = useState('');
  const [currentIndustry, setCurrentIndustry] = useState('');

  const handleGenerateIdeas = async (persona: string, industry: string) => {
    setIsLoading(true);
    setError(null);
    setIdeas([]);

    try {
      console.log('Generating ideas for:', { persona, industry });

      const response = await generateIdeas({
        persona,
        industry,
      });

      console.log('Ideas generated:', response);

      setIdeas(response.ideas);
      setCurrentPersona(persona);
      setCurrentIndustry(industry);

      // Scroll to results
      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth',
        });
      }, 100);

    } catch (err) {
      console.error('Error generating ideas:', err);

      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Content Multiplier
              </h1>
              <p className="text-sm text-gray-600">
                Sinh ý tưởng content tự động bằng AI
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Cách sử dụng
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Nhập <strong>Persona</strong> (đối tượng mục tiêu) của bạn</li>
            <li>Nhập <strong>Industry</strong> (ngành nghề) mà bạn làm việc</li>
            <li>Click <strong>Generate Ideas</strong> để AI tạo 10 ý tưởng content</li>
            <li>Đợi AI xử lý (thường mất 5-15 giây)</li>
            <li>Xem danh sách ý tưởng được tạo ra bên dưới</li>
          </ol>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Tạo ý tưởng mới
          </h2>
          <IdeaForm onSubmit={handleGenerateIdeas} isLoading={isLoading} />
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-8">
            <ErrorAlert message={error} onClose={() => setError(null)} />
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <div className="flex flex-col items-center justify-center">
              <svg
                className="animate-spin h-12 w-12 text-primary-600 mb-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Đang tạo ý tưởng...
              </h3>
              <p className="text-gray-600 text-center">
                AI đang phân tích và tạo 10 ý tưởng content cho bạn.
                <br />
                Quá trình này có thể mất 5-15 giây.
              </p>
            </div>
          </div>
        )}

        {/* Ideas List */}
        {!isLoading && ideas.length > 0 && (
          <IdeaList
            ideas={ideas}
            persona={currentPersona}
            industry={currentIndustry}
          />
        )}

        {/* Empty State */}
        {!isLoading && ideas.length === 0 && !error && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Chưa có ý tưởng nào
            </h3>
            <p className="text-gray-600">
              Điền form bên trên để bắt đầu tạo ý tưởng content
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>
            Powered by AI • OpenAI • Anthropic • Google Gemini • Deepseek
          </p>
        </div>
      </footer>
    </div>
  );
}
