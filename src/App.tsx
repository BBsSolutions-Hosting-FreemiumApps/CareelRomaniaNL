import { useState } from "react"
import svgPaths from "@/imports/CareelHomepageMobile/svg-yvnvwrp43b"
import imgGreenLiving from "@/imports/CareelHomepageMobile/fa2e5a3e6b39185ea00ea8e89238eb34ef07ebb9.png"
import imgArt from "@/imports/camen.png"
import logoImg from "@/imports/logo.png"

const ART_URL = "https://careel.exto.org/"
const GREEN_URL = "https://backup.artandgreen.careel.eu/"
const ABOUT_URL = "https://backup.artandgreen.careel.eu/f/"
const CONTACT_URL = "https://backup.artandgreen.careel.eu/contact-us/"

// ── Translations ──────────────────────────────────────────────────────────────
type Lang = "NL" | "EN" | "RO"

const LANGS: { code: Lang label: string flag: string }[] = [
  { code: "NL", label: "Nederlands", flag: "🇳🇱" },
  { code: "EN", label: "English", flag: "🇬🇧" },
  { code: "RO", label: "Română", flag: "🇷🇴" },
]

const T: Record<Lang, Record<string, string>> = {
  NL: {
    nav1: "Kunst",
    nav2: "Groen Leven",
    nav3: "Over Ons",
    nav4: "Contact Us",
    heroTitle: "Ontdek, Ervaar en Begrijp",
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
    feat2Title: "Groene Tips",
    feat2Desc: "Praktische gidsen voor duurzaam en groen leven thuis.",
    feat3Title: "Community",
    feat3Desc: "Verbind met gelijkgestemden en deel jouw creaties.",
    ctaTitle: "Klaar om te beginnen?",
    ctaDesc:
      "Sluit je aan bij honderden creatieve mensen die al deel uitmaken van de Careel-gemeenschap.",
    ctaJoin: "Meer informatie",
    ctaMore: "Meer informatie",
    footerCopy: "© 2006 Careel",
  },
  EN: {
    nav1: "Art",
    nav2: "Green Living",
    nav3: "About Us",
    nav4: "Contact Us",
    heroTitle: "Discover, Experience and Understand",
    heroDesc:
      "At Careel we bridge the vibrant, emotional world of visual art with practical, sustainable approaches to green living. Discover a lifestyle where creativity nourishes nature, and nature inspires creativity.",
    heroBtn: "Explore Careel",
    cardGreen: "Explore Green Living",
    cardArt: "Explore Art",
    aboutLabel: "About Careel",
    aboutTitle: "Where art and nature come together",
    aboutDesc:
      "Careel is a platform that connects creative minds with the power of green living. Whether you are an artist seeking inspiration in nature, or a gardener wanting to turn their outdoor space into a work of art — here you will find everything you need.",
    feat1Title: "Art Gallery",
    feat1Desc: "Discover works by local and international artists.",
    feat2Title: "Green Tips",
    feat2Desc: "Practical guides for sustainable and green living at home.",
    feat3Title: "Community",
    feat3Desc: "Connect with like-minded people and share your creations.",
    ctaTitle: "Ready to get started?",
    ctaDesc:
      "Join thousands of creative people who are already part of the Careel community.",
    ctaJoin: "Join now",
    ctaMore: "Learn more",
    footerCopy: "© 2006 Careel",
  },
  RO: {
    nav1: "Artă",
    nav2: "Viață Verde",
    nav3: "Despre Noi",
    nav4: "Contact Us",
    heroTitle: "Descoperă, Trăiește și Înțelege",
    heroDesc:
      "La Careel unim lumea vibrantă și emoțională a artelor vizuale cu abordări practice și durabile ale vieții ecologice. Descoperă un stil de viață în care creativitatea hrănește natura, iar natura inspiră creativitatea.",
    heroBtn: "Explorează Careel",
    cardGreen: "Explorează Viața Verde",
    cardArt: "Explorează Arta",
    aboutLabel: "Despre Careel",
    aboutTitle: "Unde arta și natura se întâlnesc",
    aboutDesc:
      "Careel este o platformă care conectează minți creative cu puterea vieții ecologice. Fie că ești artist care caută inspirație în natură, sau grădinar care vrea să transforme spațiul exterior într-o operă de artă — aici găsești tot ce ai nevoie.",
    feat1Title: "Galerie de Artă",
    feat1Desc: "Descoperă lucrări ale artiștilor locali și internaționali.",
    feat2Title: "Sfaturi Verzi",
    feat2Desc: "Ghiduri practice pentru un trai durabil și ecologic acasă.",
    feat3Title: "Comunitate",
    feat3Desc:
      "Conectează-te cu persoane similare și împărtășește creațiile tale.",
    ctaTitle: "Gata să începi?",
    ctaDesc:
      "Alătură-te miilor de oameni creativi care fac deja parte din comunitatea Careel.",
    ctaJoin: "Alătură-te",
    ctaMore: "Află mai multe",
    footerCopy: "© 2006 Careel",
  },
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function ArrowRight({ color = "white" }: { color?: string }) {
  return (
    <svg fill="none" height="16" viewBox="0 0 16 16" width="16">
      <path
        d={svgPaths.p3bfa7a00}
        stroke={color}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      style={{ flexShrink: 0 }}
    >
      <g clipPath="url(#globe-clip)">
        <path
          d={svgPaths.p2284ce80}
          stroke="#666"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </g>
      <defs>
        <clipPath id="globe-clip">
          <rect fill="white" height="16" width="16" />
        </clipPath>
      </defs>
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg
      fill="none"
      height="12"
      viewBox="0 0 12 12"
      width="12"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M2 4l4 4 4-4"
        stroke="#666"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

// ── Language Switcher ─────────────────────────────────────────────────────────
function LanguageSwitcher({
  lang,
  setLang,
}: {
  lang: Lang
  setLang: (l: Lang) => void
}) {
  const [open, setOpen] = useState(false)
  const current = LANGS.find((l) => l.code === lang)!

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#f2f2f2] hover:border-[#ddd] transition-colors bg-white"
      >
        <GlobeIcon />
        <span
          className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] text-[#1a1a1a] whitespace-nowrap"
          style={{ fontVariationSettings: '"opsz" 14' }}
        >
          {current.label}
        </span>
        <ChevronDown />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-50 bg-white border border-[#f2f2f2] rounded-2xl shadow-lg overflow-hidden min-w-[140px]">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code)
                  setOpen(false)
                }}
                className={`w-full text-left px-4 py-3 flex items-center gap-2 hover:bg-[#f9faf8] transition-colors ${
                  l.code === lang ? "text-[#117d43]" : "text-[#1a1a1a]"
                }`}
              >
                <span
                  className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px]"
                  style={{ fontVariationSettings: '"opsz" 14' }}
                >
                  {l.label}
                </span>
                {l.code === lang && (
                  <svg
                    className="ml-auto"
                    fill="none"
                    height="14"
                    viewBox="0 0 14 14"
                    width="14"
                  >
                    <path
                      d="M2 7l3.5 3.5L12 3"
                      stroke="#117d43"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function DesktopLanguageSelector({
  lang,
  setLang,
}: {
  lang: Lang
  setLang: (l: Lang) => void
}) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-white p-1">
      {LANGS.map((language) => (
        <button
          key={language.code}
          type="button"
          aria-label={language.label}
          aria-pressed={language.code === lang}
          onClick={() => setLang(language.code)}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 transition-colors ${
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
        </button>
      ))}
    </div>
  )
}

function ThemeToggle({
  darkMode,
  onToggle,
}: {
  darkMode: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        darkMode ? "Schakel naar lichte modus" : "Schakel naar donkere modus"
      }
      className="flex items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-3 py-2"
    >
      <span className="font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold text-[#1a1a1a]">
        {darkMode ? "Licht" : "Donker"}
      </span>
      <span className="relative h-5 w-9 rounded-full bg-[#1a1a1a]">
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
            darkMode ? "translate-x-0.5" : "translate-x-[18px]"
          }`}
        />
      </span>
    </button>
  )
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
  lang: Lang
  setLang: (l: Lang) => void
  menuOpen: boolean
  onMenuToggle: () => void
  darkMode: boolean
  onThemeToggle: () => void
  t: Record<string, string>
}) {
  const navLinks = [
    { label: t.nav3, href: ABOUT_URL },
    { label: t.nav4, href: CONTACT_URL },
  ]

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-sm border-b ${
        darkMode
          ? "bg-[#163326]/95 border-[#244b38]"
          : "bg-[#eef8f1]/95 border-[#dceee2]"
      }`}
    >
      <div className="max-w-5xl mx-auto min-h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="self-stretch flex min-w-0 items-center px-1 sm:px-3">
          <img
            src={logoImg}
            alt="Careel"
            className="h-9 sm:h-10 w-auto max-w-[180px]"
          />
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-3 rounded-3xl bg-white p-1">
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

        {/* Language switcher desktop */}
        <div className="hidden md:flex items-center gap-2">
          <DesktopLanguageSelector lang={lang} setLang={setLang} />
          <ThemeToggle darkMode={darkMode} onToggle={onThemeToggle} />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={onMenuToggle}
          aria-label="Menu openen"
        >
          <span
            className={`block w-6 h-0.5 transition-all duration-300 origin-center ${
              darkMode ? "bg-white" : "bg-[#1a1a1a]"
            } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all duration-300 ${
              darkMode ? "bg-white" : "bg-[#1a1a1a]"
            } ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all duration-300 origin-center ${
              darkMode ? "bg-white" : "bg-[#1a1a1a]"
            } ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="bg-[#1a1a1a] px-4 sm:px-6 pb-6 flex flex-col gap-3 border-t border-[#333] pt-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="w-full rounded-full bg-white px-5 py-3 text-center font-['DM_Sans:Bold',sans-serif] font-bold text-[16px] text-[#1a1a1a] hover:bg-[#eef8f1] transition-colors"
              style={{ fontVariationSettings: '"opsz" 14' }}
              onClick={onMenuToggle}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 flex w-full flex-col items-stretch gap-3">
            <DesktopLanguageSelector lang={lang} setLang={setLang} />
            <div className="flex justify-center">
              <ThemeToggle darkMode={darkMode} onToggle={onThemeToggle} />
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

// ── Category Card ─────────────────────────────────────────────────────────────
function CategoryCard({
  image,
  label,
  href,
  external,
}: {
  image: string
  label: string
  href: string
  external?: boolean
}) {
  const linkProps = external
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href }

  return (
    <a
      {...linkProps}
      className="relative block h-[240px] md:h-[280px] overflow-hidden shadow-[0px_12px_24px_0px_rgba(0,0,0,0.07)] w-full group cursor-pointer md:rounded-[36px]"
    >
      <img
        src={image}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/35 md:rounded-[36px]" />
      <div className="absolute inset-x-4 bottom-4 md:inset-x-auto md:right-4 md:bottom-0 bg-[#117d43]/85 group-hover:bg-[#0f6b38]/90 active:scale-95 transition-all duration-200 flex items-center justify-between gap-2 px-5 md:px-6 py-3.5 rounded-full">
        <span
          className="min-w-0 font-['DM_Sans:Bold',sans-serif] font-bold text-[16px] sm:text-[18px] md:text-[21.6px] uppercase text-white leading-tight"
          style={{ fontVariationSettings: '"opsz" 14' }}
        >
          {label}
        </span>
        <ArrowRight />
      </div>
    </a>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState<Lang>("NL")
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const t = T[lang]
  const navLinks = [
    { label: t.nav1, href: "#" },
    { label: t.nav2, href: "#" },
    { label: t.nav3, href: ABOUT_URL },
    { label: t.nav4, href: CONTACT_URL },
  ]

  return (
    <div
      id="top"
      className={`${
        darkMode ? "bg-[#101410]" : "bg-white"
      } min-h-full flex flex-col transition-colors duration-300`}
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
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 md:pt-16 pb-10 md:pb-12 text-center">
          <h1
            className={`font-['DM_Sans:ExtraBold',sans-serif] font-extrabold text-[32px] sm:text-[38px] md:text-[52px] leading-[1.15] mb-6 ${
              darkMode ? "text-white" : "text-[#1a1a1a]"
            }`}
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            {t.ctaTitle}
          </h1>
          <p
            className={`font-['DM_Sans:Regular',sans-serif] font-normal text-[16px] md:text-[17px] leading-[1.6] max-w-xl mx-auto mb-10 ${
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
          className="w-full pb-14 md:pb-20 flex flex-col md:flex-row gap-0"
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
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
                { title: t.feat1Title, desc: t.feat1Desc },
                { title: t.feat2Title, desc: t.feat2Desc },
                { title: t.feat3Title, desc: t.feat3Desc },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`rounded-2xl p-5 border hover:border-[#117d43]/30 hover:shadow-sm transition-all duration-200 cursor-pointer ${
                    darkMode
                      ? "bg-[#202620] border-[#343b34]"
                      : "bg-white border-[#f0f0ee]"
                  }`}
                >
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
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 md:py-20 text-center">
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center"></div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`border-t transition-colors duration-300 ${
          darkMode
            ? "bg-[#163326] border-[#244b38]"
            : "bg-[#eef8f1] border-[#dceee2]"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-0 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6">
          <img
            src={logoImg}
            alt="Careel"
            className="h-10 w-auto justify-self-center md:justify-self-start"
          />
          <div className="flex w-full flex-col md:w-auto md:flex-row items-stretch md:items-center gap-3 justify-center rounded-3xl bg-white p-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="w-full md:w-auto rounded-full bg-[#1a1a1a] px-[20.4px] py-[12.24px] text-center font-['DM_Sans:Bold',sans-serif] font-bold text-[16.32px] text-white hover:bg-[#333] transition-colors"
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
  )
}
