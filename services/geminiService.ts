import { GoogleGenAI, Type, Schema, ChatSession } from "@google/genai";
import { AnalysisResult, AnalysisType, RiskLevel, FileData, ResumeAnalysisResult, ResumeData } from "../types";

const apiKey = process.env.API_KEY || '';

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    riskScore: { type: Type.NUMBER, description: "A score from 0 (Safe) to 100 (Dangerous)" },
    riskLevel: { type: Type.STRING, enum: [RiskLevel.SAFE, RiskLevel.SUSPICIOUS, RiskLevel.DANGER] },
    verdict: { type: Type.STRING, description: "A short, punchy summary title" },
    redFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
    safePoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    advice: { type: Type.STRING },
  },
  required: ["riskScore", "riskLevel", "verdict", "redFlags", "advice"],
};

const resumeSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    atsScore: { type: Type.NUMBER, description: "ATS Score from 0 to 100" },
    matchLevel: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
    professionalSummary: { type: Type.STRING, description: "A critique of the candidate's summary" },
    missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Important keywords missing from the resume for this role" },
    formattingIssues: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Issues with fonts, layout, or structure" },
    improvements: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable steps to improve the resume" },
    recommendedRoles: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Job titles that fit this profile" },
    searchQueries: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 specific boolean search strings for finding jobs (e.g. 'React Developer remote')" },
  },
  required: ["atsScore", "matchLevel", "missingKeywords", "improvements", "searchQueries"],
};

const resumeBuildSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      fullName: { type: Type.STRING },
      title: { type: Type.STRING },
      contact: {
        type: Type.OBJECT,
        properties: {
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            location: { type: Type.STRING },
            linkedin: { type: Type.STRING },
            portfolio: { type: Type.STRING }
        },
        required: ["email", "phone"]
      },
      summary: { type: Type.STRING },
      skills: { type: Type.ARRAY, items: { type: Type.STRING } },
      experience: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                role: { type: Type.STRING },
                company: { type: Type.STRING },
                duration: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["role", "company", "points"]
        }
      },
      education: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                degree: { type: Type.STRING },
                school: { type: Type.STRING },
                year: { type: Type.STRING }
            },
            required: ["degree", "school"]
        }
      },
      projects: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                tech: { type: Type.STRING }
            },
            required: ["name", "description"]
        }
      }
    },
    required: ["fullName", "experience", "education", "skills"]
};

export const analyzeContent = async (text: string, type: AnalysisType, fileData?: FileData | FileData[]): Promise<AnalysisResult> => {
  if (!apiKey) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey });

  let systemInstruction = "";
  switch (type) {
    case AnalysisType.JOB:
      systemInstruction = "Analyze for job fraud. If multiple files (or text + file) are provided, treat one as the Job Description and the other as the Offer Letter/Evidence. CROSS-REFERENCE them strictly. Look for salary mismatches, logo inconsistencies, and domain spoofing.";
      break;
    case AnalysisType.PHISHING:
      systemInstruction = "Analyze for phishing. Detect fake URLs, urgency, credential harvesting.";
      break;
    case AnalysisType.PAYMENT_CONTEXT:
      systemInstruction = "Analyze for payment fraud. Detect fee scams, fake screenshots, QR scams.";
      break;
    case AnalysisType.IDENTITY:
      systemInstruction = "Analyze for identity fraud/catfishing. Detect bot patterns, romance scams.";
      break;
    case AnalysisType.AUDIO_ANALYSIS:
      systemInstruction = "Analyze this audio transcript/recording for voice fraud. Look for: 'Digital Arrest' threats, 'Hi Mum' scams, fake kidnapping, or AI-generated robotic tones. Detect urgency and coercion.";
      break;
    default:
      systemInstruction = "Analyze for fraud.";
  }

  try {
    const parts: any[] = [];
    if (fileData) {
      const files = Array.isArray(fileData) ? fileData : [fileData];
      files.forEach(f => {
          parts.push({ inlineData: { mimeType: f.mimeType, data: f.data } });
      });
    }
    parts.push({ text: text || "Analyze this content." });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ parts }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2,
      },
    });
    
    return JSON.parse(response.text || '{}') as AnalysisResult;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};

export const analyzeResume = async (text: string, fileData?: FileData): Promise<ResumeAnalysisResult> => {
  if (!apiKey) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are an expert ATS (Applicant Tracking System) Auditor and Career Coach. 
  Analyze the provided resume (PDF/Image) and optional job description text.
  Calculate a strict ATS score (0-100). Identify missing hard skills and soft skills.
  Generate specific job search queries that the user can use on LinkedIn/Internshala.`;

  try {
    const parts: any[] = [];
    if (fileData) {
      parts.push({ inlineData: { mimeType: fileData.mimeType, data: fileData.data } });
    }
    parts.push({ text: text ? `Target Job Description/Context: ${text}` : "Analyze this resume for general employability." });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ parts }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: resumeSchema,
        temperature: 0.3,
      },
    });

    return JSON.parse(response.text || '{}') as ResumeAnalysisResult;
  } catch (error) {
    console.error("Resume Analysis Error:", error);
    throw error;
  }
};

export const buildResume = async (details: string): Promise<ResumeData> => {
  if (!apiKey) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are a Professional Resume Writer. 
  Take the user's rough notes, skills, and experience, and restructure them into a world-class professional resume JSON.
  Enhance the descriptions with strong action verbs (Achieved, Spearheaded, Developed).
  Keep it concise and impactful. If information is missing (like dates), use placeholders or realistic estimates based on context.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ parts: [{ text: `User Details:\n${details}` }] }],
    config: { 
        systemInstruction, 
        temperature: 0.5,
        responseMimeType: "application/json",
        responseSchema: resumeBuildSchema
    },
  });

  return JSON.parse(response.text || '{}') as ResumeData;
};

// Chat Service for Interview Coach
let chatSession: any = null;

export const initInterviewChat = async (role: string) => {
    if (!apiKey) throw new Error("API Key is missing");
    const ai = new GoogleGenAI({ apiKey });
    
    chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `You are a professional, slightly strict HR Interviewer conducting a mock interview for the role of: ${role}. 
            Start by asking a relevant introductory question. 
            After the user replies, provide brief feedback (use italic text) and then ask the next question. 
            Cover technical, behavioral, and situational questions. Keep responses concise.`
        }
    });
    
    // Start the conversation
    const result = await chatSession.sendMessage({ message: "Start the interview." });
    return result.text;
};

export const sendChatMessage = async (msg: string) => {
    if (!chatSession) throw new Error("Chat session not initialized");
    const result = await chatSession.sendMessage({ message: msg });
    return result.text;
};