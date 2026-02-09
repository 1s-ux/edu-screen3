import React from 'react';
import { ViewState } from '../types';
import { Calendar, Clock, FileText, Sparkles, ExternalLink } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: ViewState) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const today = new Date().toLocaleDateString('ko-KR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    weekday: 'long' 
  });

  const quickLinks = [
    { name: '나이스(NEIS)', url: 'https://www.neis.go.kr', color: 'bg-blue-50 text-blue-700' },
    { name: 'EBS 온라인클래스', url: 'https://oc.ebssw.kr', color: 'bg-green-50 text-green-700' },
    { name: '교육부', url: 'https://www.moe.go.kr', color: 'bg-slate-50 text-slate-700' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">안녕하세요, 김선생님! 👋</h1>
        <p className="text-slate-500">{today} | 오늘도 힘찬 하루 되세요.</p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          onClick={() => onNavigate(ViewState.LESSON_PLANNER)}
          className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles className="w-24 h-24 text-indigo-600 transform rotate-12 translate-x-4 -translate-y-4" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 text-indigo-600">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">AI 수업 지도안</h3>
            <p className="text-sm text-slate-500 mb-4">
              주제와 학년만 입력하세요. <br/>
              체계적인 수업 지도안을 10초 만에 생성합니다.
            </p>
            <span className="text-sm font-medium text-indigo-600 group-hover:underline">작성하기 &rarr;</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigate(ViewState.QUIZ_MAKER)}
          className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-pink-200 transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles className="w-24 h-24 text-pink-600 transform -rotate-12 translate-x-4 -translate-y-4" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4 text-pink-600">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">AI 퀴즈 생성기</h3>
            <p className="text-sm text-slate-500 mb-4">
              수업 내용을 복습할 쪽지시험이 필요하신가요? <br/>
              난이도별 맞춤 퀴즈를 생성하세요.
            </p>
            <span className="text-sm font-medium text-pink-600 group-hover:underline">생성하기 &rarr;</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigate(ViewState.CONSULTATION_LOG)}
          className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 text-emerald-600">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">학생 상담 관리</h3>
            <p className="text-sm text-slate-500 mb-4">
              학생들과의 상담 내용을 안전하게 기록하고,<br/>
              주요 이슈를 놓치지 마세요.
            </p>
            <span className="text-sm font-medium text-emerald-600 group-hover:underline">기록하기 &rarr;</span>
          </div>
        </div>
      </div>

      {/* Upcoming Schedule (Mock) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">오늘의 일정</h3>
        <div className="space-y-4">
          {[
            { time: '09:00 - 09:45', title: '1교시: 수학 (2-3반)', type: '수업', color: 'bg-indigo-100 text-indigo-700' },
            { time: '10:00 - 10:45', title: '2교시: 수학 (2-1반)', type: '수업', color: 'bg-indigo-100 text-indigo-700' },
            { time: '11:00 - 11:30', title: '학부모 상담 (김철수)', type: '상담', color: 'bg-emerald-100 text-emerald-700' },
            { time: '14:00 - 15:00', title: '교직원 회의', type: '회의', color: 'bg-orange-100 text-orange-700' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-500 w-24">{item.time}</span>
              <div className="flex-1">
                <p className="font-semibold text-slate-800">{item.title}</p>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-bold ${item.color}`}>
                {item.type}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* External Links */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">빠른 링크</h3>
        <div className="flex flex-wrap gap-4">
          {quickLinks.map((link) => (
            <a 
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80 ${link.color}`}
            >
              {link.name}
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
