import Groq from "groq-sdk";

const groq = new Groq({apiKey: process.env.GROQ_API_KEY});

export const generatePlaybookAI = async (prompt: string) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.6,
    max_completion_tokens: 2500,
    response_format: {
      type: "json_object"
    },

    messages: [
      {
        role: "system",
        content:"You are an elite startup operator, chief of staff and systems designer."
      },
      {
        role: "user",
        content: prompt
      }
    ]
  });

  return completion.choices[0].message.content;
};