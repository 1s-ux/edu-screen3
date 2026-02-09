import React, { useState } from 'react';
import { generateQuiz } from '../services/gemini';
import { QuizQuestion } from '../types';
import { Loader2, CheckCircle, HelpCircle, AlertCircle, FileText, Eye, EyeOff, Sparkles } from 'lucide-react';

export const QuizMaker: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [showAnswers, setShowAnswers] = useState(false);

  const [formData, setFormData] = useState({
    topic: '',
    difficulty: '중',
    count: 5
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic) return;

    setLoading(true);
    setQuestions([]);
    setShowAnswers(false);

    try {
      const result = await generateQuiz(
        formData.topic,
        formData.difficulty,
        formData.count
      );
      setQuestions(result);
    } catch (error) {
      alert("퀴즈 생성 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Control Panel */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">퀴즈 생성</h2>
          </div>
          
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">퀴즈 주제/텍스트</label>
              <textarea 
                placeholder="예: 임진왜란의 배경과 결과, 또는 교과서 본문 텍스트를 붙여넣으세요."
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all h-32 resize-none"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">난이도</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                >
                  <option value="상">상 (어려움)</option>
                  <option value="중">중 (보통)</option>
                  <option value="하">하 (쉬움)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">문항 수</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                  value={formData.count}
                  onChange={(e) => setFormData({...formData, count: Number(e.target.value)})}
                >
                  <option value={3}>3문제</option>
                  <option value={5}>5문제</option>
                  <option value={10}>10문제</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-pink-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  생성 중...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  퀴즈 생성하기
                </>
              )}
            </button>
          </form>
        </div>

        {questions.length > 0 && (
            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-indigo-800">
                    <p className="font-bold mb-1">팁</p>
                    <p>생성된 퀴즈는 수업 전 동기 유발이나 수업 후 형성 평가로 활용하기 좋습니다.</p>
                </div>
            </div>
        )}
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-8">
        {questions.length > 0 ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg text-slate-800">생성된 퀴즈 ({questions.length}문항)</h3>
                <button 
                    onClick={() => setShowAnswers(!showAnswers)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                    {showAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {showAnswers ? '정답 숨기기' : '정답 보기'}
                </button>
            </div>

            <div className="grid gap-6">
              {questions.map((q, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center font-bold text-sm">
                      Q{idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-lg font-medium text-slate-900 mb-4">{q.question}</p>
                      
                      <div className="space-y-2 mb-4">
                        {q.options.map((opt, optIdx) => (
                          <div 
                            key={optIdx} 
                            className={`p-3 rounded-lg border text-sm transition-colors flex items-center gap-3 ${
                              showAnswers && opt === q.answer 
                                ? 'bg-green-50 border-green-200 text-green-800'
                                : 'bg-slate-50 border-transparent text-slate-700'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                showAnswers && opt === q.answer ? 'border-green-500 bg-green-500 text-white' : 'border-slate-300 bg-white'
                            }`}>
                                {showAnswers && opt === q.answer && <CheckCircle className="w-3 h-3" />}
                            </div>
                            {opt}
                          </div>
                        ))}
                      </div>

                      {showAnswers && (
                        <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-800">
                          <span className="font-bold block mb-1">💡 해설</span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400 p-8 text-center">
            {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="w-16 h-16 bg-pink-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-pink-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-700">AI가 문제를 출제하고 있습니다...</h3>
                </div>
            ) : (
                <>
                    <div className="w-16 h-16 bg-slate-50 rounded-full mb-4 flex items-center justify-center">
                    <FileText className="w-8 h-8 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">퀴즈 결과가 여기에 표시됩니다</h3>
                    <p className="max-w-xs mx-auto">주제를 입력하여 맞춤형 문제를 생성해보세요.</p>
                </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};