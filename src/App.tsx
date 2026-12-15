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

type StrokeIcon =
  | "compass"
  | "mail"
  | "copy"
  | "phone"
  | "sun"
  | "moon"
  | "arrow-up"
  | "arrow-up-right"
  | "lightbulb"
  | "check"
  | "chevron-down"
  | "search"
  | "x";

type IconName = StrokeIcon | "github" | "linkedin";

const ICON_PATHS: Record<StrokeIcon, ReactNode> = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 5L2 7" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  "arrow-up": (
    <>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const classes = `icon ${className}`.trim();

  if (name === "github") {
    return (
      <svg
        className={classes}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg
        className={classes}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
      </svg>
    );
  }

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

function BeoneLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`beone-logo-set ${className}`.trim()}>
      <img
        className="beone-logo beone-logo--onlight"
        src={asset("beone-logo-dark.png")}
        alt="BeOne Optima Solusi"
        width="483"
        height="169"
        loading="lazy"
        decoding="async"
      />
      <img
        className="beone-logo beone-logo--ondark"
        src={asset("beone-logo-white.png")}
        alt="BeOne Optima Solusi"
        width="483"
        height="169"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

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
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b1013" : "#ba0001");
  }, [theme]);

  return [theme, setTheme] as const;
}

function useNavScrollState() {
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0].id);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 8);
      setShowTop(y > 640);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);

      const offset =
        y +
        (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0) +
        80;
      let current: string = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= offset) current = item.id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { activeId, scrolled, progress, showTop };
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
  const { activeId, scrolled, progress } = useNavScrollState();

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <span
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
      <a className="brand" href="#hero">
        <span className="brand-mark" aria-hidden="true">
          <Icon name="compass" size={20} />
        </span>
        <span className="brand-name">{profile.initials}</span>
        <span className="brand-sub">/ perjalanan magang</span>
      </a>

      <nav aria-label="Navigasi utama">
        <ul className="nav-list">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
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
        <Icon name={theme === "dark" ? "sun" : "moon"} size={20} />
      </button>
    </header>
  );
}

function Hero() {
  const photoSrc = asset(profile.photo);

  const handlePhotoError = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    const image = event.currentTarget;
    if (image.dataset.fallback) return;
    image.dataset.fallback = "true";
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
            <span className="role-logo" aria-hidden="true">
              <img
                src={asset("beone-mark.png")}
                alt=""
                width="128"
                height="128"
                decoding="async"
              />
            </span>
            {profile.role}
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="hero-title">{profile.name}</h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="tagline">“{profile.tagline}”</p>
        </Reveal>
        <Reveal delay={280}>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Lihat proyek
            </a>
            <a className="btn btn-ghost" href="#timeline">
              Jelajahi peta
            </a>
            <a className="btn btn-ghost" href="#contact">
              Kontak
            </a>
          </div>
        </Reveal>
        <Reveal delay={360}>
          <p className="hero-meta">{profile.location} · PKL Jun–Des 2026</p>
        </Reveal>
        <Reveal delay={420}>
          <div className="company-strip">
            <span className="company-strip-label">Magang di</span>
            <a
              className="company-link"
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${profile.company} — buka situs perusahaan`}
            >
              <BeoneLogo />
              <Icon
                name="arrow-up-right"
                size={14}
                className="company-link-arrow"
              />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal className="hero-visual" delay={180}>
        <div className="photo-frame">
          <img
            src={photoSrc}
            alt={`Foto ${profile.name}`}
            onError={handlePhotoError}
            width="576"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <dl className="hero-stats" aria-label="Ringkasan magang">
          <div>
            <dt>Durasi</dt>
            <dd>6 bulan</dd>
          </div>
          <div>
            <dt>Catatan</dt>
            <dd>{timeline.length} titik</dd>
          </div>
          <div>
            <dt>Proyek</dt>
            <dd>{projects.length} utama</dd>
          </div>
        </dl>
      </Reveal>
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
            <span aria-hidden="true">
              <Icon name="lightbulb" size={18} />
            </span>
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
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredStops = timeline
    .map((stop, index) => ({ stop, index }))
    .filter(({ stop }) => {
      if (!normalizedQuery) return true;
      return (
        stop.month.toLowerCase().includes(normalizedQuery) ||
        stop.title.toLowerCase().includes(normalizedQuery) ||
        stop.story.toLowerCase().includes(normalizedQuery) ||
        stop.lesson.toLowerCase().includes(normalizedQuery)
      );
    });

  const allFilteredOpen =
    filteredStops.length > 0 &&
    filteredStops.every(({ index }) => openIndices.includes(index));

  const toggle = (index: number) => {
    setOpenIndices((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  const toggleAll = () => {
    if (allFilteredOpen) {
      const visibleSet = new Set(filteredStops.map(({ index }) => index));
      setOpenIndices((current) =>
        current.filter((item) => !visibleSet.has(item)),
      );
      return;
    }
    setOpenIndices((current) => {
      const next = new Set(current);
      for (const { index } of filteredStops) next.add(index);
      return Array.from(next);
    });
  };

  return (
    <section id="timeline" className="section timeline">
      <SectionHeading
        index="02"
        kicker="Jurnal per bulan"
        title="Peta Perjalanan Magang"
        description="Klik setiap titik untuk membuka cerita dan pelajarannya, atau cari topik tertentu."
      />

      <Reveal>
        <div className="journey-toolbar">
          <label className="journey-search">
            <Icon name="search" size={16} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari bulan, topik, atau tool (mis. Playwright, Docker)..."
              aria-label="Cari catatan perjalanan magang"
            />
            {query ? (
              <button
                type="button"
                className="journey-clear"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
              >
                <Icon name="x" size={15} />
              </button>
            ) : null}
          </label>
          <div className="journey-actions">
            <span className="journey-count" role="status">
              {filteredStops.length}/{timeline.length} catatan
            </span>
            <button
              type="button"
              className="journey-toggle-all"
              onClick={toggleAll}
              disabled={filteredStops.length === 0}
            >
              {allFilteredOpen ? "Tutup semua" : "Buka semua"}
            </button>
          </div>
        </div>
      </Reveal>

      <Reveal>
        {filteredStops.length === 0 ? (
          <p className="journey-empty">
            Tidak ada catatan yang cocok dengan “{query}”.
          </p>
        ) : (
          <ol className="journey-list">
            {filteredStops.map(({ stop, index }) => {
              const isOpen = openIndices.includes(index);
              return (
                <li
                  key={stop.month}
                  className={`stop ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="stop-button"
                    aria-expanded={isOpen}
                    aria-controls={`stop-panel-${index}`}
                    onClick={() => toggle(index)}
                  >
                    <span className="stop-dot" aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <span className="stop-meta">
                      <span className="stop-month">{stop.month}</span>
                      <span className="stop-title">{stop.title}</span>
                    </span>
                    <span className="stop-chevron" aria-hidden="true">
                      <Icon name="chevron-down" size={20} />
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
        )}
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
        kicker="Lima titik penting"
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
  const [copied, setCopied] = useState(false);
  const phoneHref = `tel:${profile.contacts.phone.replace(/[^0-9+]/g, "")}`;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contacts.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.contacts.email}`;
    }
  };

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
              <Icon name="mail" size={20} />
            </span>
            <span>
              <strong>Email</strong>
              <small>{profile.contacts.email}</small>
            </span>
          </a>
        </Reveal>
        <Reveal delay={70}>
          <button
            type="button"
            className="contact-card contact-card-button"
            onClick={handleCopyEmail}
          >
            <span className="contact-icon" aria-hidden="true">
              <Icon name={copied ? "check" : "copy"} size={20} />
            </span>
            <span>
              <strong>{copied ? "Email tersalin" : "Salin email"}</strong>
              <small>
                {copied ? "Siap ditempel di aplikasi Anda" : "Salin ke clipboard sekali klik"}
              </small>
            </span>
          </button>
        </Reveal>
        <Reveal delay={140}>
          <a
            className="contact-card"
            href={profile.contacts.github}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-icon" aria-hidden="true">
              <Icon name="github" size={20} />
            </span>
            <span>
              <strong>GitHub</strong>
              <small>github.com/FSM404</small>
            </span>
          </a>
        </Reveal>
        {profile.contacts.linkedin ? (
          <Reveal delay={210}>
            <a
              className="contact-card"
              href={profile.contacts.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon" aria-hidden="true">
                <Icon name="linkedin" size={20} />
              </span>
              <span>
                <strong>LinkedIn</strong>
                <small>{profile.contacts.linkedinLabel}</small>
              </span>
            </a>
          </Reveal>
        ) : null}
        <Reveal delay={profile.contacts.linkedin ? 280 : 210}>
          <a className="contact-card" href={phoneHref}>
            <span className="contact-icon" aria-hidden="true">
              <Icon name="phone" size={20} />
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
      <div className="footer-build">
        <p>
          Dibangun dengan bantuan AI · React + Vite + TypeScript ·{" "}
          {profile.name}
        </p>
        <p className="footer-company">
          <span>Magang di</span>
          <BeoneLogo />
        </p>
      </div>
      <a href="#hero">
        Kembali ke peta awal
        <Icon name="arrow-up" size={15} />
      </a>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setVisible(window.scrollY > 640);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={handleClick}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
    >
      <Icon name="arrow-up" size={20} />
    </button>
  );
}

// === [3] EKSEKUSI UTAMA / PUBLIC API (PEMANGGILAN SEBARIS) ===
export default function App() {
  const [theme, setTheme] = useTheme();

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
        <Hero />
        <About />
        <JourneyMap />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
