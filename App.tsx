import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { LessonPlanner } from './components/LessonPlanner';
import { QuizMaker } from './components/QuizMaker';
import { ConsultationLog } from './components/ConsultationLog';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard onNavigate={setCurrentView} />;
      case ViewState.LESSON_PLANNER:
        return <LessonPlanner />;
      case ViewState.QUIZ_MAKER:
        return <QuizMaker />;
      case ViewState.CONSULTATION_LOG:
        return <ConsultationLog />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderContent()}
    </Layout>
  );
}

export default App;
