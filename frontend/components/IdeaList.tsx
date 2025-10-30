'use client';

import { SavedIdea } from '@/lib/types';
import IdeaCard from './IdeaCard';

interface IdeaListProps {
  ideas: SavedIdea[];
  persona: string;
  industry: string;
}

export default function IdeaList({ ideas, persona, industry }: IdeaListProps) {
  if (ideas.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <div className="bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold mb-2">
          Ý tưởng content đã được tạo!
        </h2>
        <p className="text-primary-100">
          Đây là <span className="font-semibold">{ideas.length} ý tưởng</span> cho{' '}
          <span className="font-semibold">{persona}</span> trong ngành{' '}
          <span className="font-semibold">{industry}</span>
        </p>
      </div>

      <div className="space-y-4">
        {ideas.map((idea, index) => (
          <IdeaCard key={idea.id} idea={idea} index={index} />
        ))}
      </div>
    </div>
  );
}
