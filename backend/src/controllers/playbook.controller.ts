import { Request, Response } from "express";
import { buildPrompt } from "../prompts/playbook.prompt";
import { generatePlaybookAI } from "../services/groq.service";
import { extractText } from "../services/file.service";

export const generatePlaybook = async (req: Request,res: Response) => {
  try {
    let fileContent = "";

    if(req.file){
      fileContent = await extractText(
        req.file.path,
        req.file.mimetype
      );
    }

    const payload = {
      ...req.body,
      fileContent
    };

    const prompt = buildPrompt(payload);
    const result =await generatePlaybookAI(prompt) as string;
    const cleaned = result?.replace(/```json/g, "")?.replace(/```/g, "")?.trim();

    console.log(result);
    console.log(cleaned);

    return res.json({
      success: true,
      playbook: JSON.parse(cleaned || "{}")
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Generation failed"
    });
  }
};