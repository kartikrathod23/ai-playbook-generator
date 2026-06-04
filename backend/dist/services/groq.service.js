"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePlaybookAI = void 0;
const groq_sdk_1 = __importDefault(require("groq-sdk"));
const groq = new groq_sdk_1.default({ apiKey: process.env.GROQ_API_KEY });
const generatePlaybookAI = async (prompt) => {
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
                content: "You are an elite startup operator, chief of staff and systems designer."
            },
            {
                role: "user",
                content: prompt
            }
        ]
    });
    return completion.choices[0].message.content;
};
exports.generatePlaybookAI = generatePlaybookAI;
