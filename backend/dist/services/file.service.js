"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractText = void 0;
const fs_1 = __importDefault(require("fs"));
const pdf_parse_1 = __importDefault(require("pdf-parse"));
const mammoth_1 = __importDefault(require("mammoth"));
const extractText = async (filePath, mimetype) => {
    if (mimetype === "application/pdf") {
        const buffer = fs_1.default.readFileSync(filePath);
        const result = await (0, pdf_parse_1.default)(buffer);
        return result.text;
    }
    if (mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        const result = await mammoth_1.default.extractRawText({ path: filePath });
        return result.value;
    }
    return fs_1.default.readFileSync(filePath, "utf-8");
};
exports.extractText = extractText;
