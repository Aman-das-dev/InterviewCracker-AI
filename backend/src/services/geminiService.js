/**
 * Gemini AI Service
 * Central service for all AI-powered features using Google Gemini API
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Use Gemini Flash Latest
const getModel = () => genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });

/**
 * Generate interview questions based on job role, experience, and skills
 */
const generateInterviewQuestions = async ({ jobRole, experienceLevel, skills, questionCount = 10, resumeContext }) => {
  const model = getModel();
  const skillsList = Array.isArray(skills) ? skills.join(', ') : skills;

  const prompt = `You are an expert technical interviewer. Generate ${questionCount} interview questions for a ${experienceLevel} level ${jobRole} position.

Skills to focus on: ${skillsList}

${resumeContext ? `Candidate's Resume Context:
"""
${resumeContext.substring(0, 5000)}
"""
IMPORTANT: You MUST incorporate specific experiences, projects, or technologies mentioned in the candidate's resume into at least 3-4 of the questions to make the interview highly personalized.
` : ''}

Generate a mix of:
- 5 Technical questions (specific to the skills, role, and resume)
- 3 Behavioral/HR questions (STAR format situations)
- 2 Problem-solving questions

Return ONLY a valid JSON array (no markdown, no backticks) in this exact format:
[
  {
    "question": "question text here",
    "questionType": "technical" | "hr" | "behavioral",
    "difficulty": "easy" | "medium" | "hard",
    "hint": "brief hint for the interviewer",
    "idealAnswer": "a well-structured, professional 2-3 sentence ideal answer to this question that the candidate can study later"
  }
]`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  // Strip markdown code blocks if present
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned);
};

/**
 * Evaluate a user's answer to an interview question
 */
const evaluateAnswer = async ({ question, answer, jobRole, experienceLevel, questionType }) => {
  const model = getModel();

  const prompt = `You are an expert technical interviewer evaluating a candidate's response.

Job Role: ${jobRole}
Experience Level: ${experienceLevel}
Question Type: ${questionType}
Question: "${question}"
Candidate's Answer: "${answer || 'No answer provided'}"

Evaluate this answer critically and fairly. Return ONLY valid JSON (no markdown, no backticks):
{
  "score": <number 0-10>,
  "technicalAccuracy": <number 0-10>,
  "communication": <number 0-10>,
  "problemSolving": <number 0-10>,
  "feedback": "<detailed constructive feedback in 2-3 sentences>",
  "strengths": ["<strength1>", "<strength2>"],
  "weaknesses": ["<weakness1>", "<weakness2>"],
  "improvementSuggestions": ["<suggestion1>", "<suggestion2>", "<suggestion3>"],
  "idealAnswer": "<brief ideal answer summary>"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned);
};

/**
 * Analyze resume text and generate ATS score + feedback
 */
const analyzeResume = async ({ resumeText, targetRole = 'Software Engineer' }) => {
  const model = getModel();

  const prompt = `You are an expert ATS (Applicant Tracking System) and career coach. Analyze this resume for a ${targetRole} position.

Resume Text:
"""
${resumeText.substring(0, 4000)}
"""

Provide a comprehensive analysis. Return ONLY valid JSON (no markdown, no backticks):
{
  "atsScore": <number 0-100>,
  "skillsFound": ["<skill1>", "<skill2>", ...],
  "missingKeywords": ["<keyword1>", "<keyword2>", ...],
  "strengths": ["<strength1>", "<strength2>", ...],
  "suggestions": ["<suggestion1>", "<suggestion2>", ...],
  "experienceSummary": "<1-2 sentence summary of candidate's experience>",
  "feedbackReport": "<comprehensive 3-4 paragraph ATS feedback report>",
  "overallAssessment": "strong" | "good" | "average" | "weak"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned);
};

/**
 * Career mentor chatbot - answer user questions
 */
const mentorChat = async ({ message, history = [], userContext = {} }) => {
  const model = getModel();

  const systemContext = `You are an expert AI career mentor named "Alex" for InterviewCracker AI platform. 
You help with: career guidance, resume advice, interview strategies, learning roadmaps, salary negotiation, and job search tips.
User context: ${JSON.stringify(userContext)}
Be encouraging, specific, and actionable. Keep responses concise (2-4 paragraphs max).`;

  const conversationHistory = history
    .slice(-6) // Last 6 messages for context
    .map(h => `${h.role === 'user' ? 'User' : 'Alex'}: ${h.content}`)
    .join('\n');

  const prompt = `${systemContext}

${conversationHistory ? `Previous conversation:\n${conversationHistory}\n` : ''}
User: ${message}
Alex:`;

  const result = await model.generateContent(prompt);
  return result.response.text().trim();
};

/**
 * Generate overall interview summary after all questions answered
 */
const generateInterviewSummary = async ({ jobRole, questions, overallScore }) => {
  const model = getModel();

  const qaSummary = questions.map((q, i) =>
    `Q${i + 1} (${q.questionType}): ${q.question}\nScore: ${q.score}/10\nFeedback: ${q.feedback}`
  ).join('\n\n');

  const prompt = `You are an expert career coach. Generate a comprehensive interview summary.

Job Role: ${jobRole}
Overall Score: ${overallScore}/10

Questions & Performance:
${qaSummary.substring(0, 3000)}

Return ONLY valid JSON (no markdown, no backticks):
{
  "overallFeedback": "<3-4 sentence comprehensive summary>",
  "strengths": ["<strength1>", "<strength2>", "<strength3>"],
  "weaknesses": ["<weakness1>", "<weakness2>"],
  "recommendations": ["<recommendation1>", "<recommendation2>", "<recommendation3>"],
  "nextSteps": ["<step1>", "<step2>"]
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned);
};

module.exports = {
  generateInterviewQuestions,
  evaluateAnswer,
  analyzeResume,
  mentorChat,
  generateInterviewSummary,
};
