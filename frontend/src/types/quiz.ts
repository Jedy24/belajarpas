export type Option = { id: number; option_text: string };
export type Question = {
  id: number;
  question_number: number;
  question_text: string;
  options: Option[];
};
export type StyleCode = "visual" | "auditori" | "kinestetik";
export type Style = {
  style_code: StyleCode;
  style_name: string;
  description: string;
  tips: string[];
};
export type Result = { styles: Style[]; scores: Record<StyleCode, number> };
