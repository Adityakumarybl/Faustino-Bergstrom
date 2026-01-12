
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ReviewAnalysis } from "../types";

const API_KEY = process.env.API_KEY || '';

export const analyzeReviews = async (rawText: string): Promise<ReviewAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `Analyze the following customer reviews and provide a structured sentiment analysis dashboard data.
  If the reviews have dates, use them for the sentiment trend. If not, assign sequential week-based dates starting from today.
  
  Reviews:
  """
  ${rawText}
  """
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sentimentTrend: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                score: { type: Type.NUMBER, description: "Average sentiment score from -1 to 1" },
                count: { type: Type.NUMBER }
              },
              required: ["date", "score", "count"]
            }
          },
          topKeywords: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                size: { type: Type.NUMBER },
                sentiment: { type: Type.STRING, enum: ["positive", "negative", "neutral"] }
              },
              required: ["text", "size", "sentiment"]
            }
          },
          executiveSummary: {
            type: Type.OBJECT,
            properties: {
              overview: { type: Type.STRING },
              actionableItems: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    priority: { type: Type.STRING, enum: ["high", "medium", "low"] }
                  },
                  required: ["title", "description", "priority"]
                }
              }
            },
            required: ["overview", "actionableItems"]
          },
          rawStats: {
            type: Type.OBJECT,
            properties: {
              totalReviews: { type: Type.NUMBER },
              averageScore: { type: Type.NUMBER },
              positivityRate: { type: Type.NUMBER }
            },
            required: ["totalReviews", "averageScore", "positivityRate"]
          }
        },
        required: ["sentimentTrend", "topKeywords", "executiveSummary", "rawStats"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const chatWithAnalysis = async (
  query: string, 
  analysisData: ReviewAnalysis, 
  history: any[],
  useDeepThinking: boolean = false
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `You are a professional Customer Experience Analyst. 
  You are helping a user understand the results of a sentiment analysis.
  Analysis Context:
  - Average Score: ${analysisData.rawStats.averageScore}
  - Positivity Rate: ${analysisData.rawStats.positivityRate}%
  - Key Insights: ${analysisData.executiveSummary.overview}
  - Top Issues: ${analysisData.executiveSummary.actionableItems.map(i => i.title).join(', ')}

  Answer user questions based on this data. Be concise, professional, and data-driven.`;

  const config: any = {
    systemInstruction,
  };

  if (useDeepThinking) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: [...history, { role: 'user', parts: [{ text: query }] }],
    config
  });

  return response.text || "I'm sorry, I couldn't process that request.";
};
