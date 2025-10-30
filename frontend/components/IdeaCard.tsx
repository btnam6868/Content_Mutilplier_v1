'use client';

import { SavedIdea } from '@/lib/types';

interface IdeaCardProps {
  idea: SavedIdea;
  index: number;
}

export default function IdeaCard({ idea, index }: IdeaCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold">
            {index + 1}
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {idea.title}
          </h3>

          <p className="text-gray-700 mb-3 leading-relaxed">
            {idea.description}
          </p>

          <div className="bg-gray-50 border-l-4 border-primary-500 p-3 rounded">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-700">Lý do: </span>
              {idea.rationale}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
