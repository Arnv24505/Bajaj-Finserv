const axios = require("axios");

const askAI = async (question) => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("AI service not configured");
  }

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "Answer in ONE WORD only." },
          { role: "user", content: question }
        ],
        max_tokens: 5
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content
      .trim()
      .split(/\s+/)[0];

  } catch (err) {
    // ✅ Handle OpenAI quota / rate-limit gracefully
    if (err.response && err.response.status === 429) {
      return "Unavailable";
    }

    throw new Error("AI service unavailable");
  }
};

module.exports = { askAI };
