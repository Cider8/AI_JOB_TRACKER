const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function extractJsonObject(text) {
  const clean = text.replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(clean);
  } catch {
    const start = clean.indexOf('{');
    const end = clean.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(clean.slice(start, end + 1));
    }
    throw new Error('Could not parse AI response as JSON');
  }
}

async function analyseJobDescription(jobDescription, userSkills) {
  const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const model = genAI.getGenerativeModel({ model: modelName });

  const skillsList = Array.isArray(userSkills) && userSkills.length
    ? userSkills.join(', ')
    : 'none listed';

  const prompt = `
You are a career coach and technical recruiter.

A candidate has these skills: ${skillsList}.

Here is a job description:
"""
${jobDescription}
"""

Respond ONLY with valid JSON (no markdown, no explanation):
{
  "matchScore": <number 0-100>,
  "requiredSkills": [<list of technical skills mentioned in the JD>],
  "missingSkills": [<skills in requiredSkills that the candidate does NOT have>],
  "prepTips": [<3 specific interview prep tips for this exact role>]
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const parsed = extractJsonObject(text);

  return {
    matchScore: Math.min(100, Math.max(0, Number(parsed.matchScore) || 0)),
    requiredSkills: Array.isArray(parsed.requiredSkills) ? parsed.requiredSkills : [],
    missingSkills: Array.isArray(parsed.missingSkills) ? parsed.missingSkills : [],
    prepTips: Array.isArray(parsed.prepTips) ? parsed.prepTips.slice(0, 5) : [],
  };
}

module.exports = { analyseJobDescription };
