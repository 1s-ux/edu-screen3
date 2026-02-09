export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LESSON_PLANNER = 'LESSON_PLANNER',
  QUIZ_MAKER = 'QUIZ_MAKER',
  CONSULTATION_LOG = 'CONSULTATION_LOG'
}

export interface StudentLog {
  id: string;
  studentName: string;
  date: string;
  category: string;
  content: string;
  isImportant: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface LessonPlan {
  title: string;
  objectives: string[];
  materials: string[];
  outline: {
    time: string;
    activity: string;
    details: string;
  }[];
}
