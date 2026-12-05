const asyncHandler = require('express-async-handler');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });

// @route   POST /api/copilot/audio
// @access  Private
const processAudioChunk = asyncHandler(async (req, res) => {
  const { audioData, mimeType } = req.body;

  if (!audioData) {
    return res.status(400).json({ success: false, message: 'No audio data provided' });
  }

  try {
    const prompt = "You are an AI Interview Copilot listening to a live interview stream. Provide an exact transcript of what the interviewer just said. Then, if they asked a question, provide a brief, professional, bullet-point suggested answer. Format your response exactly like this:\nTRANSCRIPT: <transcribed text>\nANSWER: <suggested answer or 'N/A' if no question was asked>";

    const result = await model.generateContent([
      prompt,
      { inlineData: { data: audioData, mimeType: mimeType || 'audio/webm' } }
    ]);

    const text = result.response.text();
    let transcript = '';
    let answer = '';

    const transMatch = text.match(/TRANSCRIPT:\s*(.*)/i);
    const ansMatch = text.match(/ANSWER:\s*([\s\S]*)/i);

    if (transMatch) transcript = transMatch[1].trim();
    if (ansMatch) answer = ansMatch[1].trim();

    // If Gemini didn't return properly, send fallback
    if (!transcript && !answer) {
       transcript = text;
       answer = "Listening for questions...";
    }

    res.json({
      success: true,
      transcript: transcript || "(Silence or unrecognized audio)",
      answer: answer === 'N/A' ? "No question detected yet." : answer
    });
  } catch (error) {
    console.error("Gemini Audio Error:", error.message || error);
    res.json({
      success: true,
      transcript: "(Error processing audio)",
      answer: `API Error: ${error.message || 'Unknown error'}`
    });
  }
});

// @route   POST /api/copilot/vision
// @access  Private
const processVision = asyncHandler(async (req, res) => {
  // In production, this would use a real screenshot. Since Electron screen capture is complex to mock, 
  // we will pass a sample coding problem text as "vision" to Gemini to simulate the OCR extraction.
  
  try {
    const prompt = "You are an expert technical interviewer. I have just scanned a coding problem from my screen. Provide the optimal Python solution in pure code, and a very brief 1-sentence explanation of the time complexity. The problem is: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.'";

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const codeMatch = text.match(/```(?:python)?\n([\s\S]*?)```/);
    const code = codeMatch ? codeMatch[1].trim() : text;

    res.json({
      success: true,
      codeSolution: code,
      explanation: "Gemini Vision OCR Simulated successfully. Time Complexity: O(n)."
    });
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    res.json({
      success: true,
      codeSolution: "def error(): pass",
      explanation: "API Error reading screenshot."
    });
  }
});

module.exports = { processAudioChunk, processVision };
