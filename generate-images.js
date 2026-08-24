const fs = require("fs");
const path = require("path");

const gods = {
  indra: { color: "#4FC3F7", accent: "#FFD54F", symbol: "⚡", label: "Indra" },
  varun: { color: "#0288D1", accent: "#B3E5FC", symbol: "🌊", label: "Varun" },
  krishna: { color: "#5C6BC0", accent: "#FFD54F", symbol: "🪈", label: "Krishna" },
  durga: { color: "#E53935", accent: "#FFD54F", symbol: "🦁", label: "Durga" },
  kali: { color: "#4527A0", accent: "#FF7043", symbol: "🔥", label: "Kali" },
  shani: { color: "#37474F", accent: "#90A4AE", symbol: "🪐", label: "Shani" },
  yama: { color: "#6D4C41", accent: "#FFAB91", symbol: "⚖️", label: "Yama" },
  kuber: { color: "#F9A825", accent: "#FFF176", symbol: "💰", label: "Kuber" },
  ganesh: { color: "#FF7043", accent: "#FFD54F", symbol: "🐘", label: "Ganesh" },
  surya: { color: "#FF9800", accent: "#FFF176", symbol: "☀️", label: "Surya" },
  agni: { color: "#E65100", accent: "#FFAB40", symbol: "🪔", label: "Agni" },
  vishnu: { color: "#1565C0", accent: "#FFD54F", symbol: "🪷", label: "Vishnu" },
  brahma: { color: "#FFB300", accent: "#FFF8E1", symbol: "📖", label: "Brahma" },
  shiva: { color: "#5E35B1", accent: "#B39DDB", symbol: "🔱", label: "Shiva" },
  parvati: { color: "#EC407A", accent: "#F8BBD0", symbol: "🌸", label: "Parvati" },
  lakshmi: { color: "#FFB300", accent: "#FFF59D", symbol: "🪷", label: "Lakshmi" },
  bhumi: { color: "#43A047", accent: "#A5D6A7", symbol: "🌍", label: "Bhumi" },
  vishwakarma: { color: "#78909C", accent: "#FFCC80", symbol: "🔨", label: "Vishwakarma" },
  hanuman: { color: "#FF5722", accent: "#FFCCBC", symbol: "🐒", label: "Hanuman" },
  vayu: { color: "#80DEEA", accent: "#E0F7FA", symbol: "💨", label: "Vayu" },
  chandra: { color: "#7986CB", accent: "#E8EAF6", symbol: "🌙", label: "Chandra" },
  saraswati: { color: "#FFFFFF", accent: "#FFD54F", symbol: "🦢", label: "Saraswati" },
  raam: { color: "#00897B", accent: "#FFD54F", symbol: "🏹", label: "Raam" }
};

function svgForGod(key, { color, accent, symbol, label }) {
  const bg = key === "saraswati" ? "#E3F2FD" : color;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${label}">
  <defs>
    <radialGradient id="g-${key}" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${accent}"/>
      <stop offset="100%" stop-color="${bg}"/>
    </radialGradient>
  </defs>
  <rect width="400" height="400" fill="url(#g-${key})"/>
  <circle cx="200" cy="200" r="150" fill="white" opacity="0.25"/>
  <circle cx="200" cy="200" r="120" fill="white" opacity="0.35"/>
  <text x="200" y="230" text-anchor="middle" font-size="100">${symbol}</text>
  <text x="200" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="bold" fill="#4A148C">${label}</text>
  <circle cx="200" cy="200" r="185" fill="none" stroke="#FFD700" stroke-width="8"/>
</svg>`;
}

const dir = path.join(__dirname, "images");
Object.entries(gods).forEach(([key, data]) => {
  fs.writeFileSync(path.join(dir, `${key}.svg`), svgForGod(key, data));
});

console.log("Generated", Object.keys(gods).length, "god images.");
