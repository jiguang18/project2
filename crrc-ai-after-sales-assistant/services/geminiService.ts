import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DiagnosisResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const diagnosisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    faultType: { type: Type.STRING, description: "The technical name of the fault." },
    severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"], description: "Severity level." },
    confidence: { type: Type.NUMBER, description: "Confidence score between 0 and 100." },
    rootCause: { type: Type.STRING, description: "Detailed explanation of why the fault occurred." },
    solutionSteps: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Step-by-step repair instructions."
    },
    requiredParts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          cost: { type: Type.NUMBER, description: "Estimated cost in CNY" },
          id: { type: Type.STRING, description: "Mock part ID" }
        }
      }
    },
    estimatedCost: { type: Type.NUMBER, description: "Total estimated cost in CNY." },
    estimatedTime: { type: Type.STRING, description: "Estimated repair time (e.g., '2 hours')." },
    isExpertNeeded: { type: Type.BOOLEAN, description: "True if the issue is complex and needs human expert review." }
  },
  required: ["faultType", "severity", "rootCause", "solutionSteps", "estimatedCost", "isExpertNeeded"]
};

export const diagnoseFault = async (description: string, imageBase64?: string): Promise<DiagnosisResult> => {
  try {
    const parts: any[] = [];
    
    if (imageBase64) {
      // Strip prefix if present (e.g. data:image/png;base64,)
      const cleanBase64 = imageBase64.split(',')[1] || imageBase64;
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: cleanBase64
        }
      });
    }

    parts.push({
      text: `You are a Senior Technical Expert for CRRC (China Railway Rolling Stock Corporation). 
      Analyze the following fault report for a railway vehicle. 
      If an image is provided, analyze the visual defects.
      
      User Description: "${description}"
      
      Provide a structured diagnosis including potential root causes, step-by-step solutions, required spare parts with estimated costs (in CNY), and whether human expert intervention is recommended.
      Be professional, technical, and precise.`
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: diagnosisSchema,
        systemInstruction: "You are an AI assistant specialized in railway maintenance, troubleshooting, and supply chain finance.",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as DiagnosisResult;
  } catch (error) {
    console.error("Diagnosis Error:", error);
    // Return a fallback mock in case of error for the prototype to not crash completely
    return {
      faultType: "System Communication Error",
      severity: "Medium",
      confidence: 0,
      rootCause: "Unable to connect to AI diagnosis engine.",
      solutionSteps: ["Check network connection", "Retry analysis"],
      requiredParts: [],
      estimatedCost: 0,
      estimatedTime: "N/A",
      isExpertNeeded: false
    };
  }
};
