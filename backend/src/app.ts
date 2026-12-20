import "dotenv/config";
import express from "express";
import cors from "cors";
import api from "./routes/api";
import { errorHandler } from "./middlewares/errorHandler";
const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);
app.use(
  cors({
    origin(origin, callback) {
      // Requests from tools such as curl do not send an Origin header.
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/$/, "");
      if (allowedOrigins.includes(normalizedOrigin))
        return callback(null, true);
      return callback(new Error(`Origin is not allowed by CORS: ${origin}`));
    },
  }),
);
app.use(express.json({ limit: "20kb" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api", api);
app.use(errorHandler);
const port = Number(process.env.PORT || 4000);
app.listen(port, () =>
  console.log(`BelajarPas API running on http://localhost:${port}`),
);
