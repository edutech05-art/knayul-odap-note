'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; color: string; emoji: string }[] = [
  { name: '국어', color: 'bg-blue-500 hover:bg-blue-600', emoji: '📖' },
  { name: '영어', color: 'bg-sky-500 hover:bg-sky-600', emoji: '🔤' },
  { name: '수학', color: 'bg-indigo-500 hover:bg-indigo-600', emoji: '📐' },
  { name: '과학', color: 'bg-teal-500 hover:bg-teal-600', emoji: '🔬' },
  { name: '역사', color: 'bg-slate-600 hover:bg-slate-700', emoji: '📜' },
];

/** 과목 선택 버튼 컴포넌트 */
export default function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-center text-blue-700 mb-4">
        📚 과목을 선택하세요
      </h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {SUBJECTS.map(({ name, color, emoji }) => (
          <button
            key={name}
            onClick={() => onSelect(name)}
            className={`
              flex flex-col items-center gap-1 px-5 py-4 rounded-2xl text-white font-bold shadow-md
              transition-all duration-200 transform hover:scale-105 active:scale-95
              border-2 border-white min-w-[90px]
              ${color}
              ${selected === name ? 'ring-4 ring-blue-300 ring-offset-2 scale-105 shadow-xl' : ''}
            `}
          >
            <span className="text-3xl drop-shadow">{emoji}</span>
            <span className="text-base font-black">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
