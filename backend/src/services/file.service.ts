import fs from "fs";
import pdf from "pdf-parse";
import mammoth from "mammoth";

export const extractText = async (filePath: string,mimetype: string) => {
  if(mimetype === "application/pdf"){
    const buffer = fs.readFileSync(filePath);
    const result = await pdf(buffer);
    return result.text;
  }

  if (mimetype ==="application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const result =await mammoth.extractRawText({path: filePath});
    return result.value;
  }

  return fs.readFileSync(filePath, "utf-8");
};