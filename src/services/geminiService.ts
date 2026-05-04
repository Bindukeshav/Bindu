import { GoogleGenAI, Type } from "@google/genai";
import { Criterion, EvaluationResult, ExtractedValue } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function evaluateTender(
  documentText: string,
  criteria: Criterion[]
): Promise<{ result: EvaluationResult; extractions: ExtractedValue[] }> {
  const prompt = `
    You are an expert tender evaluator. I will provide you with text from a tender bid document.
    Your task is to evaluate the document against the following criteria:
    ${criteria.map(c => `- ${c.name} (Required: ${c.requiredValue}): ${c.description}`).join('\n')}

    Analyze the document for each criterion, extract the relevant information, and move to a final decision.
    Return the result in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      { text: prompt },
      { text: `DOCUMENT CONTENT:\n${documentText}` }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          result: {
            type: Type.OBJECT,
            properties: {
              eligible: { type: Type.STRING, enum: ['eligible', 'not_eligible', 'needs_review'] },
              confidence: { type: Type.NUMBER },
              explanation: { type: Type.STRING },
              mismatches: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    criterion: { type: Type.STRING },
                    required: { type: Type.STRING },
                    extracted: { type: Type.STRING }
                  }
                }
              }
            },
            required: ['eligible', 'confidence', 'explanation', 'mismatches']
          },
          extractions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                criterionId: { type: Type.STRING },
                value: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                source: { type: Type.STRING },
                page: { type: Type.NUMBER },
                snippet: { type: Type.STRING }
              },
              required: ['criterionId', 'value', 'confidence', 'source']
            }
          }
        },
        required: ['result', 'extractions']
      }
    }
  });

  const parsed = JSON.parse(response.text || '{}');
  return {
    result: parsed.result as EvaluationResult,
    extractions: (parsed.extractions as ExtractedValue[]).map(e => ({
      ...e,
      // Map back to actual criterion ID if AI hallucinated or used names
      criterionId: criteria.find(c => c.name.toLowerCase().includes(e.criterionId.toLowerCase()) || e.criterionId === c.id)?.id || e.criterionId
    }))
  };
}
