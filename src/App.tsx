import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  profile,
  projects,
  timeline,
  skillsAfter,
  skillsBefore,
  type Project,
  type Skill,
} from "./data";

// === [1] KONFIGURASI, KONSTANTA & VARIABEL DASAR (EDIT DI SINI SAJA) ===
type ElementId = "fire" | "earth" | "wind" | "water" | "plants";

type ElementDef = {
  id: ElementId;
  name: string;
  sanskrit: string;
  icon: StrokeIcon;
  note: string;
};

const ELEMENTS: ElementDef[] = [
  {
    id: "fire",
    name: "Fire",
    sanskrit: "Api",
    icon: "flame",
    note: "Perhatian, energi, dan nilai yang jelas di depan.",
  },
  {
    id: "earth",
    name: "Earth",
    sanskrit: "Tanah",
    icon: "mountain",
    note: "Fondasi berpikir: empati, konteks, dan alasan.",
  },
  {
    id: "wind",
    name: "Wind",
    sanskrit: "Angin",
    icon: "wind",
    note: "Gerak kerja: mencoba, memangkas, lalu mengulang.",
  },
  {
    id: "water",
    name: "Water",
    sanskrit: "Air",
    icon: "droplet",
    note: "Cerita yang mengalir dari masalah ke dampak.",
  },
  {
    id: "plants",
    name: "Plants",
    sanskrit: "Tanaman",
    icon: "sprout",
    note: "Pertumbuhan karier dan akar kolaborasi.",
  },
];

const ELEMENT_BY_ID = Object.fromEntries(
  ELEMENTS.map((element) => [element.id, element]),
) as Record<ElementId, ElementDef>;

const SECTIONS = [
  { id: "hero", label: "Intro", element: "fire" as ElementId },
  { id: "about", label: "Philosophy", element: "earth" as ElementId },
  { id: "process", label: "Process", element: "wind" as ElementId },
  { id: "projects", label: "Case Studies", element: "water" as ElementId },
  { id: "contact", label: "Career & Contact", element: "plants" as ElementId },
];

const PROCESS_STEPS = [
  {
    title: "Discover",
    body: "Mengumpulkan konteks: siapa yang terdampak, apa yang sudah dicoba, dan di mana alurnya patah.",
  },
  {
    title: "Define",
    body: "Merumuskan satu masalah yang cukup tajam untuk dikerjakan, lengkap dengan batasannya.",
  },
  {
    title: "Ideate",
    body: "Membuat beberapa arah solusi, lalu memilih yang paling sederhana dan paling mungkin diuji.",
  },
  {
    title: "Deliver",
    body: "Membangun, menguji di alur nyata, membaca data, lalu memperbaiki tanpa drama.",
  },
];

const PAPER_KEY = "fauzan-portfolio-paper";
const SECRET_KEY = "fauzan-portfolio-secret";

const GREETINGS = [
  "Hi! 👋",
  "Hi there!",
  "Welcome!",
  "Need a designer?",
  "Check out my work!",
];

const PRINCIPLES = [
  {
    title: "Empati sebelum estetika",
    body: "Tampilan yang bagus dimulai dari pemahaman yang benar tentang orang yang memakainya.",
  },
  {
    title: "Data menguatkan cerita",
    body: "Hasil uji, catatan bug, dan respons pengguna dipakai untuk memutuskan, bukan untuk hiasan.",
  },
  {
    title: "Sederhana itu hasil kerja keras",
    body: "Antarmuka yang tenang biasanya lahir dari banyak percobaan yang dipangkas dengan sengaja.",
  },
];

const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

function BeoneLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`beone-logo-set ${className}`.trim()}>
      <img
        className="beone-logo beone-logo--day"
        src={asset("beone-logo-dark.png")}
        alt="BeOne Optima Solusi"
        width="483"
        height="169"
        loading="lazy"
        decoding="async"
      />
      <img
        className="beone-logo beone-logo--night"
        src={asset("beone-logo-white.png")}
        alt=""
        aria-hidden="true"
        width="483"
        height="169"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

type StrokeIcon =
  | "flame"
  | "mountain"
  | "wind"
  | "droplet"
  | "sprout"
  | "mail"
  | "copy"
  | "check"
  | "arrow-up-right"
  | "arrow-down"
  | "chevron-down"
  | "x";

type IconName = StrokeIcon | "github" | "linkedin";

const ICON_PATHS: Record<StrokeIcon, ReactNode> = {
  flame: (
    <>
      <path d="M12 2s4.5 4.8 4.5 8.4a4.5 4.5 0 0 1-9 0c0-1.7.8-3 1.7-4.1.8 1 1.3 1.7 1.8 2.7C11.8 7 12 4.4 12 2Z" />
      <path d="M12 22a6 6 0 0 0 6-6c0-2.2-1-4-2.5-5.6" />
    </>
  ),
  mountain: (
    <>
      <path d="m3 20 6.5-11 4 6 2-3L21 20H3Z" />
      <path d="M8 13.5 9.5 11l1.5 2.5" />
    </>
  ),
  wind: (
    <>
      <path d="M3 8h11a3 3 0 1 0-3-3" />
      <path d="M3 12h15a3 3 0 1 1-3 3" />
      <path d="M3 16h7" />
    </>
  ),
  droplet: (
    <path d="M12 2.5S5.5 9.5 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.5 12 2.5Z" />
  ),
  sprout: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14c0-4 3-7 8-7 0 5-3 7-8 7Z" />
      <path d="M12 17c0-3-2-5-6-5 0 4 2 5 6 5Z" />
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
  check: <path d="M20 6 9 17l-5-5" />,
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 5v14" />
      <path d="m5 12 7 7 7-7" />
    </>
  ),
  "chevron-down": <path d="m6 9 6 6 6-6" />,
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
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

// === [2] MESIN FUNGSI & HELPER RINGKAS (LOGIKA SEKALI TULIS) ===
function useReveal() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);

  useEffect(() => {
    const nodes = SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter((node): node is HTMLElement => !!node);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.2, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

function SkillDots({ skill }: { skill: Skill }) {
  return (
    <span className="skill-dots" aria-label={`${skill.level} dari 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= skill.level ? "is-on" : ""} />
      ))}
    </span>
  );
}

function useBlink() {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let next: number;
    let close: number;
    const schedule = () => {
      next = window.setTimeout(
        () => {
          setBlink(true);
          close = window.setTimeout(() => {
            setBlink(false);
            schedule();
          }, 140);
        },
        3000 + Math.random() * 2000,
      );
    };
    schedule();
    return () => {
      window.clearTimeout(next);
      window.clearTimeout(close);
    };
  }, []);

  return blink;
}

function SlimeArt({
  element,
  size = 52,
  look = "idle",
  blink = false,
  sleepy = false,
  direction = "center",
  secret = false,
}: {
  element: ElementId;
  size?: number;
  look?: "up" | "down" | "idle";
  blink?: boolean;
  sleepy?: boolean;
  direction?: "left" | "right" | "center";
  secret?: boolean;
}) {
  return (
    <svg
      className="slime-art"
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="slime-body"
        d="M26 5C12.7 5 4 16.4 4 30.5 4 42.5 12.8 49 26 49s22-6.5 22-18.5C48 16.4 39.3 5 26 5Z"
      />
      <ellipse
        className="slime-shine"
        cx="17"
        cy="15"
        rx="5.5"
        ry="3.4"
        transform="rotate(-25 17 15)"
      />
      <g
        key={element}
        className={`slime-crown slime-crown--${element} ${secret ? "is-hidden" : ""}`}
      >
        {element === "fire" && (
          <path d="M26 5c-2-3 0-5 3-5 0 3 3 4 3 7 0 2-1.5 3.5-3.5 3.5S25 9 25 7.5c0-1 .5-1.7 1-2.5.4 1 1 1.6 2 1.6Z" />
        )}
        {element === "earth" && (
          <>
            <path d="m18 8-3-6 6 3.5Z" />
            <path d="m34 8 3-6-6 3.5Z" />
          </>
        )}
        {element === "wind" && (
          <>
            <path d="M5 22c-4-2-4-6 0-8 3 2 4 5 3 9Z" />
            <path d="M47 22c4-2 4-6 0-8-3 2-4 5-3 9Z" />
          </>
        )}
        {element === "water" && (
          <>
            <path d="M26 1c-2 3-4 5-4 7a4 4 0 0 0 8 0c0-2-2-4-4-7Z" />
            <circle className="slime-bubble" cx="17" cy="34" r="2.2" />
            <circle className="slime-bubble" cx="35" cy="29" r="1.4" />
          </>
        )}
        {element === "plants" && (
          <>
            <path d="M26 7V2" />
            <path d="M26 4C26 1 29 0 33 0c0 4-3 6-7 6Z" />
            <path d="M26 5C26 2 23 1 19 1c0 4 3 6 7 6Z" />
          </>
        )}
      </g>
      {secret && (
        <g className="slime-crown slime-crown--secret">
          <path
            d="M17 9 19 1l7 4 7-4 2 8Z"
            fill="#f59e0b"
            stroke="#1c1917"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="5.5" r="1" fill="#1c1917" />
          <circle cx="26" cy="6.5" r="1" fill="#1c1917" />
          <circle cx="30" cy="5.5" r="1" fill="#1c1917" />
        </g>
      )}
      {sleepy ? (
        <g className="slime-eyes slime-eyes--sleepy">
          <path d="M16 29h6M30 29h6" />
        </g>
      ) : (
        <g className={`slime-gaze is-${direction}`}>
          <g
            className={`slime-eyes is-${look} ${blink ? "is-blinking" : ""}`}
          >
            <rect x="17" y="26" width="4" height="6" rx="2" />
            <rect x="31" y="26" width="4" height="6" rx="2" />
          </g>
        </g>
      )}
      <path className="slime-mouth" d="M24 36c1.5 1.1 2.5 1.1 4 0" />
    </svg>
  );
}

function SectionHead({
  index,
  element,
  kicker,
  title,
  lead,
}: {
  index: string;
  element: ElementId;
  kicker: string;
  title: string;
  lead: string;
}) {
  const def = ELEMENT_BY_ID[element];
  return (
    <header className="section-head reveal">
      <div className="section-index">
        <span>{index}</span>
        <span className="section-element">
          <Icon name={def.icon} size={15} />
          {def.name} · {def.sanskrit}
        </span>
      </div>
      <p className="eyebrow">{kicker}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-lead">{lead}</p>
    </header>
  );
}

function WireframeCompare() {
  const [split, setSplit] = useState(52);
  return (
    <div className="wireframe-compare">
      <div className="wireframe wireframe--before" aria-hidden="true">
        <span className="wf-bar" />
        <span className="wf-block wf-block--wide" />
        <span className="wf-row">
          <span className="wf-block" />
          <span className="wf-block" />
        </span>
        <span className="wf-line" />
        <span className="wf-line wf-line--short" />
      </div>
      <div
        className="wireframe wireframe--after"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
        aria-hidden="true"
      >
        <span className="wf-bar wf-bar--accent" />
        <span className="wf-hero">
          <span className="wf-line" />
          <span className="wf-line wf-line--short" />
          <span className="wf-pill" />
        </span>
        <span className="wf-row">
          <span className="wf-card" />
          <span className="wf-card" />
          <span className="wf-card" />
        </span>
      </div>
      <input
        className="wireframe-range"
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label="Bandingkan wireframe sebelum dan sesudah"
      />
      <div className="wireframe-legend" aria-hidden="true">
        <span>Before</span>
        <span>After</span>
      </div>
    </div>
  );
}

function CaseStudyModal({
  project,
  onClose,
  onZoom,
}: {
  project: Project;
  onClose: () => void;
  onZoom: (src: string, alt: string) => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
      >
        <div className="case-modal-head">
          <div>
            <p className="eyebrow">
              {project.tag} · Case study
            </p>
            <h2 id="case-modal-title">{project.title}</h2>
          </div>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Tutup case study"
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        {project.note && <p className="case-note">{project.note}</p>}

        <div className="case-modal-grid">
          <div className="case-modal-copy">
            <h3>Problem</h3>
            <p>{project.problem}</p>
            <h3>Role</h3>
            <p>{project.role}</p>
            <h3>Process</h3>
            <ol className="case-process">
              {project.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="tag-row">
              {project.stack.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="case-modal-visual">
            {project.showWireframe !== false && <WireframeCompare />}
            <div className="metric-grid">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="metric-card">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <h3>Impact</h3>
            <p>{project.result}</p>
          </div>
        </div>

        {project.gallery?.length ? (
          <div className="case-gallery">
            <div className="case-gallery-head">
              <p className="eyebrow">Interface gallery</p>
              <span>{project.gallery.length} layar</span>
            </div>
            <div className="case-gallery-grid">
              {project.gallery.map((shot) => (
                <figure key={shot.src}>
                  <button
                    className="zoom-button"
                    onClick={() =>
                      onZoom(asset(shot.src), `Screenshot ${shot.label}`)
                    }
                    aria-label={`Perbesar screenshot ${shot.label}`}
                  >
                    <img
                      src={asset(shot.src)}
                      alt={`Screenshot ${shot.label}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <figcaption>{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// === [3] EKSEKUSI UTAMA / PUBLIC API (PEMANGGILAN SEBARIS) ===
export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [companionOn, setCompanionOn] = useState(true);
  const [paperMode, setPaperMode] = useState<"auto" | "day" | "night">(() => {
    try {
      const saved = localStorage.getItem(PAPER_KEY);
      return saved === "day" || saved === "night" ? saved : "auto";
    } catch {
      return "auto";
    }
  });
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const paper =
    paperMode === "auto" ? (systemDark ? "night" : "day") : paperMode;
  const [scrollMotion, setScrollMotion] = useState<"idle" | "up" | "down">(
    "idle",
  );
  const [slimeX, setSlimeX] = useState(12);
  const [slimeDir, setSlimeDir] = useState<"left" | "right" | "center">(
    "center",
  );
  const [hopPhase, setHopPhase] = useState<
    "idle" | "crouch" | "air" | "land" | "greeting" | "backflip"
  >("idle");
  const [greeting, setGreeting] = useState<string | null>(null);
  const [footerHover, setFooterHover] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [secretUnlocked, setSecretUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(SECRET_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [confettiKey, setConfettiKey] = useState(0);
  const tapTimes = useRef<number[]>([]);
  const activeSection = useActiveSection();
  const currentElement =
    SECTIONS.find((section) => section.id === activeSection)?.element ?? "fire";
  const activeElement = currentElement;
  const activeMeta =
    SECTIONS.find((section) => section.id === activeSection) ?? SECTIONS[0];
  const activeIndex = SECTIONS.findIndex(
    (section) => section.id === activeMeta.id,
  );
  const activeElementMeta = ELEMENT_BY_ID[activeElement];
  const slimeLabel = `${String(activeIndex + 1).padStart(2, "0")} · ${activeElementMeta.name} — ${activeMeta.label}`;
  const blink = useBlink();
  const lastScrollY = useRef(0);
  const idleTimer = useRef<number | undefined>(undefined);
  const slimeXRef = useRef(12);
  const greetingRef = useRef<string | null>(null);
  const greetingTimer = useRef<number | undefined>(undefined);
  const greetPhaseTimer = useRef<number | undefined>(undefined);
  const sleeping = !!activeProject || footerHover;
  const look =
    scrollMotion === "down" ? "down" : scrollMotion === "up" ? "up" : "idle";

  const showGreeting = useCallback((message?: string) => {
    const text =
      message ??
      GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    greetingRef.current = text;
    setGreeting(text);
    window.clearTimeout(greetingTimer.current);
    greetingTimer.current = window.setTimeout(() => {
      greetingRef.current = null;
      setGreeting(null);
    }, 3000);
  }, []);

  useReveal();

  // Preferensi warna OS untuk mode Auto.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Preferensi reduced motion (ikut perubahan sistem).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Arah pandang mengikuti scroll.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY.current) > 2) {
        setScrollMotion(y > lastScrollY.current ? "down" : "up");
      }
      lastScrollY.current = y;
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setScrollMotion("idle"), 160);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  // Patroli hopping + sapaan berkala di sepanjang lantai viewport.
  useEffect(() => {
    if (!companionOn || sleeping) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const hop = () => {
      if (greetingRef.current) return;
      const min = 10;
      const max = window.innerWidth < 768 ? 78 : 85;
      let next = min + Math.random() * (max - min);
      if (Math.abs(next - slimeXRef.current) < 12) {
        next =
          next < 50 ? Math.min(max, next + 18) : Math.max(min, next - 18);
      }
      setSlimeDir(next > slimeXRef.current ? "right" : "left");
      slimeXRef.current = next;
      setSlimeX(next);
      setHopPhase("crouch");
      later(() => {
        if (!greetingRef.current) setHopPhase("air");
      }, 150);
      later(() => {
        if (!greetingRef.current) setHopPhase("land");
      }, 500);
      later(() => {
        if (greetingRef.current) return;
        setHopPhase("idle");
        setSlimeDir("center");
      }, 820);
    };
    const loopHop = () => {
      later(
        () => {
          if (greetingRef.current) {
            loopHop();
            return;
          }
          hop();
          loopHop();
        },
        2600 + Math.random() * 2200,
      );
    };
    const loopGreet = () => {
      later(
        () => {
          showGreeting();
          setHopPhase("greeting");
          later(() => setHopPhase("idle"), 700);
          loopGreet();
        },
        8000 + Math.random() * 4000,
      );
    };
    if (!reducedMotion) loopHop();
    loopGreet();
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [companionOn, sleeping, reducedMotion, showGreeting]);

  // Saat tidur: hentikan lompatan dan kembali ke kiri bawah.
  useEffect(() => {
    if (!sleeping) return;
    setHopPhase("idle");
    setSlimeDir("center");
  }, [sleeping]);

  useEffect(
    () => () => {
      window.clearTimeout(greetingTimer.current);
      window.clearTimeout(greetPhaseTimer.current);
    },
    [],
  );

  // Lightbox gambar: Escape menutup, scroll halaman dikunci.
  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoom(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [zoom]);

  useEffect(() => {
    document.documentElement.dataset.element = activeElement;
    document.documentElement.dataset.paper = paper;
    try {
      if (paperMode === "auto") localStorage.removeItem(PAPER_KEY);
      else localStorage.setItem(PAPER_KEY, paperMode);
    } catch {
      /* localStorage bisa diblokir */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    const canvas = getComputedStyle(document.documentElement)
      .getPropertyValue("--canvas")
      .trim();
    if (meta && canvas) meta.setAttribute("content", canvas);
  }, [activeElement, paper, paperMode]);

  const cyclePaper = () =>
    setPaperMode((previous) =>
      previous === "auto" ? "day" : previous === "day" ? "night" : "auto",
    );
  const paperLabel =
    paperMode === "auto"
      ? "Auto"
      : paperMode === "day"
        ? "Daylight"
        : "Night";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.contacts.email}`;
    }
  };

  const greetOnHover = () => {
    if (companionOn && !sleeping) showGreeting();
  };

  const greetOnClick = () => {
    if (!companionOn) return;
    const now = Date.now();
    tapTimes.current = [...tapTimes.current, now].filter(
      (time) => now - time <= 3000,
    );
    if (!secretUnlocked && tapTimes.current.length >= 5) {
      tapTimes.current = [];
      setSecretUnlocked(true);
      try {
        sessionStorage.setItem(SECRET_KEY, "1");
      } catch {
        /* sessionStorage bisa diblokir */
      }
      setConfettiKey((previous) => previous + 1);
      showGreeting("You found my secret! 👑");
      setHopPhase("backflip");
      window.clearTimeout(greetPhaseTimer.current);
      greetPhaseTimer.current = window.setTimeout(
        () => setHopPhase("idle"),
        900,
      );
      return;
    }
    showGreeting("Hi! 👋");
    setHopPhase("greeting");
    window.clearTimeout(greetPhaseTimer.current);
    greetPhaseTimer.current = window.setTimeout(
      () => setHopPhase("idle"),
      700,
    );
  };

  return (
    <div className="elemental-shell">
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>
      <div className="paper-grain" aria-hidden="true" />

      <header className="lens-bar">
        <a className="brand" href="#hero" aria-label="Fauzan — beranda">
          <span className="brand-mark">FSM</span>
          <span className="brand-role">Elemental portofolio</span>
        </a>
        <div className="header-tools">
        <button
          className="paper-toggle"
          onClick={cyclePaper}
          aria-label={`Paper stock: ${paperLabel}. Klik untuk ganti.`}
        >
          <span className="paper-toggle-label">Paper</span>
          <span className="paper-toggle-value">{paperLabel}</span>
        </button>
        <button
          className={`companion-toggle ${companionOn ? "is-on" : ""}`}
          onClick={() => setCompanionOn((previous) => !previous)}
          aria-pressed={companionOn}
        >
          <span className="companion-dot" aria-hidden="true" />
          Pet: {companionOn ? "On" : "Off"}
        </button>
        </div>
      </header>

      <nav className="compass" aria-label="Elemental compass">
        {SECTIONS.map((section) => {
          const element = ELEMENT_BY_ID[section.element];
          const active = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active ? "is-active" : ""}
              aria-current={active ? "true" : undefined}
              title={`${section.label} · ${element.name}`}
            >
              <span className="compass-icon">
                <Icon name={element.icon} size={17} />
              </span>
              <span className="compass-label">{section.label}</span>
            </a>
          );
        })}
      </nav>

      {companionOn && (
        <div
          className={`slime-floor ${sleeping ? "is-sleeping" : ""} ${reducedMotion ? "is-reduced" : ""}`}
          style={{
            left: sleeping || reducedMotion ? 24 : `${slimeX}%`,
          }}
        >
          {greeting && !sleeping && (
            <div className="slime-greeting" role="status">
              {greeting}
            </div>
          )}
          {confettiKey > 0 && (
            <span key={confettiKey} className="slime-confetti" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </span>
          )}
          <button
            className={`slime-pet is-${hopPhase} is-${slimeDir}`}
            onClick={greetOnClick}
            onMouseEnter={greetOnHover}
            aria-label={`Pet ${slimeLabel}`}
          >
            <SlimeArt
              element={activeElement}
              look={look}
              blink={blink}
              sleepy={sleeping}
              direction={slimeDir}
              secret={secretUnlocked}
            />
          </button>
        </div>
      )}

      {secretUnlocked && (
        <div className="secret-stamp">
          [ ★ SECRET EXPLORER · CRAFTED WITH CURIOSITY ]
        </div>
      )}

      <main id="main" className="page">
        {/* 01 · FIRE */}
        <section id="hero" className="section hero" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Elemental portofolio · Api
            </p>
            <h1 id="hero-title" className="display-title">
              Fauzan
              <br />
              Sammy
              <br />
              <em>Mochtar.</em>
            </h1>
            <p className="lede">
              {profile.role} at {profile.company}. Saya membangun antarmuka dan
              alur data yang terasa tenang dipakai, dengan rasa ingin tahu
              sebagai bahan bakar.
            </p>
            <p className="quote">{profile.tagline}</p>
            <a
              className="hero-affiliation"
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
            >
              <BeoneLogo />
              <span>{profile.role} · {profile.company}</span>
              <Icon name="arrow-up-right" size={13} />
            </a>
            <div className="hero-actions">
              <a className="button button--primary" href="#projects">
                Lihat case study
                <Icon name="arrow-down" size={16} />
              </a>
              <a
                className="button button--ghost"
                href={`mailto:${profile.contacts.email}`}
              >
                Mulai kolaborasi
                <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>5</dt>
                <dd>elemen</dd>
              </div>
              <div>
                <dt>{projects.length}</dt>
                <dd>case study</dd>
              </div>
              <div>
                <dt>{timeline.length}</dt>
                <dd>titik perjalanan</dd>
              </div>
            </dl>
          </div>

          <div className="hero-portrait reveal">
            <div className="portrait-ring" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src={asset(profile.photo)}
                alt={`Foto ${profile.name}`}
                width="420"
                height="520"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="hero-element-tags">
              {ELEMENTS.map((element) => (
                <span key={element.id} className="element-tag">
                  <Icon name={element.icon} size={13} />
                  {element.sanskrit}
                </span>
              ))}
            </div>
            <p className="portrait-caption">
              {profile.location} · terbuka untuk kolaborasi
            </p>
          </div>
        </section>

        {/* 02 · EARTH */}
        <section id="about" className="section" aria-labelledby="about-title">
          <SectionHead
            index="02"
            element="earth"
            kicker="Philosophy & Research"
            title="Rasa ingin tahu dulu, lalu empati."
            lead="Saya belajar bahwa pertanyaan yang baik lebih berharga daripada jawaban cepat. Konteks, orang yang terdampak, dan bukti kecil dari lapangan membentuk keputusan desain dan kode."
          />
          <div className="earth-grid">
            <article className="panel about-panel reveal">
              <p className="panel-kicker">Tentang saya</p>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="about-signature">
                <span>{profile.initials}</span>
                <span>
                  {profile.name}
                  <br />
                  <small>{profile.role}</small>
                </span>
              </div>
            </article>
            <div className="principle-stack">
              {PRINCIPLES.map((principle, index) => (
                <article
                  key={principle.title}
                  className="principle-card reveal"
                >
                  <span className="principle-index">0{index + 1}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="research-strip reveal">
            <span>Amati</span>
            <span>Tanya</span>
            <span>Uji</span>
            <span>Perbaiki</span>
          </div>
        </section>

        {/* 03 · WIND */}
        <section id="process" className="section" aria-labelledby="process-title">
          <SectionHead
            index="03"
            element="wind"
            kicker="Process & Capabilities"
            title="Alur kerja yang ringan, bukan asal cepat."
            lead="Discover → Define → Ideate → Deliver. Empat langkah yang saya pakai untuk menjaga pekerjaan tetap bergerak tanpa kehilangan arah."
          />
          <ol className="process-rail">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title} className="process-step reveal">
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="capability-wrap">
            <div className="capability-head reveal">
              <p className="eyebrow">Capabilities</p>
              <h3>Yang saya bawa ke meja kerja</h3>
            </div>
            <div className="capability-grid">
              {skillsAfter.map((skill) => (
                <article key={skill.name} className="capability-card reveal">
                  <span>{skill.name}</span>
                  <SkillDots skill={skill} />
                </article>
              ))}
            </div>
            <div className="starting-point reveal">
              <span className="panel-kicker">Titik awal</span>
              <div className="tag-row">
                {skillsBefore.map((skill) => (
                  <span key={skill.name} className="tag">
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 · WATER */}
        <section id="projects" className="section" aria-labelledby="projects-title">
          <SectionHead
            index="04"
            element="water"
            kicker="Case Studies"
            title="Masalah nyata, cerita yang mengalir."
            lead="Dua potongan pekerjaan yang paling jujur menggambarkan cara saya berpikir: satu tentang kualitas, satu tentang integrasi dua sistem."
          />
          <div className="case-stack">
            {projects.map((project, index) => (
              <article key={project.id} className="case-card reveal">
                <div className="case-visual">
                  {project.gallery?.length ? (
                    <div className="case-preview">
                      <figure>
                        <button
                          className="zoom-button"
                          onClick={() =>
                            setZoom({
                              src: asset(project.gallery![0].src),
                              alt: `Screenshot ${project.gallery![0].label}`,
                            })
                          }
                          aria-label={`Perbesar screenshot ${project.gallery[0].label}`}
                        >
                          <img
                            src={asset(project.gallery[0].src)}
                            alt={`Screenshot ${project.gallery[0].label}`}
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                        <figcaption>{project.gallery[0].label}</figcaption>
                      </figure>
                      <div className="case-preview-strip">
                        {project.gallery.slice(1, 4).map((shot) => (
                          <button
                            key={shot.src}
                            className="zoom-button"
                            onClick={() =>
                              setZoom({
                                src: asset(shot.src),
                                alt: `Screenshot ${shot.label}`,
                              })
                            }
                            aria-label={`Perbesar screenshot ${shot.label}`}
                          >
                            <img
                              src={asset(shot.src)}
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mock-window">
                      <div className="mock-bar">
                        <span />
                        <span />
                        <span />
                        <small>{project.tag}</small>
                      </div>
                      <div className="mock-body">
                        <span className="mock-kicker">
                          0{index + 1} · Studi kasus
                        </span>
                        <h3>{project.title}</h3>
                        <div className="mock-chips">
                          {project.stack.slice(0, 4).map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                        <div className="mock-chart" aria-hidden="true">
                          <span style={{ height: "38%" }} />
                          <span style={{ height: "62%" }} />
                          <span style={{ height: "48%" }} />
                          <span style={{ height: "82%" }} />
                          <span style={{ height: "66%" }} />
                        </div>
                      </div>
                    </div>
                  )}
                  <button
                    className="case-open"
                    onClick={() => setActiveProject(project)}
                  >
                    Buka case study
                    <Icon name="arrow-up-right" size={15} />
                  </button>
                </div>
                <div className="case-body">
                  <p className="eyebrow">{project.tag}</p>
                  <h3>{project.title}</h3>
                  <p>{project.problem}</p>
                  <div className="metric-grid">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="metric-card">
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    className="text-link"
                    onClick={() => setActiveProject(project)}
                  >
                    Problem → Research → Impact
                    <Icon name="arrow-up-right" size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05 · PLANTS */}
        <section id="contact" className="section" aria-labelledby="contact-title">
          <SectionHead
            index="05"
            element="plants"
            kicker="Career & Contact"
            title="Tumbuh pelan, akar yang kuat."
            lead="Perjalanan magang saya di BeOne, dipadatkan menjadi milestone. Di bawahnya ada jalur tercepat untuk mengajak saya berkolaborasi."
          />
          <div className="plants-grid">
            <ol className="growth-list">
              {timeline.map((stop, index) => (
                <li key={`${stop.month}-${stop.title}`} className="growth-item reveal">
                  <span className="growth-dot" aria-hidden="true" />
                  <div className="growth-head">
                    <span className="growth-month">{stop.month}</span>
                    <span className="growth-count">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{stop.title}</h3>
                  <p className="growth-lesson">{stop.lesson}</p>
                  <details>
                    <summary>
                      Cerita lengkap
                      <Icon name="chevron-down" size={14} />
                    </summary>
                    <p>{stop.story}</p>
                  </details>
                </li>
              ))}
            </ol>

            <aside
              className="contact-card reveal"
              aria-labelledby="contact-title"
              onMouseEnter={() => setFooterHover(true)}
              onMouseLeave={() => setFooterHover(false)}
            >
              <p className="eyebrow">Instant contact</p>
              <h3>Mari bikin sesuatu yang berguna.</h3>
              <p>
                Untuk kolaborasi, pertanyaan teknis, atau sekadar bertukar ide
                soal produk dan antarmuka.
              </p>
              <button className="button button--primary" onClick={copyEmail}>
                <Icon name={copied ? "check" : "copy"} size={16} />
                {copied ? "Email tersalin" : "Copy email"}
              </button>
              <a className="contact-mail" href={`mailto:${profile.contacts.email}`}>
                <Icon name="mail" size={16} />
                {profile.contacts.email}
              </a>
              <a
                className="contact-company"
                href={profile.companyUrl}
                target="_blank"
                rel="noreferrer"
              >
                <BeoneLogo />
                <span>{profile.company}</span>
                <Icon name="arrow-up-right" size={13} />
              </a>
              <div className="contact-links">
                <a
                  href={profile.contacts.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="github" size={18} />
                  GitHub
                  <Icon name="arrow-up-right" size={13} />
                </a>
                <span className="contact-link is-muted" title="Belum ada profil">
                  <Icon name="linkedin" size={18} />
                  {profile.contacts.linkedinLabel}
                </span>
                <a href={`tel:${profile.contacts.phone.replace(/\D/g, "")}`}>
                  {profile.contacts.phone}
                </a>
              </div>
              {copied && (
                <div className="toast" role="status">
                  Email disalin ke clipboard
                </div>
              )}
            </aside>
          </div>
        </section>
      </main>

      <footer
        className="site-footer"
        onMouseEnter={() => setFooterHover(true)}
        onMouseLeave={() => setFooterHover(false)}
      >
        <a
          className="footer-brand"
          href={profile.companyUrl}
          target="_blank"
          rel="noreferrer"
        >
          <BeoneLogo />
          <span>Intern Fullstack</span>
        </a>
        <span>© 2026 {profile.name}</span>
        <span>Elemental portofolio · React + Vite</span>
      </footer>

      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onZoom={(src, alt) => setZoom({ src, alt })}
        />
      )}

      {zoom && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoom.alt}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setZoom(null);
          }}
        >
          <button
            className="lightbox-close"
            onClick={() => setZoom(null)}
            aria-label="Tutup gambar"
          >
            <Icon name="x" size={22} />
          </button>
          <figure>
            <img src={zoom.src} alt={zoom.alt} />
            <figcaption>{zoom.alt}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
