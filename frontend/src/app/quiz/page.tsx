"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { getQuestions } from "@/services/api";
import type { Question } from "@/types/quiz";
export default function QuizPage() {
  const [qs, setQs] = useState<Question[]>([]),
    [answers, setAnswers] = useState<number[]>([]),
    [index, setIndex] = useState(0),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  useEffect(() => {
    getQuestions()
      .then((d) => {
        setQs(d.questions);
        setAnswers(Array(d.questions.length).fill(0));
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  const choose = (id: number) =>
    setAnswers((a) => a.map((v, i) => (i === index ? id : v)));
  const next = () => {
    if (index === qs.length - 1) {
      sessionStorage.setItem("belajarpas_answers", JSON.stringify(answers));
      location.href = "/result";
    } else setIndex((i) => i + 1);
  };
  return (
    <main className="page">
      <header className="container nav">
        <Link className="logo" href="/">
          belajar<i>pas.</i>
        </Link>
        <span style={{ fontSize: 13, color: "#758092" }}>
          Kuis gaya belajar
        </span>
      </header>
      <div className="quizwrap">
        {loading ? (
          <div className="quizcard center">
            <LoaderCircle className="animate-spin" style={{ margin: "auto" }} />
            <p>Sebentar, kami siapkan pertanyaannya…</p>
          </div>
        ) : error ? (
          <div className="quizcard center">
            <h2>Belum bisa memuat kuis</h2>
            <p>{error}</p>
            <button className="btn" onClick={() => location.reload()}>
              Coba lagi
            </button>
          </div>
        ) : (
          <>
            <div className="progressline">
              <span>
                Pertanyaan {index + 1} dari {qs.length}
              </span>
              <span>{Math.round(((index + 1) / qs.length) * 100)}%</span>
            </div>
            <div className="track">
              <span style={{ width: `${((index + 1) / qs.length) * 100}%` }} />
            </div>
            <section className="quizcard">
              <div className="eyebrow">Pilih yang paling cocok</div>
              <h1>{qs[index]?.question_text}</h1>
              <p>
                Nggak ada jawaban benar atau salah. Ikuti yang paling terasa
                seperti dirimu.
              </p>
              {qs[index]?.options.map((o, i) => (
                <button
                  key={o.id}
                  className={`option ${answers[index] === o.id ? "selected" : ""}`}
                  onClick={() => choose(o.id)}
                >
                  <span
                    style={{
                      display: "inline-block",
                      width: 28,
                      color: "#8068df",
                      fontWeight: 700,
                    }}
                  >
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {o.option_text}
                </button>
              ))}
              <div className="quizcontrols">
                <button
                  className="btn light"
                  disabled={index === 0}
                  onClick={() => setIndex((i) => i - 1)}
                >
                  <ArrowLeft size={16} /> Kembali
                </button>
                <button
                  className="btn"
                  disabled={!answers[index]}
                  onClick={next}
                >
                  {index === qs.length - 1 ? "Lanjut isi data" : "Selanjutnya"}{" "}
                  <ArrowRight size={16} />
                </button>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
