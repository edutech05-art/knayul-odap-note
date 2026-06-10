'use client';

import { useState } from 'react';
import SubjectSelector from './SubjectSelector';
import ImageUploader from './ImageUploader';
import ProblemCountSelector from './ProblemCountSelector';
import ProblemCard from './ProblemCard';
import ConceptSummaryBox from './ConceptSummary';
import FillBlankSection from './FillBlankSection';
import { Subject, AnalysisResult, Problem } from '@/types';
import logger from '@/utils/logger';

type Step = 'setup' | 'loading' | 'result';

/** 메인 클라이언트 컴포넌트 */
export default function MainClient() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [step, setStep] = useState<Step>('setup');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleToggleStar = (id: string) => {
    setProblems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isStarred: !p.isStarred } : p))
    );
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 선택해주세요!'); return; }
    if (!imageFile) { setError('문제 사진을 업로드해주세요!'); return; }

    setError(null);
    setStep('loading');
    logger.info('문제 생성 요청 시작');

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('subject', subject);
      formData.append('count', String(count));

      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      if (!res.ok) throw new Error((await res.json()).error || '오류가 발생했습니다.');

      const data: AnalysisResult = await res.json();
      setResult(data);
      setProblems(data.generatedProblems);
      setStep('result');
      logger.info('문제 생성 완료');
    } catch (err) {
      logger.error('문제 생성 실패', err);
      setError(err instanceof Error ? err.message : '문제 생성 중 오류가 발생했습니다.');
      setStep('setup');
    }
  };

  const handleReset = () => {
    setStep('setup');
    setResult(null);
    setProblems([]);
    setSubject(null);
    setImageFile(null);
    setPreview(null);
    setCount(5);
    setError(null);
  };

  return (
    <div className="min-h-screen relative">
      {/* 킬루아 배경 이미지 */}
      <img
        src="https://preview.redd.it/killua-is-horribly-mischaracterized-v0-xv79a76xvd6e1.png?width=457&format=png&auto=webp&s=67488e3138e0f9204a497256faf349cfe086de63"
        alt=""
        className="fixed bottom-0 right-0 object-contain object-bottom z-0 select-none pointer-events-none"
        style={{ opacity: 0.9, height: '130%', maxHeight: '130vh' }}
      />

    <div className="relative z-10 px-4 py-8 max-w-3xl mx-auto">
      {/* 헤더 */}
      <header className="text-center mb-8">
        <div className="animate-float inline-block mb-2">
          <span className="text-8xl">📝</span>
        </div>
        <h1 className="text-3xl font-black text-white drop-shadow-lg">
          김나율의 오답노트
        </h1>
        <p className="text-blue-200 mt-1 font-medium drop-shadow">
          문제 사진을 올리면 AI가 유사 문제를 만들어줘요!
        </p>
      </header>

      {step === 'setup' && (
        <div className="space-y-5 animate-fade-in">
          {/* 과목 선택 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <SubjectSelector selected={subject} onSelect={setSubject} />
          </div>

          {/* 이미지 업로드 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
          </div>

          {/* 문제 개수 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <ProblemCountSelector count={count} onChange={setCount} />
          </div>

          {/* 에러 메시지 */}
          {error && (
            <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 text-center">
              <p className="text-red-600 font-bold">⚠️ {error}</p>
            </div>
          )}

          {/* 생성 버튼 */}
          <button
            onClick={handleGenerate}
            className={`
              w-full py-5 rounded-full text-2xl font-black shadow-lg
              transition-all duration-200 transform
              ${subject && imageFile
                ? 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:shadow-xl active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
              border-2 border-white
            `}
            disabled={!subject || !imageFile}
          >
            📝 문제 생성하기
          </button>
        </div>
      )}

      {step === 'loading' && (
        <div className="flex flex-col items-center justify-center py-20 gap-6 animate-fade-in">
          <div className="text-8xl animate-wiggle">📝</div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 text-center">
            <p className="text-2xl font-black text-blue-700 mb-2">AI가 문제를 분석 중이에요!</p>
            <p className="text-gray-400">잠시만 기다려주세요...</p>
            <div className="mt-4 flex justify-center gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'result' && result && (
        <div className="space-y-5 animate-fade-in">
          {/* 결과 헤더 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-white/50 text-center">
            <p className="text-2xl font-black text-blue-700">
              🎉 {result.subject} — {result.topic}
            </p>
            <p className="text-gray-400 mt-1 text-sm">
              ⭐ 별표 = 어렵거나 실수하기 쉬운 문제 | 난이도: 하🟢 중🔵 상🔴
            </p>
          </div>

          {/* 핵심 개념 */}
          <ConceptSummaryBox data={result.conceptSummary} topic={result.topic} />

          {/* 생성 문제 */}
          <div>
            <h2 className="text-xl font-bold text-white drop-shadow mb-4">
              📝 유사 문제 ({problems.length}개)
            </h2>
            <div className="space-y-4">
              {problems.map((problem, i) => (
                <div key={problem.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                  <ProblemCard
                    problem={problem}
                    index={i + 1}
                    onToggleStar={handleToggleStar}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 빈칸 채우기 */}
          {result.fillBlankProblems?.length > 0 && (
            <FillBlankSection problems={result.fillBlankProblems} />
          )}

          {/* 별표 문제 요약 */}
          {problems.some((p) => p.isStarred) && (
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 border border-blue-200 shadow-lg">
              <h3 className="font-bold text-blue-700 mb-3">⭐ 내가 어려워하는 문제</h3>
              <ul className="space-y-1">
                {problems
                  .filter((p) => p.isStarred)
                  .map((p, i) => (
                    <li key={p.id} className="text-gray-700 text-sm">
                      {i + 1}. {p.question.slice(0, 40)}...
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {/* 처음으로 버튼 */}
          <button
            onClick={handleReset}
            className="w-full py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xl font-black shadow-lg transition-all hover:scale-105 border-2 border-white"
          >
            🔄 새 문제 올리기
          </button>
        </div>
      )}

      {/* 하단 */}
      <footer className="text-center mt-8 text-gray-300 text-sm">
        <p>📝 열심히 공부하자! 나율아 화이팅!</p>
      </footer>
    </div>
    </div>
  );
}
