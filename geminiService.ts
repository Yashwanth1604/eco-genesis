
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeAnalysis, CareerPath, SkillRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeResume = async (resumeText: string, targetRole: string): Promise<ResumeAnalysis> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this resume for the role of "${targetRole}":\n\n${resumeText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedActionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
          formattingScore: { type: Type.NUMBER },
          contentScore: { type: Type.NUMBER },
        },
        required: ["score", "pros", "cons", "missingKeywords", "suggestedActionItems", "formattingScore", "contentScore"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getCareerPath = async (currentSkills: string, interest: string): Promise<CareerPath> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Based on current skills: "${currentSkills}" and interests: "${interest}", generate a comprehensive career path roadmap.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          role: { type: Type.STRING },
          overview: { type: Type.STRING },
          salaryExpectation: { type: Type.STRING },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                timeframe: { type: Type.STRING },
                resources: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "description", "timeframe", "resources"]
            }
          }
        },
        required: ["role", "overview", "salaryExpectation", "roadmap"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getSkillAdvisory = async (careerGoal: string, currentLevel: string): Promise<SkillRecommendation[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide 5 specific skill recommendations for someone aiming to be a "${careerGoal}" starting from a "${currentLevel}" level.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            skill: { type: Type.STRING },
            reason: { type: Type.STRING },
            proficiencyNeeded: { type: Type.STRING },
            learningResources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  url: { type: Type.STRING }
                },
                required: ["title", "url"]
              }
            }
          },
          required: ["skill", "reason", "proficiencyNeeded", "learningResources"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};
