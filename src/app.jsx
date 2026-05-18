import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Languages,
  Sparkles,
  Menu,
  X,
  ScrollText,
  Globe2,
  ChevronRight,
  Compass,
  Feather,
  Heart,
  ArrowRightLeft,
  Mountain,
  Copy,
  Shapes,
  Leaf,
  SunMedium,
  Gem,
  MoonStar,
  Shield,
} from "lucide-react";

const alphabet = [
  { latin: "A / a", tifinagh: "ⴰ", name: "ya", sound: "a" },
  { latin: "B / b", tifinagh: "ⴱ", name: "yab", sound: "b" },
  { latin: "V / v", tifinagh: "ⴲ", name: "yabh", sound: "v" },
  { latin: "G / g", tifinagh: "ⴳ", name: "yag", sound: "g" },
  { latin: "GH / gh", tifinagh: "ⴴ", name: "yagh", sound: "gh" },
  { latin: "J / j", tifinagh: "ⴵ", name: "yaj", sound: "j" },
  { latin: "D / d", tifinagh: "ⴷ", name: "yad", sound: "d" },
  { latin: "DH / dh", tifinagh: "ⴸ", name: "yadh", sound: "dh" },
  { latin: "Ḍ / ḍ", tifinagh: "ⴹ", name: "yaḍ", sound: "ḍ" },
  { latin: "ḌH / ḍh", tifinagh: "ⴺ", name: "yaḍh", sound: "ḍh" },
  { latin: "E / e", tifinagh: "ⴻ", name: "ye", sound: "e" },
  { latin: "F / f", tifinagh: "ⴼ", name: "yaf", sound: "f" },
  { latin: "K / k", tifinagh: "ⴽ", name: "yak", sound: "k" },
  { latin: "Q / q", tifinagh: "ⵇ", name: "yaq", sound: "q" },
  { latin: "L / l", tifinagh: "ⵍ", name: "yal", sound: "l" },
  { latin: "M / m", tifinagh: "ⵎ", name: "yam", sound: "m" },
  { latin: "N / n", tifinagh: "ⵏ", name: "yan", sound: "n" },
  { latin: "P / p", tifinagh: "ⵒ", name: "yap", sound: "p" },
  { latin: "R / r", tifinagh: "ⵔ", name: "yar", sound: "r" },
  { latin: "RR / rr", tifinagh: "ⵕ", name: "yarr", sound: "rr" },
  { latin: "S / s", tifinagh: "ⵙ", name: "yas", sound: "s" },
  { latin: "SH / sh", tifinagh: "ⵛ", name: "yach", sound: "sh" },
  { latin: "T / t", tifinagh: "ⵜ", name: "yat", sound: "t" },
  { latin: "U / u", tifinagh: "ⵓ", name: "yu", sound: "u" },
  { latin: "V / v", tifinagh: "ⵠ", name: "yav", sound: "v" },
  { latin: "W / w", tifinagh: "ⵡ", name: "yaw", sound: "w" },
  { latin: "X / x", tifinagh: "ⵅ", name: "yakh", sound: "kh" },
  { latin: "Y / y", tifinagh: "ⵢ", name: "yay", sound: "y" },
  { latin: "Z / z", tifinagh: "ⵣ", name: "yaz", sound: "z" },
  { latin: "Ẓ / ẓ", tifinagh: "ⵥ", name: "yazh", sound: "ẓ" },
  { latin: "H / h", tifinagh: "ⵀ", name: "yah", sound: "h" },
  { latin: "Ḥ / ḥ", tifinagh: "ⵃ", name: "yaḥ", sound: "ḥ" },
];

const baseDictionary = [
  { tifinagh: "ⴰⵣⵓⵍ", latin: "azul", meaning: "hello / peace" },
  { tifinagh: "ⵜⴰⵎⴰⵣⵉⵖⵜ", latin: "tamazight", meaning: "the Amazigh language" },
  { tifinagh: "ⴰⵎⴰⵣⵉⵖ", latin: "amazigh", meaning: "free person" },
  { tifinagh: "ⴰⵣⵍⴰ", latin: "azla", meaning: "sun" },
  { tifinagh: "ⴰⵢⵢⵓⵔ", latin: "ayyur", meaning: "moon" },
  { tifinagh: "ⴰⴹⵔⴰⵔ", latin: "aḍrar", meaning: "mountain" },
  { tifinagh: "ⴰⵎⴰⵏ", latin: "aman", meaning: "water" },
  { tifinagh: "ⴰⴳⴳⴰⵣ", latin: "aggaz", meaning: "road / path" },
  { tifinagh: "ⴰⴼⵓⵙ", latin: "afus", meaning: "hand" },
  { tifinagh: "ⴰⴳⴰⴷⵉⵔ", latin: "agadir", meaning: "wall / fort" },
  { tifinagh: "ⴰⵖⵔⵎ", latin: "aɣrem", meaning: "village / town" },
  { tifinagh: "ⵜⴰⴼⵓⴽⵜ", latin: "tafukt", meaning: "sun" },
  { tifinagh: "ⴰⵙⵙ", latin: "ass", meaning: "day" },
  { tifinagh: "ⴰⴼⵔⵉ", latin: "afri", meaning: "joy" },
  { tifinagh: "ⴰⴼⵙⵙⵓ", latin: "afssu", meaning: "quiet" },
  { tifinagh: "ⴰⵎⴳⵔ", latin: "amgr", meaning: "friend" },
  { tifinagh: "ⴰⵔⵔⴰⵣ", latin: "arraz", meaning: "journey" },
  { tifinagh: "ⴰⴼⴽⴰ", latin: "afka", meaning: "book" },
  { tifinagh: "ⴰⵙⴰⵔ", latin: "asar", meaning: "river" },
  { tifinagh: "ⴰⴹⵉⴼ", latin: "aḍif", meaning: "bird" },
  { tifinagh: "ⴰⵣⵎⴻⵔ", latin: "azmer", meaning: "strength" },
  { tifinagh: "ⴰⵖⴰⵢⵓⵍ", latin: "aɣayul", meaning: "donkey" },
  { tifinagh: "ⵜⴰⵖⵔⴼⵜ", latin: "taɣraft", meaning: "city" },
  { tifinagh: "ⵜⴰⴷⴰⵎⵜ", latin: "tadamt", meaning: "school" },
  { tifinagh: "ⵜⴰⴼⵓⵙⵜ", latin: "tafust", meaning: "little hand" },
  { tifinagh: "ⵉⵣⵣⵉ", latin: "izzi", meaning: "goat" },
  { tifinagh: "ⴰⵙⴼⴰⵔ", latin: "asfar", meaning: "travel" },
  { tifinagh: "ⴰⵍⵍⴰⵙ", latin: "allas", meaning: "nest" },
  { tifinagh: "ⴰⵣⵣⵓ", latin: "azzu", meaning: "near" },
  { tifinagh: "ⴰⵔⴻⴳ", latin: "areg", meaning: "light" },
  { tifinagh: "ⴰⴷⵔⴻⵣ", latin: "adrez", meaning: "to climb" },
  { tifinagh: "ⵜⴰⴼⵓⵔⴽⴰ", latin: "tafurka", meaning: "table" },
  { tifinagh: "ⴰⴼⵓⵍⴽⵉ", latin: "afulki", meaning: "beautiful" },
  { tifinagh: "ⵜⴰⴱⴰⵔⴻⵍⵜ", latin: "tabarelt", meaning: "bell" },
  { tifinagh: "ⴰⴳⵎⵉ", latin: "agmi", meaning: "today" },
  { tifinagh: "ⴰⵣⴳⴰⵏ", latin: "azgan", meaning: "heart" },
  { tifinagh: "ⵜⴰⴼⵓⵛⵜ", latin: "tafusht", meaning: "small hand" },
  { tifinagh: "ⴰⵎⴰⵏⵓ", latin: "amanu", meaning: "rain" },
  { tifinagh: "ⴰⴷⴰⵔ", latin: "adar", meaning: "below / under" },
  { tifinagh: "ⴰⴼⵓⴽ", latin: "afuk", meaning: "light / brightness" },
  { tifinagh: "ⵜⴰⵎⴰ", latin: "tama", meaning: "side / edge" },
  { tifinagh: "ⵉⴼⵔⵉ", latin: "ifri", meaning: "cave" },
  { tifinagh: "ⵜⵉⵙⵎⵉ", latin: "tismi", meaning: "name" },
  { tifinagh: "ⴰⴳⵔⴰⵎ", latin: "agram", meaning: "sentence / line" },
  { tifinagh: "ⴰⵙⵓⴼ", latin: "asuf", meaning: "dream" },
  { tifinagh: "ⴰⵣⵓⵔ", latin: "azur", meaning: "blue" },
  { tifinagh: "ⵓⵔⴰ", latin: "ura", meaning: "now" },
  { tifinagh: "ⵜⵓⴼⵜ", latin: "tuft", meaning: "flower" },
  { tifinagh: "ⴰⵔⵔⴰ", latin: "arra", meaning: "fire" },
  { tifinagh: "ⴰⵣⵎⴰⵣ", latin: "azmaz", meaning: "moment" },
  { tifinagh: "ⵎⴰⴷⴰ", latin: "mada", meaning: "why" },
  { tifinagh: "ⵎⴰⵏⴰ", latin: "mana", meaning: "what" },
  { tifinagh: "ⴰⵎⴰⵔ", latin: "amar", meaning: "work" },
  { tifinagh: "ⴰⵙⵓⵍ", latin: "asul", meaning: "foundation" },
];

const lessons = [
  {
    title: "Alphabet first",
    text: "Learn Tifinagh signs in small groups and memorize them with shape and sound.",
    icon: Feather,
  },
  {
    title: "Read real words",
    text: "Practice greetings, nature words, family terms, and everyday vocabulary.",
    icon: BookOpen,
  },
  {
    title: "Translate sequences",
    text: "Convert short Latin text into Tifinagh and back for fast practice.",
    icon: ArrowRightLeft,
  },
  {
    title: "Carry the culture",
    text: "Keep Amazigh identity visible through symbols, colors, and heritage-inspired layout.",
    icon: Heart,
  },
];

const culturalTiles = [
  { title: "ⵣ Amazigh mark", text: "Identity, freedom, and continuity.", icon: Shield },
  { title: "Desert and mountain", text: "Warm earth tones and strong contrast.", icon: Mountain },
  { title: "Textile geometry", text: "Repeated patterns, cards, and borders.", icon: Shapes },
  { title: "Sun and moon", text: "Balanced day-night learning rhythm.", icon: SunMedium },
  { title: "Leaf and life", text: "Growth, memory, and language preservation.", icon: Leaf },
  { title: "Gem and craft", text: "A polished, ornamental learning space.", icon: Gem },
];

const translitPairs = [
  ["tch", "ⵛ"],
  ["sh", "ⵛ"],
  ["ch", "ⵛ"],
  ["kh", "ⵅ"],
  ["gh", "ⴴ"],
  ["rr", "ⵕ"],
  ["ll", "ⵍ"],
  ["zz", "ⵥ"],
  ["dh", "ⴸ"],
  ["ḥ", "ⵃ"],
  ["ẓ", "ⵥ"],
  ["a", "ⴰ"],
  ["b", "ⴱ"],
  ["c", "ⵛ"],
  ["d", "ⴷ"],
  ["e", "ⴻ"],
  ["f", "ⴼ"],
  ["g", "ⴳ"],
  ["h", "ⵀ"],
  ["i", "ⵉ"],
  ["j", "ⴵ"],
  ["k", "ⴽ"],
  ["l", "ⵍ"],
  ["m", "ⵎ"],
  ["n", "ⵏ"],
  ["o", "ⵓ"],
  ["p", "ⵒ"],
  ["q", "ⵇ"],
  ["r", "ⵔ"],
  ["s", "ⵙ"],
  ["t", "ⵜ"],
  ["u", "ⵓ"],
  ["v", "ⵠ"],
  ["w", "ⵡ"],
  ["x", "ⵅ"],
  ["y", "ⵢ"],
  ["z", "ⵣ"],
  ["-", "-"],
  ["'", "'"],
  [",", ","],
  [".", "."],
  ["!", "!"],
  ["?", "?"],
  [" ", " "],
];

const reverseMap = {
  "ⴰ": "a",
  "ⴱ": "b",
  "ⴲ": "v",
  "ⴳ": "g",
  "ⴴ": "gh",
  "ⴵ": "j",
  "ⴷ": "d",
  "ⴸ": "dh",
  "ⴹ": "ḍ",
  "ⴺ": "ḍh",
  "ⴻ": "e",
  "ⴼ": "f",
  "ⴽ": "k",
  "ⵇ": "q",
  "ⵉ": "i",
  "ⵊ": "j",
  "ⵍ": "l",
  "ⵎ": "m",
  "ⵏ": "n",
  "ⵒ": "p",
  "ⵔ": "r",
  "ⵕ": "rr",
  "ⵙ": "s",
  "ⵛ": "sh",
  "ⵜ": "t",
  "ⵓ": "u",
  "ⵠ": "v",
  "ⵡ": "w",
  "ⵢ": "y",
  "ⵣ": "z",
  "ⵥ": "ẓ",
  "ⵀ": "h",
  "ⵃ": "ḥ",
  "ⵅ": "kh",
};

function transliterateToTifinagh(text) {
  let out = text.toLowerCase();
  for (const [latin, tif] of translitPairs) out = out.split(latin).join(tif);
  return out;
}

function transliterateToLatin(text) {
  return [...text].map((ch) => reverseMap[ch] ?? ch).join("");
}

function App() {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [translatorInput, setTranslatorInput] = useState("Azul, tamazight!");
  const [mode, setMode] = useState("latin-to-tifinagh");
  const [alphabetQuery, setAlphabetQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    const saved = localStorage.getItem("hayati-theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("hayati-theme", theme);
  }, [theme]);

  const filteredDictionary = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return baseDictionary;
    return baseDictionary.filter(
      (item) =>
        item.tifinagh.toLowerCase().includes(q) ||
        item.latin.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
    );
  }, [search]);

  const filteredAlphabet = useMemo(() => {
    const q = alphabetQuery.trim().toLowerCase();
    if (!q) return alphabet;
    return alphabet.filter(
      (item) =>
        item.tifinagh.toLowerCase().includes(q) ||
        item.latin.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.sound.toLowerCase().includes(q)
    );
  }, [alphabetQuery]);

  const translated =
    mode === "latin-to-tifinagh"
      ? transliterateToTifinagh(translatorInput)
      : transliterateToLatin(translatorInput);

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(translated);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const shellBg = isDark
    ? "bg-[#0d0f0e] text-[#f3ede5]"
    : "bg-[#f6f1e7] text-[#1f1a16]";
  const panel = isDark
    ? "border-white/10 bg-[#171a18]/85"
    : "border-black/5 bg-white/80";
  const softPanel = isDark
    ? "border-white/8 bg-[#1e211f]"
    : "border-black/5 bg-[#fdfaf5]";
  const mutedText = isDark ? "text-[#cfc3b5]" : "text-[#5c4d41]";
  const mutedText2 = isDark ? "text-[#b9ab9a]" : "text-[#6d6258]";
  const border = isDark ? "border-white/10" : "border-black/5";
  const inputClass = isDark
    ? "w-full rounded-2xl border border-white/10 bg-[#121514] py-3 pl-11 pr-4 text-[#f3ede5] outline-none placeholder:text-[#8f8375]"
    : "w-full rounded-2xl border border-black/10 bg-white/80 py-3 pl-11 pr-4 outline-none placeholder:text-[#9a8f84]";

  return (
    <div className={`${shellBg} min-h-screen`}>
      <div
        className={
          isDark
            ? "absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(208,157,76,0.14),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(30,111,99,0.18),_transparent_26%),linear-gradient(180deg,#101312_0%,#0d0f0e_52%,#141716_100%)]"
            : "absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(208,157,76,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(30,111,99,0.18),_transparent_28%),linear-gradient(180deg,#f9f4eb_0%,#f4eadb_55%,#efe3cf_100%)]"
        }
      />

      <header className={`sticky top-0 z-40 border-b ${border} ${isDark ? "bg-[#0d0f0e]/80" : "bg-[#f6f1e7]/80"} backdrop-blur-xl`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div
              className={`grid h-12 w-12 place-items-center rounded-2xl ${
                isDark ? "bg-[#e6d2a8] text-[#111]" : "bg-[#1e6f63] text-white"
              } shadow-lg ${isDark ? "shadow-[#e6d2a8]/15" : "shadow-[#1e6f63]/25"}`}
            >
              <span className="text-2xl font-black leading-none">ⵣ</span>
            </div>
            <div>
              <p className={`text-xs uppercase tracking-[0.35em] ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>
                Hayati
              </p>
              <h1 className="text-xl font-semibold">Tifinagh Companion</h1>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#alphabet" className={`text-sm font-medium ${isDark ? "text-[#ddd2c2]" : "text-[#4b3c31]"}`}>
              Alphabet
            </a>
            <a href="#dictionary" className={`text-sm font-medium ${isDark ? "text-[#ddd2c2]" : "text-[#4b3c31]"}`}>
              Dictionary
            </a>
            <a href="#translator" className={`text-sm font-medium ${isDark ? "text-[#ddd2c2]" : "text-[#4b3c31]"}`}>
              Translator
            </a>
            <a href="#culture" className={`text-sm font-medium ${isDark ? "text-[#ddd2c2]" : "text-[#4b3c31]"}`}>
              Culture
            </a>
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                isDark ? "bg-white/10 text-white" : "bg-[#f2ebe1] text-[#4b3c31]"
              }`}
            >
              {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
              {isDark ? "Light" : "Dark"}
            </button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`rounded-2xl border ${border} ${isDark ? "bg-white/8" : "bg-white/70"} p-3`}
              aria-label="Toggle theme"
            >
              {isDark ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
            </button>
            <button
              className={`inline-flex items-center justify-center rounded-2xl border ${border} ${
                isDark ? "bg-white/8" : "bg-white/70"
              } p-3`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={`border-t ${border} ${isDark ? "bg-[#121513]/90" : "bg-white/75"} px-4 py-4 md:hidden`}>
            <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm font-medium">
              <a href="#alphabet" onClick={() => setMenuOpen(false)}>
                Alphabet
              </a>
              <a href="#dictionary" onClick={() => setMenuOpen(false)}>
                Dictionary
              </a>
              <a href="#translator" onClick={() => setMenuOpen(false)}>
                Translator
              </a>
              <a href="#culture" onClick={() => setMenuOpen(false)}>
                Culture
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <div
              className={`mb-5 inline-flex w-fit items-center gap-2 rounded-full border ${
                isDark ? "border-[#e6d2a8]/20 bg-white/6 text-[#e6d2a8]" : "border-[#1e6f63]/15 bg-white/70 text-[#1e6f63]"
              } px-4 py-2 text-sm shadow-sm`}
            >
              <Sparkles className="h-4 w-4" />
              Learn Tifinagh with elegance and clarity
            </div>
            <h2 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
              Hayati builds a full path from first letters to real words.
            </h2>
            <p className={`mt-5 max-w-xl text-lg leading-8 ${mutedText}`}>
              A responsive learning website for the Amazigh script, with alphabet practice, a growing dictionary, and a built-in sequence translator. Designed to feel cultural, modern, and easy to use.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#alphabet"
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-medium ${
                  isDark ? "bg-[#e6d2a8] text-[#131313]" : "bg-[#1e6f63] text-white"
                } shadow-lg ${isDark ? "shadow-[#e6d2a8]/15" : "shadow-[#1e6f63]/20"}`}
              >
                Start learning <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#translator"
                className={`inline-flex items-center gap-2 rounded-2xl border ${border} ${
                  isDark ? "bg-white/6 text-white" : "bg-white/70 text-[#1f1a16]"
                } px-5 py-3 font-medium shadow-sm`}
              >
                Try translator <Languages className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Offline core", "No visible API"],
                ["Responsive", "Mobile to desktop"],
                ["Culture-first", "Amazigh identity"],
              ].map(([title, value]) => (
                <div
                  key={title}
                  className={`rounded-3xl border ${border} ${isDark ? "bg-white/6" : "bg-white/70"} p-4 shadow-sm backdrop-blur`}
                >
                  <p className={`text-sm ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>{title}</p>
                  <p className="mt-1 font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-6 h-24 w-24 rounded-full bg-[#d09d4c]/20 blur-2xl" />
            <div className="absolute right-2 top-24 h-28 w-28 rounded-full bg-[#1e6f63]/18 blur-2xl" />
            <div className={`relative overflow-hidden rounded-[2rem] border ${border} ${panel} p-6 shadow-2xl shadow-black/5 backdrop-blur-xl`}>
              <div className={`mb-5 rounded-3xl border ${border} ${isDark ? "bg-[#121513]" : "bg-[#f9f3e8]"} p-4`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className={`text-xs uppercase tracking-[0.35em] ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>Amazigh motif</p>
                    <p className={`mt-1 text-4xl font-semibold ${isDark ? "text-[#e6d2a8]" : "text-[#1e6f63]"}`}>ⵣ</p>
                  </div>
                  <div className={`rounded-2xl px-4 py-2 text-sm ${isDark ? "bg-white/8 text-white" : "bg-[#1f1a16] text-white"}`}>
                    Hayati
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-6 gap-2 text-center text-sm text-[#7d5b2f]">
                  {["ⵣ", "ⴰ", "ⵣ", "ⵎ", "ⴰ", "ⵖ"].map((m, i) => (
                    <div
                      key={i}
                      className={`rounded-2xl py-2 font-semibold ${isDark ? "bg-white/6 text-[#d7c6af]" : "bg-white/80 shadow-sm"}`}
                    >
                      {m}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {lessons.map((item) => (
                  <div key={item.title} className={`rounded-3xl border ${border} ${softPanel} p-5`}>
                    <item.icon className={`h-5 w-5 ${isDark ? "text-[#e6d2a8]" : "text-[#1e6f63]"}`} />
                    <h3 className="mt-3 font-semibold">{item.title}</h3>
                    <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{item.text}</p>
                  </div>
                ))}
              </div>

              <div className={`mt-5 rounded-3xl p-5 text-white ${isDark ? "bg-[#101312]" : "bg-[#1f1a16]"}`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Featured word</p>
                    <h3 className="mt-1 text-2xl font-semibold">ⴰⵣⵓⵍ</h3>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-3">
                    <Globe2 className="h-6 w-6" />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/75">Latin: azul — Meaning: hello / peace</p>
              </div>
            </div>
          </div>
        </section>

        <section id="alphabet" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={`text-sm uppercase tracking-[0.35em] ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>
                Alphabet
              </p>
              <h2 className="mt-2 text-3xl font-semibold">Tifinagh letters explorer</h2>
            </div>
            <div className="relative w-full max-w-md">
              <Search
                className={`absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isDark ? "text-[#9f9385]" : "text-[#7d7267]"
                }`}
              />
              <input
                value={alphabetQuery}
                onChange={(e) => setAlphabetQuery(e.target.value)}
                placeholder="Search a letter, sound, or name"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {filteredAlphabet.map((item) => (
              <div
                key={item.tifinagh}
                className={`rounded-3xl border ${border} ${panel} p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`text-sm ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>{item.latin}</p>
                    <p className={`mt-1 text-sm ${mutedText2}`}>{item.name}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      isDark ? "bg-white/8 text-[#e6d2a8]" : "bg-[#1e6f63]/10 text-[#1e6f63]"
                    }`}
                  >
                    {item.sound}
                  </span>
                </div>
                <div
                  className={`mt-5 grid h-24 place-items-center rounded-3xl ${
                    isDark ? "bg-[#121513] text-[#f2e7cf]" : "bg-[#f7f1e7] text-[#1f1a16]"
                  } text-5xl font-semibold`}
                >
                  {item.tifinagh}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="dictionary" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={`text-sm uppercase tracking-[0.35em] ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>
                Dictionary
              </p>
              <h2 className="mt-2 text-3xl font-semibold">Searchable word bank</h2>
            </div>
            <div className="relative w-full max-w-md">
              <Search
                className={`absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isDark ? "text-[#9f9385]" : "text-[#7d7267]"
                }`}
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Tifinagh, Latin, or meaning"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {filteredDictionary.map((item) => (
              <div key={item.tifinagh} className={`rounded-3xl border ${border} ${panel} p-5 shadow-sm`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-3xl font-semibold tracking-wide">{item.tifinagh}</p>
                    <p className={`mt-2 text-lg font-medium ${isDark ? "text-[#e6d2a8]" : "text-[#1e6f63]"}`}>
                      {item.latin}
                    </p>
                  </div>
                  <div className={`rounded-2xl p-3 ${isDark ? "bg-white/8 text-white" : "bg-[#1f1a16] text-white"}`}>
                    <ScrollText className="h-5 w-5" />
                  </div>
                </div>
                <p className={`mt-4 text-sm leading-6 ${mutedText}`}>{item.meaning}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="translator" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className={`rounded-[2rem] border ${border} ${panel} p-6 shadow-sm`}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className={`text-sm uppercase tracking-[0.35em] ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>
                    Translator
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold">Sequence translator</h2>
                </div>
                <div className={`rounded-2xl p-3 ${isDark ? "bg-white/8 text-[#e6d2a8]" : "bg-[#1e6f63]/10 text-[#1e6f63]"}`}>
                  <ArrowRightLeft className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => setMode("latin-to-tifinagh")}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    mode === "latin-to-tifinagh"
                      ? isDark
                        ? "bg-[#e6d2a8] text-[#131313]"
                        : "bg-[#1e6f63] text-white"
                      : isDark
                        ? "bg-white/8 text-white"
                        : "bg-[#f2ebe1] text-[#4b3c31]"
                  }`}
                >
                  Latin to Tifinagh
                </button>
                <button
                  onClick={() => setMode("tifinagh-to-latin")}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    mode === "tifinagh-to-latin"
                      ? isDark
                        ? "bg-[#e6d2a8] text-[#131313]"
                        : "bg-[#1e6f63] text-white"
                      : isDark
                        ? "bg-white/8 text-white"
                        : "bg-[#f2ebe1] text-[#4b3c31]"
                  }`}
                >
                  Tifinagh to Latin
                </button>
              </div>

              <textarea
                value={translatorInput}
                onChange={(e) => setTranslatorInput(e.target.value)}
                className={`mt-5 min-h-40 w-full rounded-3xl border ${border} ${
                  isDark ? "bg-[#101312] text-[#f3ede5] placeholder:text-[#8f8375]" : "bg-[#fdfaf5]"
                } p-4 text-base outline-none`}
                placeholder={mode === "latin-to-tifinagh" ? "Type Latin text here" : "Type Tifinagh text here"}
              />

              <div className={`mt-4 text-sm ${mutedText2}`}>
                Uses a greedy pass so common sound sequences are converted before single letters.
              </div>
            </div>

            <div className={`rounded-[2rem] border ${isDark ? "border-white/10 bg-[#101312]" : "border-black/5 bg-[#1f1a16]"} p-6 text-white shadow-sm`}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-white/75">
                  <Languages className="h-4 w-4" />
                  Output
                </div>
                <button
                  onClick={copyResult}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/15"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="mt-5 min-h-32 rounded-3xl bg-white/10 p-5 text-3xl leading-relaxed tracking-wide">
                {translated || "..."}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/55">Rule set</p>
                  <p className="mt-2 text-sm text-white/80">Character-based mapping with digraph support.</p>
                </div>
                <div className="rounded-3xl bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/55">Use case</p>
                  <p className="mt-2 text-sm text-white/80">Fast learning, practice, and quick conversions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="culture" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className={`rounded-[2rem] border ${border} ${isDark ? "bg-gradient-to-br from-[#171a18] to-[#101312]" : "bg-gradient-to-br from-[#ffffff]/90 to-[#f5ebdb]/90"} p-8 shadow-sm`}>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <p className={`text-sm uppercase tracking-[0.35em] ${isDark ? "text-[#d3b06c]" : "text-[#7d5b2f]"}`}>Culture</p>
                <h2 className="mt-2 text-3xl font-semibold">Built to feel Amazigh</h2>
                <p className={`mt-4 max-w-2xl text-base leading-8 ${mutedText}`}>
                  The interface uses earth colors, carved-card layouts, symbolic accents, and a visible ⵣ motif so the culture is not hidden behind generic design. The site stays clean, elegant, and fully responsive on phones, tablets, and desktops.
                </p>
              </div>
              <div className={`rounded-3xl p-6 text-white ${isDark ? "bg-[#e6d2a8] text-[#131313]" : "bg-[#1e6f63]"}`}>
                <Compass className="h-6 w-6" />
                <p className="mt-4 text-lg font-semibold">Amazigh design layer</p>
                <p className={`mt-3 text-sm leading-6 ${isDark ? "text-[#272320]" : "text-white/80"}`}>
                  Cultural presence is carried through symbols, texture, color, and layout rather than a decorative note.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {culturalTiles.map((tile) => (
                <div key={tile.title} className={`rounded-3xl border ${border} ${panel} p-5 shadow-sm`}>
                  <tile.icon className={`h-5 w-5 ${isDark ? "text-[#e6d2a8]" : "text-[#1e6f63]"}`} />
                  <h3 className="mt-3 font-semibold">{tile.title}</h3>
                  <p className={`mt-2 text-sm leading-6 ${mutedText}`}>{tile.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-16">
          <div className={`rounded-[2rem] border ${isDark ? "border-white/10 bg-[#101312]" : "border-black/5 bg-[#1f1a16]"} p-8 text-white shadow-sm`}>
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/55">Learning path</p>
                <p className="mt-3 text-lg font-semibold">Alphabet</p>
                <p className="mt-2 text-sm text-white/75">Words</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/55">Learning path</p>
                <p className="mt-3 text-lg font-semibold">Dictionary</p>
                <p className="mt-2 text-sm text-white/75">Transliteration</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/55">Learning path</p>
                <p className="mt-3 text-lg font-semibold">Culture</p>
                <p className="mt-2 text-sm text-white/75">Daily practice</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;