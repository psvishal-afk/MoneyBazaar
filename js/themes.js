const fontOptions = [
  { name: "Jakarta + Inter", heading: "'Plus Jakarta Sans', sans-serif", body: "'Inter', sans-serif" },
  { name: "Poppins Modern", heading: "'Poppins', sans-serif", body: "'Poppins', sans-serif" },
  { name: "Montserrat Bold", heading: "'Montserrat', sans-serif", body: "'DM Sans', sans-serif" },
  { name: "Playfair Luxury", heading: "'Playfair Display', serif", body: "'Plus Jakarta Sans', sans-serif" },
  { name: "Space FinTech", heading: "'Space Grotesk', sans-serif", body: "'Inter', sans-serif" },
  { name: "DM Clean", heading: "'DM Sans', sans-serif", body: "'DM Sans', sans-serif" }
];

const themes25 = [
  { name: "01. Royal FinTech Blue", group: "Flagship", page: "#f4f7fb", surface: "#ffffff", alt: "#eef4ff", primary: "#0065ff", dark: "#0049b7", sec: "#00b894", acc: "#ff9f1c", text: "#0f172a", muted: "#475569", border: "#dbeafe" },
  { name: "02. Sovereign Emerald & Gold", group: "Flagship", page: "#f3faf7", surface: "#ffffff", alt: "#e6f6ef", primary: "#047857", dark: "#064e3b", sec: "#d97706", acc: "#fbbf24", text: "#062c22", muted: "#3f6257", border: "#a7f3d0" },
  { name: "03. Imperial Indigo & Coral", group: "Flagship", page: "#f6f5ff", surface: "#ffffff", alt: "#ede9fe", primary: "#4f46e5", dark: "#312e81", sec: "#f43f5e", acc: "#fb923c", text: "#1e1b4b", muted: "#4c4975", border: "#ddd6fe" },
  { name: "04. Midnight Obsidian Gold", group: "Flagship Dark", page: "#0b0f19", surface: "#131a2a", alt: "#1e293b", primary: "#f59e0b", dark: "#090d16", sec: "#10b981", acc: "#fbbf24", text: "#f8fafc", muted: "#94a3b8", border: "#334155" },
  { name: "05. Crimson Bull & Slate", group: "Flagship", page: "#fdf6f6", surface: "#ffffff", alt: "#fee2e2", primary: "#dc2626", dark: "#991b1b", sec: "#0f172a", acc: "#f59e0b", text: "#111827", muted: "#4b5563", border: "#fecaca" },
  { name: "06. Teal Wealth & Amber", group: "Flagship", page: "#f0fdfa", surface: "#ffffff", alt: "#ccfbf1", primary: "#0d9488", dark: "#115e59", sec: "#ea580c", acc: "#facc15", text: "#134e4a", muted: "#476c69", border: "#99f6e4" },
  { name: "07. Sapphire Trust", group: "Corporate", page: "#eff6ff", surface: "#ffffff", alt: "#dbeafe", primary: "#1d4ed8", dark: "#1e3a8a", sec: "#0284c7", acc: "#f97316", text: "#172554", muted: "#475569", border: "#bfdbfe" },
  { name: "08. Deep Navy Executive", group: "Corporate", page: "#f1f5f9", surface: "#ffffff", alt: "#e2e8f0", primary: "#0f172a", dark: "#020617", sec: "#2563eb", acc: "#eab308", text: "#0f172a", muted: "#475569", border: "#cbd5e1" },
  { name: "09. Mint Prosperity", group: "Wealth", page: "#f2fbf6", surface: "#ffffff", alt: "#dcfce7", primary: "#16a34a", dark: "#14532d", sec: "#0891b2", acc: "#f59e0b", text: "#052e16", muted: "#3f624c", border: "#bbf7d0" },
  { name: "10. Sunset Saffron", group: "Vibrant", page: "#fffaf3", surface: "#ffffff", alt: "#ffedd5", primary: "#ea580c", dark: "#9a3412", sec: "#0d9488", acc: "#facc15", text: "#431407", muted: "#7c523c", border: "#fed7aa" },
  { name: "11. Royal Amethyst", group: "Luxury", page: "#faf5ff", surface: "#ffffff", alt: "#f3e8ff", primary: "#7e22ce", dark: "#581c87", sec: "#db2777", acc: "#f59e0b", text: "#3b0764", muted: "#6b4c7a", border: "#e9d5ff" },
  { name: "12. Cyber Neon Dark", group: "Dark Mode", page: "#090d16", surface: "#111827", alt: "#1f2937", primary: "#38bdf8", dark: "#030712", sec: "#34d399", acc: "#f472b6", text: "#f9fafb", muted: "#9ca3af", border: "#374151" },
  { name: "13. Emerald Night Dark", group: "Dark Mode", page: "#061410", surface: "#0d241d", alt: "#15362c", primary: "#10b981", dark: "#040d0a", sec: "#fbbf24", acc: "#38bdf8", text: "#ecfdf5", muted: "#a7f3d0", border: "#1f4d3f" },
  { name: "14. Burgundy Heritage", group: "Classic", page: "#fdf4f6", surface: "#ffffff", alt: "#fce7f3", primary: "#9f1239", dark: "#881337", sec: "#b45309", acc: "#fbbf24", text: "#4c0519", muted: "#704250", border: "#fbcfe8" },
  { name: "15. Ocean Breeze", group: "Fresh", page: "#f0f9ff", surface: "#ffffff", alt: "#e0f2fe", primary: "#0284c7", dark: "#075985", sec: "#059669", acc: "#f59e0b", text: "#0c4a6e", muted: "#47697e", border: "#bae6fd" },
  { name: "16. Olive & Terracotta", group: "Earthy", page: "#f7f8f3", surface: "#ffffff", alt: "#ecfccb", primary: "#4d7c0f", dark: "#365314", sec: "#c2410c", acc: "#eab308", text: "#1a2e05", muted: "#52633c", border: "#d9f99d" },
  { name: "17. Graphite & Lime", group: "Modern", page: "#f4f4f5", surface: "#ffffff", alt: "#e4e4e7", primary: "#27272a", dark: "#18181b", sec: "#65a30d", acc: "#84cc16", text: "#18181b", muted: "#52525b", border: "#d4d4d8" },
  { name: "18. Rose Quartz FinTech", group: "Modern", page: "#fff1f2", surface: "#ffffff", alt: "#ffe4e6", primary: "#e11d48", dark: "#9f1239", sec: "#4f46e5", acc: "#f59e0b", text: "#4c0519", muted: "#7a4954", border: "#fecdd3" },
  { name: "19. Cobalt & Cyan", group: "Tech", page: "#eef2ff", surface: "#ffffff", alt: "#e0e7ff", primary: "#2563eb", dark: "#1e40af", sec: "#06b6d4", acc: "#f59e0b", text: "#1e1b4b", muted: "#475569", border: "#c7d2fe" },
  { name: "20. Warm Sand & Bronze", group: "Luxury", page: "#faf7f2", surface: "#ffffff", alt: "#f3ece1", primary: "#92400e", dark: "#78350f", sec: "#047857", acc: "#d97706", text: "#451a03", muted: "#785a46", border: "#e7d8c3" },
  { name: "21. Plum & Gold Dark", group: "Dark Mode", page: "#140b1e", surface: "#1f122e", alt: "#2d1b42", primary: "#c084fc", dark: "#0d0614", sec: "#fbbf24", acc: "#f472b6", text: "#faf5ff", muted: "#d8b4fe", border: "#442963" },
  { name: "22. Nordic Ice", group: "Minimal", page: "#f8fafc", surface: "#ffffff", alt: "#f1f5f9", primary: "#334155", dark: "#0f172a", sec: "#0ea5e9", acc: "#f59e0b", text: "#0f172a", muted: "#64748b", border: "#e2e8f0" },
  { name: "23. Marigold & Forest", group: "Indian Wealth", page: "#fffbeb", surface: "#ffffff", alt: "#fef3c7", primary: "#b45309", dark: "#78350f", sec: "#15803d", acc: "#f59e0b", text: "#451a03", muted: "#715338", border: "#fde68a" },
  { name: "24. Electric Violet", group: "Vibrant", page: "#f5f3ff", surface: "#ffffff", alt: "#ede9fe", primary: "#6d28d9", dark: "#4c1d95", sec: "#059669", acc: "#f97316", text: "#2e1065", muted: "#5b4b7a", border: "#ddd6fe" },
  { name: "25. Titanium Steel", group: "Corporate", page: "#f1f5f9", surface: "#ffffff", alt: "#e2e8f0", primary: "#0369a1", dark: "#0c4a6e", sec: "#0d9488", acc: "#eab308", text: "#0f172a", muted: "#475569", border: "#cbd5e1" }
];

let activeThemeIndex = parseInt(localStorage.getItem('mb_theme_idx') || '0', 10);
let activeFontIndex = parseInt(localStorage.getItem('mb_font_idx') || '0', 10);

function mountThemeDock() {
  const host = document.getElementById('sharedWidgets');
  if (!host) return;
  const dock = document.createElement('div');
  dock.className = 'theme-slider-dock';
  dock.innerHTML = `
    <button class="theme-toggle-tab" onclick="toggleThemeDrawer()">🎨 25 THEMES & FONTS</button>
    <aside class="theme-drawer" id="themeDrawer">
      <div class="drawer-header">
        <div>
          <h4>🎨 Money Bazaar Studio</h4>
          <span style="font-size:0.7rem; color:#cbd5e1;">80% Glass Overlay • Saved Automatically</span>
        </div>
        <button class="close-drawer" onclick="toggleThemeDrawer()">✕</button>
      </div>
      <span class="drawer-section-label">1. Typography Pairing (6 Styles)</span>
      <div class="font-grid" id="fontSelector"></div>
      <span class="drawer-section-label">2. Color Combination (25 Themes)</span>
      <div class="theme-grid-25" id="themeSelector"></div>
    </aside>
  `;
  host.appendChild(dock);
  renderThemeControls();
}

function renderThemeControls() {
  const fontContainer = document.getElementById('fontSelector');
  const themeContainer = document.getElementById('themeSelector');
  if (!fontContainer || !themeContainer) return;

  fontContainer.innerHTML = fontOptions.map((f, idx) => `
    <button class="font-chip ${idx === activeFontIndex ? 'active' : ''}" style="font-family:${f.heading}" onclick="applyFont(${idx})">${f.name}</button>
  `).join('');

  themeContainer.innerHTML = themes25.map((t, idx) => `
    <div class="theme-item ${idx === activeThemeIndex ? 'active' : ''}" onclick="applyTheme(${idx})">
      <div>
        <span class="theme-name">${t.name}</span>
        <span class="theme-sub">${t.group}</span>
      </div>
      <div class="swatch-dots">
        <i style="background:${t.primary}"></i>
        <i style="background:${t.sec}"></i>
        <i style="background:${t.acc}"></i>
        <i style="background:${t.page}"></i>
      </div>
    </div>
  `).join('');
}

function applyTheme(index) {
  activeThemeIndex = index;
  localStorage.setItem('mb_theme_idx', String(index));
  const t = themes25[index] || themes25[0];
  const root = document.documentElement.style;
  root.setProperty('--bg-page', t.page);
  root.setProperty('--bg-surface', t.surface);
  root.setProperty('--bg-surface-alt', t.alt);
  root.setProperty('--primary', t.primary);
  root.setProperty('--primary-dark', t.dark);
  root.setProperty('--secondary', t.sec);
  root.setProperty('--accent', t.acc);
  root.setProperty('--text-main', t.text);
  root.setProperty('--text-muted', t.muted);
  root.setProperty('--border-color', t.border);
  root.setProperty('--hero-grad-start', t.primary);
  root.setProperty('--hero-grad-end', t.sec);

  const label = document.getElementById('activeThemeLabel');
  if (label) label.textContent = `Active Theme: ${t.name}`;
  renderThemeControls();
}

function applyFont(index) {
  activeFontIndex = index;
  localStorage.setItem('mb_font_idx', String(index));
  const f = fontOptions[index] || fontOptions[0];
  document.documentElement.style.setProperty('--font-heading', f.heading);
  document.documentElement.style.setProperty('--font-body', f.body);
  renderThemeControls();
}

function toggleThemeDrawer() {
  const drawer = document.getElementById('themeDrawer');
  if (drawer) drawer.classList.toggle('open');
}

function runWealthCalc() {
  const monthly = parseFloat(document.getElementById('calcMonthly').value) || 5000;
  const years = parseInt(document.getElementById('calcYears').value, 10) || 25;
  const r = 0.14 / 12;
  const n = years * 12;
  const fv = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const crores = (fv / 10000000).toFixed(2);
  document.getElementById('calcOutput').value = `Est. Payout: ₹${crores} Crore`;
}

document.addEventListener('DOMContentLoaded', () => {
  mountThemeDock();
  applyTheme(activeThemeIndex);
  applyFont(activeFontIndex);
});
