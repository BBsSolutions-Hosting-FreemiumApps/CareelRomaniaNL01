import { useEffect, useRef, useState } from "react";
import svgPaths from "@/imports/CareelHomepageMobile/svg-yvnvwrp43b";
import imgGreenLiving from "@/imports/CareelHomepageMobile/fa2e5a3e6b39185ea00ea8e89238eb34ef07ebb9.png";
import imgArt from "@/imports/camen.png";
import logoImg from "@/imports/logo.png";

const ART_URL = "https://careel.exto.org/";
const GREEN_URL = "https://backup.artandgreen.careel.eu/";
const ABOUT_URL = "https://backup.artandgreen.careel.eu/f/";
const CONTACT_URL = "https://backup.artandgreen.careel.eu/contact-us/";

// ── Translations ──────────────────────────────────────────────────────────────
type Lang = "NL" | "EN" | "RO";

const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "NL", label: "Nederlands", flag: "🇳🇱" },
  { code: "EN", label: "English", flag: "🇬🇧" },
  { code: "RO", label: "Română", flag: "🇷🇴" },
];

function initialLanguage(): Lang {
  try {
    const saved = localStorage.getItem("careel-language");
    if (LANGS.some(({ code }) => code === saved)) return saved as Lang;
  } catch {
    // Browser preferences still work when storage is unavailable.
  }

  const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of locales) {
    const language = locale.split("-")[0].toUpperCase();
    if (LANGS.some(({ code }) => code === language)) return language as Lang;
  }
  // Use the regional locale when the preferred languages are not supported.
  for (const locale of locales) {
    const region = locale.split("-").find((part, index) => index > 0 && part.length === 2)?.toUpperCase();
    if (region === "NL" || region === "BE") return "NL";
    if (region === "RO" || region === "MD") return "RO";
  }
  return "EN";
}

const T: Record<Lang, Record<string, string>> = {
  NL: {
    nav1: "Kunst",
    nav2: "Groen Leven",
    nav3: "Over",
    nav4: "Contact",
    heroTitle: "Ontdek, ervaar en begrijp",
    heroDesc:
      "Bij Careel overbruggen we de levendige, emotionele wereld van de beeldende kunst met praktische, duurzame benaderingen van groen leven. Ontdek een levensstijl waar creativiteit de natuur voedt, en de natuur creativiteit inspireert.",
    heroBtn: "Verken Careel",
    cardGreen: "Verken Groen Leven",
    cardArt: "Verken Kunst",
    aboutLabel: "Over Careel",
    aboutTitle: "Waar kunst en natuur samenkomen",
    aboutDesc:
      "Careel is een platform dat creatieve geesten verbindt met de kracht van groen leven. Of je nu een kunstenaar bent die inspiratie zoekt in de natuur, of een tuinier die zijn buitenruimte wil veranderen in een kunstwerk — hier vind je alles wat je nodig hebt.",
    feat1Title: "Kunstgalerij",
    feat1Desc: "Ontdek werken van lokale en internationale kunstenaars.",
    feat2Title: "Groene tips",
    feat2Desc: "Praktische gidsen voor duurzaam en groen leven thuis.",
    feat3Title: "Gemeenschap",
    feat3Desc: "Verbind met gelijkgestemden en deel jouw creaties.",
    ctaTitle: "Klaar om te beginnen?",
    ctaDesc:
      "Sluit je aan bij honderden creatieve mensen die al deel uitmaken van de Careel-gemeenschap.",
    ctaJoin: "Word lid",
    ctaMore: "Meer informatie",
    lightMode: "Licht",
    darkMode: "Donker",
    footerCopy: "© 2026 Careel",
  },
  EN: {
    nav1: "Art",
    nav2: "Green Living",
    nav3: "About Us",
    nav4: "Contact Us",
    heroTitle: "Discover, experience and understand",
    heroDesc:
      "At Careel we bridge the vibrant, emotional world of visual art with practical, sustainable approaches to green living. Discover a lifestyle where creativity nourishes nature, and nature inspires creativity.",
    heroBtn: "Explore Careel",
    cardGreen: "Explore Green Living",
    cardArt: "Explore Art",
    aboutLabel: "About Careel",
    aboutTitle: "Where art and nature come together",
    aboutDesc:
      "Careel is a platform that connects creative minds with the power of green living. Whether you are an artist seeking inspiration in nature, or a gardener wanting to turn their outdoor space into a work of art — here you will find everything you need.",
    feat1Title: "Art gallery",
    feat1Desc: "Discover works by local and international artists.",
    feat2Title: "Green tips",
    feat2Desc: "Practical guides for sustainable and green living at home.",
    feat3Title: "Community",
    feat3Desc: "Connect with like-minded people and share your creations.",
    ctaTitle: "Ready to get started?",
    ctaDesc:
      "Join thousands of creative people who are already part of the Careel community.",
    ctaJoin: "Join",
    ctaMore: "Learn more",
    lightMode: "Light",
    darkMode: "Dark",
    footerCopy: "© 2026 Careel",
  },
  RO: {
    nav1: "Artă",
    nav2: "Viață Verde",
    nav3: "Despre Noi",
    nav4: "Contact",
    heroTitle: "Descoperă, trăiește și înțelege",
    heroDesc:
      "La Careel unim lumea vibrantă și emoțională a artelor vizuale cu abordări practice și durabile ale vieții ecologice. Descoperă un stil de viață în care creativitatea hrănește natura, iar natura inspiră creativitatea.",
    heroBtn: "Explorează Careel",
    cardGreen: "Explorează Viața Verde",
    cardArt: "Explorează Arta",
    aboutLabel: "Despre Careel",
    aboutTitle: "Unde arta și natura se întâlnesc",
    aboutDesc:
      "Careel este o platformă care conectează minți creative cu puterea vieții ecologice. Fie că ești artist care caută inspirație în natură, sau grădinar care vrea să transforme spațiul exterior într-o operă de artă — aici găsești tot ce ai nevoie.",
    feat1Title: "Galerie de artă",
    feat1Desc: "Descoperă lucrări ale artiștilor locali și internaționali.",
    feat2Title: "Sfaturi verzi",
    feat2Desc: "Ghiduri practice pentru un trai durabil și ecologic acasă.",
    feat3Title: "Comunitate",
    feat3Desc: "Conectează-te cu persoane similare și împărtășește creațiile tale.",
    ctaTitle: "Gata să începi?",
    ctaDesc:
      "Alătură-te miilor de oameni creativi care fac deja parte din comunitatea Careel.",
    ctaJoin: "Alătură-te",
    ctaMore: "Află mai multe",
    lightMode: "Luminos",
    darkMode: "Întunecat",
    footerCopy: "© 2026 Careel",
  },
};

// ── Icons ─────────────────────────────────────────────────────────────────────
function ArrowRight({ color = "white" }: { color?: string }) {
  return (
    <svg fill="none" height="16" viewBox="0 0 16 16" width="16">
      <path d={svgPaths.p3bfa7a00} stroke={color} strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg fill="none" height="16" viewBox="0 0 16 16" width="16" style={{ flexShrink: 0 }}>
      <g clipPath="url(#globe-clip)">
        <path d={svgPaths.p2284ce80} stroke="#666" strokeLinecap="round" strokeWidth="2" />
      </g>
      <defs>
        <clipPath id="globe-clip">
          <rect fill="white" height="16" width="16" />
        </clipPath>
      </defs>
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg fill="none" height="12" viewBox="0 0 12 12" width="12" style={{ flexShrink: 0 }}>
      <path d="M2 4l4 4 4-4" stroke="#666" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function FeatureIcon({ type }: { type: "art" | "green" | "community" }) {
  const commonProps = {
    fill: "none",
    height: 22,
    viewBox: "0 0 24 24",
    width: 22,
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  if (type === "art") {
    return (
      <svg {...commonProps} aria-hidden="true">
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <circle cx="9" cy="9" r="1.5" />
        <path d="m5.5 18 4.5-4.5 3 3 2.5-2.5 3 4" />
      </svg>
    );
  }

  if (type === "green") {
    return (
      <svg {...commonProps} aria-hidden="true">
        <path d="M19.5 4.5C11 5 6.5 8.8 6.5 14.2c0 3 2.1 5.3 5.1 5.3 5.7 0 8.1-6.6 7.9-15Z" />
        <path d="M4.5 20c2.2-4.8 5.8-8.2 11-10.5" />
      </svg>
    );
  }

  return (
    <svg {...commonProps} aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M3.5 19c.5-3.3 2.5-5 5.5-5s5 1.7 5.5 5" />
      <path d="M14 15c3.4-.8 5.6.5 6.5 3.5" />
    </svg>
  );
}

// ── Language Switcher ─────────────────────────────────────────────────────────
function LanguageSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const selectedLanguage = LANGS.find((language) => language.code === lang) ?? LANGS[0];

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!selectorRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function Flag({ code }: { code: Lang }) {
    return (
      <svg aria-hidden="true" viewBox="0 0 30 20" className="h-4 w-6 overflow-hidden rounded-sm">
        {code === "NL" ? (
          <>
            <path fill="#ae1c28" d="M0 0h30v7H0z" />
            <path fill="#fff" d="M0 7h30v6H0z" />
            <path fill="#21468b" d="M0 13h30v7H0z" />
          </>
        ) : code === "RO" ? (
          <>
            <path fill="#002b7f" d="M0 0h10v20H0z" />
            <path fill="#fcd116" d="M10 0h10v20H10z" />
            <path fill="#ce1126" d="M20 0h10v20H20z" />
          </>
        ) : (
          <>
            <path fill="#012169" d="M0 0h30v20H0z" />
            <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
            <path stroke="#c8102e" strokeWidth="1.5" d="m0 0 30 20M30 0 0 20" />
            <path stroke="#fff" strokeWidth="7" d="M15 0v20M0 10h30" />
            <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
          </>
        )}
      </svg>
    );
  }

  return (
    <div ref={selectorRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={selectedLanguage.label}
        onClick={() => setIsOpen((value) => !value)}
        className="flex h-10 items-center gap-2 rounded-full bg-white px-2.5"
      >
        <Flag code={selectedLanguage.code} />
        <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
          <ChevronDown />
        </span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Taal"
          className="absolute left-0 top-full mt-2 flex min-w-[148px] flex-col overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
        >
          {LANGS.map((language) => (
            <button
              key={language.code}
              type="button"
              role="option"
              aria-selected={language.code === lang}
              onClick={() => {
                setLang(language.code);
                setIsOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors ${
                language.code === lang
                  ? "bg-[#117d43] text-white"
                  : "text-[#1a1a1a] hover:bg-[#f2f2f2]"
              }`}
            >
              <Flag code={language.code} />
              <span className="font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold">
                {language.code}
              </span>
              <span className="font-['DM_Sans:Regular',sans-serif] text-[12px]">
                {language.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function DesktopLanguageSelector({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const selectedLanguage = LANGS.find((language) => language.code === lang) ?? LANGS[0];

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!selectorRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div ref={selectorRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={selectedLanguage.label}
        onClick={() => setIsOpen((value) => !value)}
        className="flex min-w-[82px] items-center justify-between gap-2 rounded-full bg-white px-3 py-2 text-[#1a1a1a] transition-colors hover:bg-[#f5f5f5]"
      >
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="text-[18px] leading-none">
            {selectedLanguage.flag}
          </span>
          <span className="font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold">
            {selectedLanguage.code}
          </span>
        </span>
        <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
          <ChevronDown />
        </span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Taal"
          className="absolute right-0 top-full mt-2 flex min-w-[150px] flex-col overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
        >
          {LANGS.map((language) => (
            <button
              key={language.code}
              type="button"
              role="option"
              aria-selected={language.code === lang}
              onClick={() => {
                setLang(language.code);
                setIsOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors ${
                language.code === lang
                  ? "bg-[#117d43] text-white"
                  : "text-[#1a1a1a] hover:bg-[#f2f2f2]"
              }`}
            >
              <span aria-hidden="true" className="text-[18px] leading-none">
                {language.flag}
              </span>
              <span className="font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold">
                {language.code}
              </span>
              <span className="font-['DM_Sans:Regular',sans-serif] text-[12px]">
                {language.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ThemeToggle({
  darkMode,
  onToggle,
  t,
}: {
  darkMode: boolean;
  onToggle: () => void;
  t: Record<string, string>;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={darkMode ? t.lightMode : t.darkMode}
      className="flex items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-white px-2.5 py-1.5"
    >
      <span className="font-['DM_Sans:Bold',sans-serif] text-[11px] font-bold text-[#1a1a1a]">
        {darkMode ? t.lightMode : t.darkMode}
      </span>
      <span className="relative h-4 w-8 rounded-full bg-[#1a1a1a]">
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-transform duration-200 ${
            darkMode ? "translate-x-0.5" : "translate-x-[18px]"
          }`}
        />
      </span>
    </button>
  );
}

// ── Header ────────────────────────────────────────────────────────────────────
function Header({
  lang,
  setLang,
  menuOpen,
  onMenuToggle,
  darkMode,
  onThemeToggle,
  t,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  menuOpen: boolean;
  onMenuToggle: () => void;
  darkMode: boolean;
  onThemeToggle: () => void;
  t: Record<string, string>;
}) {
  const navLinks = [
    { label: t.nav3, href: ABOUT_URL },
    { label: t.nav4, href: CONTACT_URL },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b pt-[env(safe-area-inset-top)] backdrop-blur-sm lg:static ${
        darkMode
          ? "bg-[#163326]/95 border-[#244b38]"
          : "bg-[#d8eadf]/95 border-[#bed8c7]"
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-3 flex items-center lg:min-h-[120px]">
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
          <img
            src={logoImg}
            alt="Careel"
            className={`h-[53px] w-auto lg:!h-24 ${darkMode ? "" : "drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"}`}
          />
        </div>

        {/* Desktop controls left */}
        <div className="hidden lg:flex items-center gap-2 mr-auto">
          <ThemeToggle darkMode={darkMode} onToggle={onThemeToggle} t={t} />
          <DesktopLanguageSelector lang={lang} setLang={setLang} />
        </div>

        {/* Mobile language switcher left */}
        <div className="lg:hidden mr-auto">
          <LanguageSwitcher lang={lang} setLang={setLang} />
        </div>

        {/* Desktop nav right */}
        <nav className="hidden lg:flex items-center gap-4 rounded-3xl bg-white p-1.5 ml-auto">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full bg-[#1a1a1a] px-[20.4px] py-[12.24px] text-center font-['DM_Sans:Bold',sans-serif] font-bold text-[16.32px] text-white hover:bg-[#333] transition-colors"
              style={{ fontVariationSettings: '"opsz" 14' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden ml-auto flex flex-col gap-1.5 p-2"
          onClick={onMenuToggle}
          aria-label="Menu openen"
        >
          <span className={`block w-6 h-0.5 transition-all duration-300 origin-center ${darkMode ? "bg-white" : "bg-[#1a1a1a]"} ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${darkMode ? "bg-white" : "bg-[#1a1a1a]"} ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 transition-all duration-300 origin-center ${darkMode ? "bg-white" : "bg-[#1a1a1a]"} ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <nav className="bg-[#1a1a1a] px-6 pb-6 flex flex-col gap-5 border-t border-[#1a1a1a] pt-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-['DM_Sans:Bold',sans-serif] font-bold text-[16px] text-white hover:text-[#7fd5a4] transition-colors"
              style={{ fontVariationSettings: '"opsz" 14' }}
              onClick={onMenuToggle}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

// ── Category Card ─────────────────────────────────────────────────────────────
function CategoryCard({
  image,
  label,
  href,
  external,
  preservePortrait = false,
}: {
  image: string;
  label: string;
  href: string;
  external?: boolean;
  preservePortrait?: boolean;
}) {
  const linkProps = external
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };

  return (
    <a
      {...linkProps}
      className="relative block h-[220px] md:h-[280px] rounded-[36px] overflow-hidden shadow-[0px_12px_24px_0px_rgba(0,0,0,0.07)] w-full group cursor-pointer"
    >
      {preservePortrait && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-xl"
        />
      )}
      <img
        src={image}
        alt={label}
        className={`absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105 ${
          preservePortrait ? "object-contain object-center" : "object-cover"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/35 rounded-[36px]" />
      <div className="absolute right-3 bottom-3 md:right-4 md:bottom-4 bg-[#117d43]/85 group-hover:bg-[#0f6b38]/95 active:scale-95 transition-all duration-200 flex items-center gap-2 px-4 md:px-6 py-3 md:py-3.5 rounded-full">
        <span
          className="font-['DM_Sans:Bold',sans-serif] font-bold text-[16px] md:text-[21.6px] uppercase text-white leading-none"
          style={{ fontVariationSettings: '"opsz" 14' }}
        >
          {label}
        </span>
        <ArrowRight />
      </div>
    </a>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState<Lang>(initialLanguage);
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    try {
      localStorage.setItem("careel-language", lang);
    } catch {
      // Keep language switching available when storage is blocked.
    }
  }, [lang]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const t = T[lang];
  const navLinks = [
    { label: t.nav3, href: ABOUT_URL },
    { label: t.nav4, href: CONTACT_URL },
  ];

  return (
    <div
      id="top"
      className={`${darkMode ? "bg-[#101410]" : "bg-white"} min-h-full flex flex-col transition-colors duration-300`}
    >
      <Header
        lang={lang}
        setLang={setLang}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((v) => !v)}
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode((value) => !value)}
        t={t}
      />

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center">
          <h1
            className={`font-['DM_Sans:ExtraBold',sans-serif] font-extrabold text-[38px] md:text-[52px] leading-[1.15] mb-6 ${
              darkMode ? "text-white" : "text-[#1a1a1a]"
            }`}
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            {t.ctaTitle}
          </h1>
          <p
            className={`font-['DM_Sans:Regular',sans-serif] font-normal text-[16px] md:text-[17px] leading-[1.6] max-w-xl md:max-w-[520px] md:text-balance mx-auto mb-10 ${
              darkMode ? "text-[#c7cec7]" : "text-[#666]"
            }`}
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            {t.ctaDesc}
          </p>
        </section>

        {/* Cards */}
        <section
          id="categorieën"
          className="w-full pb-20 flex flex-col md:flex-row gap-4"
        >
          <div className="flex-1">
            <CategoryCard
              image={imgGreenLiving}
              label={t.cardGreen}
              href="https://backup.artandgreen.careel.eu/new-careel-house/"
              external
            />
          </div>
          <div className="flex-1">
            <CategoryCard
              image={imgArt}
              label={t.cardArt}
              href={ART_URL}
              external
              preservePortrait
            />
          </div>
        </section>

        {/* About */}
        <section
          className={`border-t transition-colors duration-300 ${
            darkMode
              ? "bg-[#171c17] border-[#2a302a]"
              : "bg-[#f9faf8] border-[#f0f0ee]"
          }`}
        >
          <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[#117d43] text-[14px] uppercase tracking-widest mb-4"
                style={{ fontVariationSettings: '"opsz" 14' }}
              >
                {t.aboutLabel}
              </p>
              <h2
                className={`font-['DM_Sans:ExtraBold',sans-serif] font-extrabold text-[28px] md:text-[34px] leading-[1.2] mb-6 ${
                  darkMode ? "text-white" : "text-[#1a1a1a]"
                }`}
                style={{ fontVariationSettings: '"opsz" 14' }}
              >
                {t.aboutTitle}
              </h2>
              <p
                className={`font-['DM_Sans:Regular',sans-serif] font-normal text-[15px] md:text-[16px] leading-[1.7] ${
                  darkMode ? "text-[#c7cec7]" : "text-[#666]"
                }`}
                style={{ fontVariationSettings: '"opsz" 14' }}
              >
                {t.aboutDesc}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { title: t.feat1Title, desc: t.feat1Desc, icon: "art" as const },
                { title: t.feat2Title, desc: t.feat2Desc, icon: "green" as const },
                { title: t.feat3Title, desc: t.feat3Desc, icon: "community" as const },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`rounded-2xl p-5 border hover:border-[#117d43]/30 hover:shadow-sm transition-all duration-200 cursor-pointer ${
                    darkMode
                      ? "bg-[#202620] border-[#343b34]"
                      : "bg-white border-[#f0f0ee]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#117d43]/10 text-[#117d43]">
                      <FeatureIcon type={item.icon} />
                    </span>
                    <div>
                      <p
                        className={`font-['DM_Sans:Bold',sans-serif] font-bold text-[15px] mb-1 ${
                          darkMode ? "text-white" : "text-[#1a1a1a]"
                        }`}
                        style={{ fontVariationSettings: '"opsz" 14' }}
                      >
                        {item.title}
                      </p>
                      <p
                        className={`font-['DM_Sans:Regular',sans-serif] font-normal text-[14px] leading-[1.5] ${
                          darkMode ? "text-[#c7cec7]" : "text-[#666]"
                        }`}
                        style={{ fontVariationSettings: '"opsz" 14' }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2
            className={`font-['DM_Sans:ExtraBold',sans-serif] font-extrabold text-[28px] md:text-[36px] leading-[1.2] mb-4 ${
              darkMode ? "text-white" : "text-[#1a1a1a]"
            }`}
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            {t.heroTitle}
          </h2>
          <p
            className={`font-['DM_Sans:Regular',sans-serif] font-normal text-[15px] leading-[1.6] mb-8 max-w-md mx-auto ${
              darkMode ? "text-[#c7cec7]" : "text-[#666]"
            }`}
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            {t.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`border-t transition-colors duration-300 ${
          darkMode
            ? "bg-[#163326] border-[#244b38]"
            : "bg-[#d8eadf] border-[#bed8c7]"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6">
          <img
            src={logoImg}
            alt="Careel"
            className={`h-10 w-auto justify-self-center md:justify-self-start ${
              darkMode ? "" : "drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
            }`}
          />
          <div className="flex items-center gap-3 flex-wrap justify-center rounded-3xl bg-white p-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full bg-[#1a1a1a] px-[20.4px] py-[12.24px] font-['DM_Sans:Bold',sans-serif] font-bold text-[16.32px] text-white hover:bg-[#333] transition-colors"
                style={{ fontVariationSettings: '"opsz" 14' }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <p
            className={`justify-self-center md:justify-self-end font-['DM_Sans:Regular',sans-serif] font-normal text-[12px] ${
              darkMode ? "text-white" : "text-[#1a1a1a]"
            }`}
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            {t.footerCopy}
          </p>
        </div>
      </footer>
    </div>
  );
}
