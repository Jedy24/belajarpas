import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Clock3,
  Compass,
  Lightbulb,
  MessageCircle,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
export default function Home() {
  return (
    <main>
      <header className="container nav">
        <Link className="logo" href="/">
          belajar<i>pas.</i>
        </Link>
        <nav className="navlinks">
          <a href="#tentang">Tentang</a>
          <a href="#cara-kerja">Cara kerja</a>
          <a href="#manfaat">Manfaat</a>
        </nav>
        <Link className="btn" href="/quiz">
          Mulai kuis <ArrowRight size={16} />
        </Link>
      </header>
      <section className="container hero">
        <div className="hero-grid">
          <div>
            <span className="pill">
              <Sparkles size={14} /> Belajar jadi lebih kenal dirimu
            </span>
            <h1>
              Kenali cara belajar <span>terbaikmu.</span>
            </h1>
            <p>
              Setiap orang punya cara berbeda untuk memahami sesuatu. Temukan
              pendekatan yang paling cocok buatmu lewat kuis singkat ini.
            </p>
            <div className="actions">
              <Link className="btn" href="/quiz">
                Mulai kuis sekarang <ArrowRight size={16} />
              </Link>
            </div>
            <div className="trust">
              ✦ &nbsp;8 pertanyaan singkat &nbsp;·&nbsp; Gratis &nbsp;·&nbsp;
              Hasil langsung
            </div>
          </div>
          <div className="illustration" aria-label="Ilustrasi catatan belajar">
            <div className="sun" />
            <div className="float-card fc1">✦ &nbsp;Belajar sesuai gayamu</div>
            <div className="book">
              <div className="book-title">CATATAN BELAJAR ✨</div>
              <div className="note">01 &nbsp; Kenali topik utamanya</div>
              <div className="note">02 &nbsp; Hubungkan ide-idenya</div>
              <div className="note">03 &nbsp; Coba praktik langsung</div>
              <div className="note">✓ &nbsp; Kamu pasti bisa!</div>
            </div>
            <div className="float-card fc2">
              📚 &nbsp;Pelan-pelan, pasti paham
            </div>
          </div>
        </div>
      </section>
      <section className="section white" id="tentang">
        <div className="container center">
          <div className="eyebrow">Pernah merasa begini?</div>
          <h2>Belajar lama, tapi kok belum nyantol?</h2>
          <p className="sub">
            Bisa jadi kamu belum menemukan cara belajar yang paling nyaman buat
            dirimu.
          </p>
          <div className="cards">
            <article className="card">
              <div className="iconbox">
                <Brain size={22} />
              </div>
              <h3>Materi susah dipahami</h3>
              <p>
                Sudah baca berkali-kali, tapi masih bingung harus mulai memahami
                dari mana.
              </p>
            </article>
            <article className="card">
              <div className="iconbox">
                <Clock3 size={22} />
              </div>
              <h3>Belajar lama, cepat lupa</h3>
              <p>
                Waktu belajar terasa panjang, tapi materinya sulit menempel di
                ingatan.
              </p>
            </article>
            <article className="card">
              <div className="iconbox">
                <Compass size={22} />
              </div>
              <h3>Belum tahu cara yang pas</h3>
              <p>
                Masih mencoba berbagai metode tanpa tahu mana yang paling cocok
                untukmu.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section" id="manfaat">
        <div className="container center">
          <div className="eyebrow">Mulai dari mengenal diri</div>
          <h2>Satu langkah kecil, beda rasanya</h2>
          <p className="sub">
            Kenali kecenderunganmu, lalu temukan cara belajar yang lebih sesuai
            dengan keseharianmu.
          </p>
          <div className="cards">
            <article className="card">
              <div className="iconbox">
                <Target size={22} />
              </div>
              <h3>Kenali kecenderunganmu</h3>
              <p>
                Ketahui apakah kamu lebih nyaman belajar lewat visual,
                mendengar, atau mencoba langsung.
              </p>
            </article>
            <article className="card">
              <div className="iconbox">
                <Lightbulb size={22} />
              </div>
              <h3>Dapatkan ide yang bisa dicoba</h3>
              <p>
                Temukan tips sederhana yang bisa langsung kamu gunakan di sesi
                belajar berikutnya.
              </p>
            </article>
            <article className="card">
              <div className="iconbox">
                <Zap size={22} />
              </div>
              <h3>Belajar terasa lebih pas</h3>
              <p>
                Mulai susun pendekatan belajar yang lebih cocok untuk caramu
                memahami materi.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section white" id="cara-kerja">
        <div className="container center">
          <div className="eyebrow">Mudah banget</div>
          <h2>Tiga langkah untuk mulai</h2>
          <div className="steps">
            <article>
              <div className="stepnum">LANGKAH 01</div>
              <h3>Jawab 8 pertanyaan</h3>
              <p>
                Pilih jawaban yang paling menggambarkan kebiasaanmu. Nggak ada
                jawaban salah.
              </p>
            </article>
            <article>
              <div className="stepnum">LANGKAH 02</div>
              <h3>Isi nama dan email</h3>
              <p>
                Kenalkan dirimu sebentar supaya kami bisa menyapa dengan lebih
                hangat.
              </p>
            </article>
            <article>
              <div className="stepnum">LANGKAH 03</div>
              <h3>Lihat hasilmu</h3>
              <p>
                Dapatkan gambaran gaya belajar dan tips singkat yang bisa kamu
                coba.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Yuk, temukan gaya belajarmu!</h2>
              <p>Cuma beberapa menit untuk mengenal dirimu lebih baik.</p>
            </div>
            <Link className="btn" href="/quiz">
              Temukan gaya belajarmu <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container footerline">
          <div>
            <div className="logo">
              belajar<i>pas.</i>
            </div>
            <p>Teman kecil untuk perjalanan belajarmu.</p>
          </div>
          <div>
            © 2026 BelajarPas. Dibuat untuk menemani proses belajarmu.{" "}
            <Check size={12} style={{ display: "inline" }} />
          </div>
        </div>
      </footer>
    </main>
  );
}
