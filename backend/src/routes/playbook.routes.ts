import { Router } from "express";
import multer from "multer";
import { generatePlaybook } from "../controllers/playbook.controller";

const router = Router();
const upload = multer({dest: "uploads/"});

router.post("/generate",upload.single("file"),generatePlaybook);

export default router;