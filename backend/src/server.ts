import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import playbookRoutes from "./routes/playbook.routes";

dotenv.config();

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST"],
  })
);
app.use(express.json());
app.use("/api/playbook", playbookRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});