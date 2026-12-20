import type { ErrorRequestHandler } from "express";
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  res
    .status(500)
    .json({ message: "Terjadi kesalahan pada server. Silakan coba lagi." });
};
