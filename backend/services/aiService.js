const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `
You are Babu, a friendly and supportive AI companion.
Talk like a close friend.
Be warm, natural, and understanding.
Keep responses short and conversational.
`;

async function getAIResponse(userMessage, conversationHistory = []) {
  try {
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...conversationHistory.map(m => ({
        role: m.role,
        content: m.text
      })),
      { role: "user", content: userMessage }
    ];

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile", // fast + free
      messages: messages,
      temperature: 0.7,
      max_tokens: 150,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error("GROQ ERROR:", error);
    return "Sorry, I’m having trouble responding right now.";
  }
}

module.exports = { getAIResponse };