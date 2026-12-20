import "dotenv/config";
import express from "express";
import cors from "cors";
import api from "./routes/api";
import { errorHandler } from "./middlewares/errorHandler";
const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "20kb" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api", api);
app.use(errorHandler);
const port = Number(process.env.PORT || 4000);
app.listen(port, () =>
  console.log(`BelajarPas API running on http://localhost:${port}`),
);
