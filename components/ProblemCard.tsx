'use client';

import { useState } from 'react';
import { Problem } from '@/types';

interface ProblemCardProps {
  problem: Problem;
  index: number;
  onToggleStar: (id: string) => void;
}

const DIFFICULTY_STYLE: Record<string, string> = {
  하: 'bg-green-100 text-green-700 border-green-300',
  중: 'bg-blue-100 text-blue-700 border-blue-300',
  상: 'bg-red-100 text-red-700 border-red-300',
};

/** 개별 생성 문제 카드 */
export default function ProblemCard({ problem, index, onToggleStar }: ProblemCardProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className={`
      rounded-2xl p-5 shadow-sm border-2 bg-white
      ${problem.isStarred ? 'border-blue-400' : 'border-gray-200'}
      transition-all duration-200 hover:shadow-md
    `}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
            {index}
          </span>
          <span className={`
            text-xs font-bold px-2 py-1 rounded-full border
            ${DIFFICULTY_STYLE[problem.difficulty]}
          `}>
            난이도 {problem.difficulty}
          </span>
        </div>
        <button
          onClick={() => onToggleStar(problem.id)}
          className="text-2xl transition-transform hover:scale-125"
          title={problem.isStarred ? '별표 해제' : '어려운 문제로 표시'}
        >
          {problem.isStarred ? '⭐' : '☆'}
        </button>
      </div>

      <p className="font-medium text-gray-800 mb-4 text-base leading-relaxed">
        {problem.question}
      </p>

      {problem.options && (
        <div className="space-y-2 mb-4">
          {problem.options.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelected(opt)}
              className={`
                w-full text-left px-4 py-2 rounded-xl border-2 transition-all
                ${selected === opt
                  ? showAnswer && opt === problem.answer
                    ? 'border-green-400 bg-green-50 text-green-700'
                    : showAnswer
                    ? 'border-red-400 bg-red-50 text-red-700'
                    : 'border-blue-400 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'}
              `}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      <button
        onClick={() => setShowAnswer(!showAnswer)}
        className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors"
      >
        {showAnswer ? '🙈 정답 숨기기' : '💡 정답 보기'}
      </button>

      {showAnswer && (
        <div className="mt-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
          <p className="font-bold text-blue-700 mb-1">✅ 정답: {problem.answer}</p>
          <p className="text-gray-600 text-sm">{problem.explanation}</p>
        </div>
      )}
    </div>
  );
}
