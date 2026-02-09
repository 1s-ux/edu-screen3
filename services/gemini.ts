import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-3-flash-preview';

export const generateLessonPlan = async (subject: string, grade: string, topic: string, duration: string) => {
  if (!apiKey) throw new Error("API Key is missing");

  const prompt = `
    당신은 한국의 중고등학교 전문 교사입니다. 
    다음 정보를 바탕으로 상세한 수업 지도안을 작성해주세요.
    
    과목: ${subject}
    학년: ${grade}
    주제: ${topic}
    수업 시간: ${duration}

    응답은 반드시 유효한 JSON 형식이어야 하며, 다음 스키마를 따라야 합니다:
    {
      "title": "수업 제목",
      "objectives": ["학습 목표1", "학습 목표2"],
      "materials": ["준비물1", "준비물2"],
      "outline": [
        { "time": "도입 (5분)", "activity": "동기 유발", "details": "상세 활동 내용" },
        { "time": "전개 (30분)", "activity": "개념 설명", "details": "상세 활동 내용" }
      ]
    }
    
    Markdown 코드 블록 없이 순수 JSON 문자열만 반환하세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const generateQuiz = async (topic: string, difficulty: string, count: number) => {
  if (!apiKey) throw new Error("API Key is missing");

  const prompt = `
    주제 '${topic}'에 대해 한국 중고등학생 수준의 ${difficulty} 난이도 객관식 퀴즈 ${count}문제를 만들어주세요.
    
    응답은 반드시 다음 JSON 구조를 가진 배열이어야 합니다:
    [
      {
        "question": "문제 지문",
        "options": ["보기1", "보기2", "보기3", "보기4"],
        "answer": "정답 보기의 정확한 텍스트",
        "explanation": "정답 해설"
      }
    ]
    
    Markdown 코드 블록 없이 순수 JSON 문자열만 반환하세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Quiz Error:", error);
    throw error;
  }
};
