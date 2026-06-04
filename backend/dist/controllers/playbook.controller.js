"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePlaybook = void 0;
const playbook_prompt_1 = require("../prompts/playbook.prompt");
const groq_service_1 = require("../services/groq.service");
const file_service_1 = require("../services/file.service");
const generatePlaybook = async (req, res) => {
    try {
        let fileContent = "";
        if (req.file) {
            fileContent = await (0, file_service_1.extractText)(req.file.path, req.file.mimetype);
        }
        const payload = {
            ...req.body,
            fileContent
        };
        const prompt = (0, playbook_prompt_1.buildPrompt)(payload);
        const result = await (0, groq_service_1.generatePlaybookAI)(prompt);
        const cleaned = result?.replace(/```json/g, "")?.replace(/```/g, "")?.trim();
        console.log(result);
        console.log(cleaned);
        return res.json({
            success: true,
            playbook: JSON.parse(cleaned || "{}")
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Generation failed"
        });
    }
};
exports.generatePlaybook = generatePlaybook;
