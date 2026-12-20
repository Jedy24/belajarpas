import { pool } from "../config/database";
import type { RowDataPacket } from "mysql2";
type QuestionRow = RowDataPacket & {
  id: number;
  question_number: number;
  question_text: string;
};
type OptionRow = RowDataPacket & {
  id: number;
  question_id: number;
  option_text: string;
};
type StyleRow = RowDataPacket & {
  style_code: string;
  style_name: string;
  description: string;
  tips: string | string[];
};
export async function listQuestions() {
  const [questions] = await pool.execute<QuestionRow[]>(
    "SELECT id, question_number, question_text FROM quiz_questions ORDER BY question_number",
  );
  const [options] = await pool.execute<OptionRow[]>(
    "SELECT id, question_id, option_text FROM quiz_options ORDER BY id",
  );
  return questions.map((q) => ({
    ...q,
    options: options
      .filter((o) => o.question_id === q.id)
      .map(({ id, option_text }) => ({ id, option_text })),
  }));
}
export async function calculateResult(answers: number[]) {
  const answerPlaceholders = answers.map(() => "?").join(", ");
  const [rows] = await pool.execute<
    (RowDataPacket & { id: number; learning_style: string })[]
  >(
    `SELECT id, learning_style FROM quiz_options WHERE id IN (${answerPlaceholders})`,
    answers,
  );
  if (rows.length !== answers.length)
    throw Object.assign(new Error("Satu atau lebih pilihan tidak valid."), {
      status: 400,
    });
  const [countRows] = await pool.execute<(RowDataPacket & { total: number })[]>(
    "SELECT COUNT(*) AS total FROM quiz_questions",
  );
  if (answers.length !== countRows[0].total)
    throw Object.assign(
      new Error(`Kuis ini memerlukan ${countRows[0].total} jawaban.`),
      { status: 400 },
    );
  const score: Record<string, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };
  for (const row of rows)
    score[row.learning_style] = (score[row.learning_style] || 0) + 1;
  const highest = Math.max(...Object.values(score));
  const winners = Object.keys(score).filter((code) => score[code] === highest);
  const stylePlaceholders = winners.map(() => "?").join(", ");
  const [styles] = await pool.execute<StyleRow[]>(
    `SELECT style_code, style_name, description, tips FROM learning_styles WHERE style_code IN (${stylePlaceholders})`,
    winners,
  );
  return {
    scores: score,
    styles: styles.map((s) => ({
      ...s,
      tips: typeof s.tips === "string" ? JSON.parse(s.tips) : s.tips,
    })),
  };
}
