import { Router } from "express";
import { calculateResult, listQuestions } from "../services/quizService";
const router = Router();
router.get("/questions", async (_req, res, next) => {
  try {
    res.json({ questions: await listQuestions() });
  } catch (e) {
    next(e);
  }
});
router.post("/quiz/result", async (req, res, next) => {
  try {
    const answers = req.body?.answers;
    if (
      !Array.isArray(answers) ||
      answers.some((id: unknown) => !Number.isInteger(id) || Number(id) < 1)
    ) {
      return res
        .status(400)
        .json({
          message: "Jawaban harus berupa daftar ID pilihan yang valid.",
        });
    }
    const result = await calculateResult(answers as number[]);
    res.json(result);
  } catch (e) {
    const err = e as Error & { status?: number };
    if (err.status)
      return res.status(err.status).json({ message: err.message });
    next(e);
  }
});
export default router;
