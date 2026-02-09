import React, { useState } from 'react';
import { StudentLog } from '../types';
import { Plus, Search, Trash2, Calendar, User, Tag, Star } from 'lucide-react';

export const ConsultationLog: React.FC = () => {
  const [logs, setLogs] = useState<StudentLog[]>([
    {
      id: '1',
      studentName: '김지민',
      date: '2024-05-20',
      category: '진로',
      content: '이과/문과 선택에 대한 고민. 수학 성적이 오르지 않아 걱정함. 방과후 수업 추천함.',
      isImportant: true
    },
    {
      id: '2',
      studentName: '이준호',
      date: '2024-05-18',
      category: '교우관계',
      content: '학급 내 친구들과의 갈등 문제 상담. 지속적인 관찰 필요.',
      isImportant: false
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newLog, setNewLog] = useState<Partial<StudentLog>>({
    studentName: '',
    date: new Date().toISOString().split('T')[0],
    category: '학습',
    content: '',
    isImportant: false
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLog.studentName || !newLog.content) return;

    const log: StudentLog = {
      id: Date.now().toString(),
      studentName: newLog.studentName!,
      date: newLog.date!,
      category: newLog.category!,
      content: newLog.content!,
      isImportant: newLog.isImportant || false,
    };

    setLogs([log, ...logs]);
    setIsAdding(false);
    setNewLog({
      studentName: '',
      date: new Date().toISOString().split('T')[0],
      category: '학습',
      content: '',
      isImportant: false
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      setLogs(logs.filter(log => log.id !== id));
    }
  };

  const filteredLogs = logs.filter(log => 
    log.studentName.includes(searchTerm) || 
    log.content.includes(searchTerm) ||
    log.category.includes(searchTerm)
  );

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">학생 상담 일지</h2>
          <p className="text-slate-500">학생들의 고민과 상담 내용을 기록하고 관리하세요.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          새 기록 작성
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-emerald-100 animate-in fade-in slide-in-from-top-4">
          <h3 className="text-lg font-bold text-slate-900 mb-4">새로운 상담 기록</h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">학생 이름</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={newLog.studentName}
                  onChange={(e) => setNewLog({...newLog, studentName: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">날짜</label>
                <input 
                  type="date" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={newLog.date}
                  onChange={(e) => setNewLog({...newLog, date: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">상담 유형</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={newLog.category}
                  onChange={(e) => setNewLog({...newLog, category: e.target.value})}
                >
                  <option value="학습">학습 부진/태도</option>
                  <option value="진로">진로/진학</option>
                  <option value="교우관계">교우관계</option>
                  <option value="생활">생활지도/기타</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">상담 내용</label>
              <textarea 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none h-32 resize-none"
                value={newLog.content}
                onChange={(e) => setNewLog({...newLog, content: e.target.value})}
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="important"
                checked={newLog.isImportant}
                onChange={(e) => setNewLog({...newLog, isImportant: e.target.checked})}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
              />
              <label htmlFor="important" className="text-sm text-slate-700">중요 사항으로 표시</label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
              >
                취소
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
              >
                저장하기
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="학생 이름이나 상담 내용 검색..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {filteredLogs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                    <User className="w-12 h-12 mb-2 opacity-50" />
                    <p>기록이 없습니다.</p>
                </div>
            ) : (
                filteredLogs.map((log) => (
                    <div key={log.id} className={`bg-white p-5 rounded-xl border transition-all hover:shadow-md ${log.isImportant ? 'border-amber-200 ring-1 ring-amber-100' : 'border-slate-200'}`}>
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-lg text-slate-900">{log.studentName}</span>
                                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                    log.category === '진로' ? 'bg-purple-100 text-purple-700' :
                                    log.category === '교우관계' ? 'bg-pink-100 text-pink-700' :
                                    log.category === '학습' ? 'bg-blue-100 text-blue-700' :
                                    'bg-slate-100 text-slate-700'
                                }`}>
                                    {log.category}
                                </span>
                                {log.isImportant && (
                                    <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                                        <Star className="w-3 h-3 fill-current" /> 중요
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-slate-400 flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {log.date}
                                </span>
                                <button 
                                    onClick={() => handleDelete(log.id)}
                                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="삭제"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <p className="text-slate-600 leading-relaxed whitespace-pre-line text-sm">
                            {log.content}
                        </p>
                    </div>
                ))
            )}
        </div>
      </div>
    </div>
  );
};
