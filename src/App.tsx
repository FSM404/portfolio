import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import {
  profile,
  projects,
  timeline,
  skillsBefore,
  skillsAfter,
  type Project,
  type Skill,
} from "./data";

// === [1] KONFIGURASI, KONSTANTA & VARIABEL DASAR (EDIT DI SINI SAJA) ===
const THEME_KEY = "fauzan-portfolio-theme";
const EGG_CLICKS = 3;
const EGG_MESSAGE = "Nama bagus, jalan masih panjang. Terus jelajah!";
const NAV_ITEMS = [
  { id: "hero", label: "Mulai" },
  { id: "about", label: "Tentang" },
  { id: "timeline", label: "Peta" },
  { id: "projects", label: "Proyek" },
  { id: "skills", label: "Skill" },
  { id: "contact", label: "Kontak" },
] as const;

const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const pad = (value: number): string => String(value).padStart(2, "0");

// === [2] MESIN FUNGSI & HELPER RINGKAS (LOGIKA SEKALI TULIS) ===
function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return [theme, setTheme] as const;
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  index,
  kicker,
  title,
  description,
}: {
  index: string;
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="section-heading">
      <div className="section-index">{index}</div>
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        {description ? <p className="section-desc">{description}</p> : null}
      </div>
    </Reveal>
  );
}

function Nav({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  return (
    <header className="site-header">
      <a className="brand" href="#hero">
        <span className="brand-mark" aria-hidden="true">
          🧭
        </span>
        <span className="brand-name">{profile.initials}</span>
        <span className="brand-sub">/ perjalanan magang</span>
      </a>

      <nav aria-label="Navigasi utama">
        <ul className="nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label={
          theme === "dark"
            ? "Aktifkan mode terang"
            : "Aktifkan mode gelap"
        }
        title={theme === "dark" ? "Mode terang" : "Mode gelap"}
      >
        <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
      </button>
    </header>
  );
}

function Hero({
  onNameClick,
  showEgg,
}: {
  onNameClick: () => void;
  showEgg: boolean;
}) {
  const photoSrc = asset(profile.photo);

  const handlePhotoError = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    const image = event.currentTarget;
    if (image.dataset.fallback) return;
    image.dataset.fallback = "true";
    image.removeAttribute("srcset");
    image.src = asset("photo-placeholder.svg");
  };

  return (
    <section id="hero" className="section hero">
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow">Portofolio · Perjalanan Magang</p>
        </Reveal>
        <Reveal delay={60}>
          <p className="role-badge">
            <span aria-hidden="true">✦</span>
            {profile.role} · {profile.company}
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="hero-title">
            <button
              type="button"
              className="name-button"
              onClick={onNameClick}
              title="Ada kejutan kecil di sini"
            >
              {profile.name}
            </button>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="tagline">“{profile.tagline}”</p>
        </Reveal>
        <Reveal delay={280}>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#timeline">
              Jelajahi peta
            </a>
            <a className="btn btn-ghost" href="#projects">
              Lihat proyek
            </a>
          </div>
        </Reveal>
        <Reveal delay={360}>
          <p className="hero-hint">{profile.location} · klik nama tiga kali</p>
        </Reveal>
      </div>

      <Reveal className="hero-visual" delay={180}>
        <div className="photo-frame">
          <img
            src={photoSrc}
            srcSet={`${asset("photo-480.webp")} 480w, ${asset("photo-960.webp")} 960w, ${asset("photo-hd.webp")} 2400w`}
            sizes="(max-width: 900px) 320px, 380px"
            alt={`Foto ${profile.name}`}
            onError={handlePhotoError}
            width="960"
            height="1200"
            fetchPriority="high"
            decoding="async"
          />
          <span className="photo-pin" aria-hidden="true">
            📍
          </span>
          <span className="photo-stamp" aria-hidden="true">
            FSM · 2026
          </span>
        </div>
        <p className="photo-caption">Titik awal → titik sekarang</p>
      </Reveal>

      {showEgg ? (
        <p className="easter-egg" role="status">
          🎉 {EGG_MESSAGE}
        </p>
      ) : null}
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading
        index="01"
        kicker="Siapa di balik peta ini"
        title="Tentang Saya"
        description="Sedikit cerita sebelum masuk ke daftar proyek."
      />
      <div className="about-grid">
        <Reveal>
          <p className="about-lead">{profile.about[0]}</p>
          <p>{profile.about[1]}</p>
        </Reveal>
        <Reveal delay={120}>
          <p>{profile.about[2]}</p>
          <div className="about-note">
            <span aria-hidden="true">✦</span>
            <span>
              Saya lebih suka perubahan yang bisa dijelaskan, bukan sekadar
              “jalan karena copied dari internet”.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function JourneyMap() {
  const [open, setOpen] = useState<number | null>(0);
  const [visited, setVisited] = useState<number[]>([]);

  const toggle = (index: number) => {
    setOpen((current) => (current === index ? null : index));
    setVisited((current) =>
      current.includes(index) ? current : [...current, index],
    );
  };

  return (
    <section id="timeline" className="section timeline">
      <SectionHeading
        index="02"
        kicker="Jurnal per minggu"
        title="Peta Perjalanan Magang"
        description="Klik setiap titik untuk membuka cerita dan pelajarannya."
      />

      <Reveal>
        <p className="journey-progress" role="status">
          Titik dikunjungi:{" "}
          <strong>
            {visited.length}/{timeline.length}
          </strong>
        </p>
      </Reveal>

      <Reveal>
        <ol className="journey-list">
          {timeline.map((stop, index) => {
            const isOpen = open === index;
            const isVisited = visited.includes(index);
            return (
              <li
                key={stop.week}
                className={`stop ${isOpen ? "is-open" : ""} ${
                  isVisited ? "is-visited" : ""
                }`}
              >
                <button
                  type="button"
                  className="stop-button"
                  aria-expanded={isOpen}
                  aria-controls={`stop-panel-${index}`}
                  onClick={() => toggle(index)}
                >
                  <span className="stop-dot" aria-hidden="true">
                    {isVisited ? "✓" : pad(index + 1)}
                  </span>
                  <span className="stop-meta">
                    <span className="stop-week">{stop.week}</span>
                    <span className="stop-title">{stop.title}</span>
                  </span>
                  <span className="stop-chevron" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`stop-panel-${index}`}
                  className="stop-panel"
                  hidden={!isOpen}
                >
                  {isOpen ? (
                    <>
                      <p>{stop.story}</p>
                      <p className="lesson">
                        <strong>Pelajaran:</strong> {stop.lesson}
                      </p>
                    </>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={(index % 2) * 80}>
      <article className="project-card">
        <div className="project-top">
          <span className="project-index">{pad(index + 1)}</span>
          <span className="project-tag">{project.tag}</span>
        </div>
        <h3>{project.title}</h3>

        <div className="project-pair">
          <div>
            <h4>Masalah</h4>
            <p>{project.problem}</p>
          </div>
          <div>
            <h4>Peran saya</h4>
            <p>{project.role}</p>
          </div>
        </div>

        <h4>Proses</h4>
        <ol className="process-list">
          {project.process.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <p className="project-result">
          <strong>Hasil:</strong> {project.result}
        </p>

        <ul className="stack-list" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects">
      <SectionHeading
        index="03"
        kicker="Empat titik penting"
        title="Proyek Selama Magang"
        description="Diceritakan secara umum: masalah, peran, proses, dan hasil."
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function SkillColumn({
  title,
  skills,
  tone,
}: {
  title: string;
  skills: Skill[];
  tone: "before" | "after";
}) {
  return (
    <Reveal className={`skill-column skill-${tone}`}>
      <h3>{title}</h3>
      <ul>
        {skills.map((skill) => (
          <li key={skill.name}>
            <div className="skill-row">
              <span>{skill.name}</span>
              <span className="skill-level" aria-hidden="true">
                {skill.level}/5
              </span>
            </div>
            <span className="skill-track" aria-hidden="true">
              <span
                className="skill-fill"
                style={{ width: `${skill.level * 20}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionHeading
        index="04"
        kicker="Dulu dan sekarang"
        title="Skill: Sebelum vs Sesudah"
        description="Perubahan paling terasa bukan pada jumlah tools, tapi pada cara berpikir."
      />
      <div className="skills-grid">
        <SkillColumn title="Saat masuk magang" skills={skillsBefore} tone="before" />
        <SkillColumn title="Sekarang" skills={skillsAfter} tone="after" />
      </div>
    </section>
  );
}

function Contact() {
  const phoneHref = `tel:${profile.contacts.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <section id="contact" className="section contact">
      <SectionHeading
        index="05"
        kicker="Lanjut ngobrol"
        title="Kontak"
        description="Kalau kamu ingin berdiskusi tentang proyek, magang, atau sekadar salam."
      />
      <div className="contact-grid">
        <Reveal>
          <a className="contact-card" href={`mailto:${profile.contacts.email}`}>
            <span className="contact-icon" aria-hidden="true">
              ✉
            </span>
            <span>
              <strong>Email</strong>
              <small>{profile.contacts.email}</small>
            </span>
          </a>
        </Reveal>
        <Reveal delay={70}>
          <a
            className="contact-card"
            href={profile.contacts.github}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-icon" aria-hidden="true">
              ⌘
            </span>
            <span>
              <strong>GitHub</strong>
              <small>github.com/FSM404</small>
            </span>
          </a>
        </Reveal>
        <Reveal delay={140}>
          <div className="contact-card is-unavailable">
            <span className="contact-icon" aria-hidden="true">
              in
            </span>
            <span>
              <strong>{profile.contacts.linkedinLabel}</strong>
              <small>profil sedang disiapkan</small>
            </span>
          </div>
        </Reveal>
        <Reveal delay={210}>
          <a className="contact-card" href={phoneHref}>
            <span className="contact-icon" aria-hidden="true">
              ☎
            </span>
            <span>
              <strong>Telepon</strong>
              <small>{profile.contacts.phone}</small>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Dibangun dengan bantuan AI · React + Vite + TypeScript · {profile.name}
      </p>
      <a href="#hero">Kembali ke peta awal ↑</a>
    </footer>
  );
}

// === [3] EKSEKUSI UTAMA / PUBLIC API (PEMANGGILAN SEBARIS) ===
export default function App() {
  const [theme, setTheme] = useTheme();
  const [eggClicks, setEggClicks] = useState(0);
  const [showEgg, setShowEgg] = useState(false);

  useEffect(() => {
    if (!showEgg) return;
    const timer = window.setTimeout(() => setShowEgg(false), 5000);
    return () => window.clearTimeout(timer);
  }, [showEgg]);

  const handleNameClick = () => {
    const next = eggClicks + 1;
    if (next >= EGG_CLICKS) {
      setShowEgg(true);
      setEggClicks(0);
      return;
    }
    setEggClicks(next);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Lewati ke konten
      </a>
      <Nav
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
      <main id="main">
        <Hero onNameClick={handleNameClick} showEgg={showEgg} />
        <About />
        <JourneyMap />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
