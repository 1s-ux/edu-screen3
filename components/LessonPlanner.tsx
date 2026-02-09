import React, { useState } from 'react';
import { generateLessonPlan } from '../services/gemini';
import { LessonPlan } from '../types';
import { Loader2, Download, RefreshCw, BookOpen, Clock, Target, Layers, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const LessonPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LessonPlan | null>(null);
  
  const [formData, setFormData] = useState({
    subject: '',
    grade: '',
    topic: '',
    duration: '45분'
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.topic) return;

    setLoading(true);
    try {
      const plan = await generateLessonPlan(
        formData.subject,
        formData.grade,
        formData.topic,
        formData.duration
      );
      setResult(plan);
    } catch (error) {
      alert("지도안 생성 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* Input Section */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">수업 설계</h2>
          </div>
          
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">과목</label>
              <input 
                type="text"
                placeholder="예: 수학, 영어, 역사"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">학년/대상</label>
              <input 
                type="text"
                placeholder="예: 중학교 2학년"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.grade}
                onChange={(e) => setFormData({...formData, grade: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">수업 주제</label>
              <textarea 
                placeholder="예: 피타고라스의 정리 증명 및 활용"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all h-24 resize-none"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">수업 시간</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
              >
                <option value="40분">40분 (초등)</option>
                <option value="45분">45분 (중등)</option>
                <option value="50분">50분 (고등)</option>
                <option value="90분">90분 (블록 수업)</option>
              </select>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  생성 중...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  지도안 생성하기
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Output Section */}
      <div className="lg:col-span-8">
        {result ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">{result.title}</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => window.print()} 
                  className="p-2 text-slate-500 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200"
                  title="인쇄 / PDF 저장"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-8 space-y-8">
              {/* Objectives */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
                  <Target className="w-5 h-5" />
                  <h4>학습 목표</h4>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-700 bg-indigo-50 p-4 rounded-xl">
                  {result.objectives.map((obj, idx) => (
                    <li key={idx} className="leading-relaxed">{obj}</li>
                  ))}
                </ul>
              </div>

              {/* Materials */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
                  <Layers className="w-5 h-5" />
                  <h4>준비물</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.materials.map((mat, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outline Table */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
                  <Clock className="w-5 h-5" />
                  <h4>수업 흐름</h4>
                </div>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-200">
                        <th className="p-4 font-semibold w-32">시간</th>
                        <th className="p-4 font-semibold w-40">활동 단계</th>
                        <th className="p-4 font-semibold">상세 내용</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {result.outline.map((step, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 text-slate-600 font-medium align-top">{step.time}</td>
                          <td className="p-4 text-slate-900 font-semibold align-top">{step.activity}</td>
                          <td className="p-4 text-slate-700 leading-relaxed whitespace-pre-line">{step.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400 p-8 text-center">
            {loading ? (
              <div className="space-y-4 animate-pulse">
                <div className="w-16 h-16 bg-indigo-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-indigo-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-700">AI가 수업 지도안을 작성하고 있습니다...</h3>
                <p className="text-sm">약 10-20초 정도 소요됩니다. 잠시만 기다려주세요.</p>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 bg-slate-50 rounded-full mb-4 flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-1">수업 지도안이 여기에 표시됩니다</h3>
                <p className="max-w-xs mx-auto">왼쪽 패널에 주제와 학년을 입력하고 '생성하기' 버튼을 눌러주세요.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};