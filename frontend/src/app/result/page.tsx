"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { getResult } from "@/services/api";
import type { Result } from "@/types/quiz";
const labels = {
  visual: "Visual",
  auditori: "Auditori",
  kinestetik: "Kinestetik",
};
export default function ResultPage() {
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [result, setResult] = useState<Result | null>(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(false);
  const answers =
    typeof window !== "undefined"
      ? JSON.parse(sessionStorage.getItem("belajarpas_answers") || "[]")
      : [];
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError("Nama lengkap wajib diisi.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setError("Masukkan alamat email yang valid.");
    setLoading(true);
    try {
      setResult(await getResult(answers));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kendala.");
    } finally {
      setLoading(false);
    }
  };
  if (!answers.length)
    return (
      <main className="page">
        <div className="quizwrap">
          <section className="quizcard center">
            <h2>Mulai dari kuis dulu, yuk!</h2>
            <p>Jawab 8 pertanyaan singkat untuk melihat hasilmu.</p>
            <Link className="btn" href="/quiz">
              Mulai kuis <ArrowRight size={16} />
            </Link>
          </section>
        </div>
      </main>
    );
  if (!result)
    return (
      <main className="page">
        <header className="container nav">
          <Link className="logo" href="/">
            belajar<i>pas.</i>
          </Link>
          <Link href="/quiz" style={{ fontSize: 13, color: "#758092" }}>
            <ArrowLeft size={14} style={{ display: "inline" }} /> Kembali ke
            kuis
          </Link>
        </header>
        <div className="quizwrap">
          <section className="quizcard">
            <div className="eyebrow">Satu langkah lagi</div>
            <h1>Biar hasilnya terasa lebih personal ✨</h1>
            <p>
              Isi nama dan emailmu sebelum melihat hasil. Data ini hanya
              digunakan di halaman ini.
            </p>
            <form onSubmit={submit}>
              <label>
                Nama lengkap
                <input
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Jevon Pratama"
                  autoComplete="name"
                />
              </label>
              <label>
                Alamat email
                <input
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kamu@email.com"
                  type="email"
                  autoComplete="email"
                />
              </label>
              {error && <p className="error">{error}</p>}
              <button className="btn" disabled={loading}>
                {loading ? (
                  <>
                    <LoaderCircle className="animate-spin" size={16} />{" "}
                    Menghitung hasil…
                  </>
                ) : (
                  <>
                    Lihat hasilku <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </section>
        </div>
      </main>
    );
  const max = Math.max(...Object.values(result.scores));
  const main = result.styles[0];
  return (
    <main className="page">
      <header className="container nav resultnav">
        <Link className="logo" href="/">
          belajar<i>pas.</i>
        </Link>
        <span className="resultnav-note">Hasil kuis gaya belajar</span>
      </header>
      <section className="resulthead">
        <div className="resulthero">
          <div className="eyebrow">
            <Sparkles size={14} /> HASIL KUISMU
          </div>
          <h1>Selamat, {name.trim()}!</h1>
          <p>Ini kecenderungan cara belajar yang paling sering kamu pilih.</p>
          <div className="resultbadges">
            {result.styles.map((s) => (
              <span key={s.style_code}>{s.style_name}</span>
            ))}
          </div>
          <div className="resultmeta">
            Berdasarkan 8 jawabanmu · Bisa punya lebih dari satu kecenderungan
          </div>
        </div>
      </section>
      <div className="resultbody">
        <section className="resultbox">
          <div className="eyebrow">Tentang gaya belajarmu</div>
          <h2>
            {result.styles.length > 1
              ? "Kamu menggabungkan beberapa cara belajar"
              : "Kamu cenderung belajar secara " +
                main.style_name.toLowerCase()}
          </h2>
          <div className="description-list">
            {result.styles.map((s) => (
              <p key={s.style_code}>
                <b>{s.style_name}:</b> {s.description}
              </p>
            ))}
          </div>
        </section>
        <section className="resultbox">
          <div className="eyebrow">Gambaran skor</div>
          <p className="boxhint">
            Skor menunjukkan seberapa sering tiap pendekatan kamu pilih.
          </p>
          {(
            Object.entries(result.scores) as [keyof typeof labels, number][]
          ).map(([code, score]) => (
            <div className="score" key={code}>
              <span>{labels[code]}</span>
              <div className="scorebar">
                <span
                  style={{
                    width: `${(score / 8) * 100}%`,
                    background:
                      code === "visual"
                        ? "#8068df"
                        : code === "auditori"
                          ? "#43ae7b"
                          : "#e9aa43",
                  }}
                />
              </div>
              <b>{score}</b>
            </div>
          ))}
        </section>
        <section className="resultbox">
          <div className="eyebrow">Tips yang bisa kamu coba</div>
          <div className="tipgroups">
            {result.styles.map((s) => (
              <div className="tipgroup" key={s.style_code}>
                <h3>
                  <span className={`style-dot ${s.style_code}`} />
                  {s.style_name}
                </h3>
                <ul className="tips">
                  {s.tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <p className="resultnote">
          Hasil ini adalah gambaran umum untuk membantu eksplorasi cara belajar.
          Coba beberapa tips dan lihat mana yang paling nyaman buatmu.
        </p>
        <div className="resultactions center">
          <Link
            className="btn"
            href="/quiz"
            onClick={() => sessionStorage.removeItem("belajarpas_answers")}
          >
            <RotateCcw size={16} /> Ulangi kuis
          </Link>
          <p>
            <Link href="/" style={{ fontSize: 13, color: "#758092" }}>
              Kembali ke beranda
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
