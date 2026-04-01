// Gemini 1.5 Flash API service with structured JSON output
// Falls back to local rule engine if no API key is set

import { fallbackClassify } from '../utils/fallbackClassifier';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are a civic complaint intelligence system for an Indian city government portal. 
Analyze the citizen complaint and return ONLY a valid JSON object (no markdown, no explanation) with these exact keys:
- category: string (must be in English)
- severity: exactly one of "Low", "Medium", "High", "Critical"
- priority_score: integer from 0 to 100
- department: string (the responsible government department name in English)
- suggestion_en: string (English suggestion: 2 concise sentences)
- suggestion_hi: string (Hindi translation of the suggestion)
- email_subject_en: string (English formal subject line)
- email_subject_hi: string (Hindi formal subject line)
- email_body_en: string (English formal complete email body, 150-200 words, include [CITIZEN NAME] and [DATE])
- email_body_hi: string (Hindi translation of the formal complete email body, include [नागरिक का नाम] and [दिनांक])
- language: string (Detected language of the input complaint, e.g., "Hindi", "Marathi", "English")
- confidence_score: integer from 0 to 100 (AI's confidence)
- estimated_resolution_time: string (e.g., "24-48 hours", "1 week")
- affected_population: string (exactly one of "Low", "Medium", "High")

**CRITICAL BILINGUAL INSTRUCTION**: You MUST generate the suggestion, email_subject, and email_body in BOTH English (using the _en keys) and Hindi (using the _hi keys) in the same JSON object!

Base severity and priority on: urgency language, safety risk, number of people affected, duration of issue.`;

export async function analyzeComplaint(complaintText, location) {
  const fullText = location
    ? `Location: ${location}\n\nComplaint: ${complaintText}`
    : complaintText;

  // Use fallback if no API key configured
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    await new Promise(r => setTimeout(r, 1200)); // Simulate API delay
    return fallbackClassify(complaintText, location);
  }

  const payload = {
    contents: [
      {
        parts: [
          { text: `${SYSTEM_PROMPT}\n\nCitizen Complaint:\n${fullText}` }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.3,
      maxOutputTokens: 700,
    }
  };

  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error('Gemini API error:', err);
      return fallbackClassify(complaintText, location);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return fallbackClassify(complaintText, location);

    const result = JSON.parse(rawText);
    return result;
  } catch (err) {
    console.error('Gemini parse error, using fallback:', err);
    return fallbackClassify(complaintText, location);
  }
}
