// ============================================================================
// MONEY BAZAAR — PARTNER REVENUE, AFFILIATE CONFIG & ROLLBACK MANAGER (v4.0)
// Owner & Founder: Mr. Nilesh Mishra | Tagline: "Policies that make you rich and pays for you!"
// Developed & Maintained By: SANATANI V • NonChalant (https://vsofficial.vercel.app/index.html)
// ============================================================================

const MB_CONFIG_STORAGE_KEY = "mb_superstore_config_v4";

// Default Configuration (Instant Rollback Switch + Authentic Partner Portals + Tracking IDs)
const defaultPartnerConfig = {
  // ROLLBACK TOGGLE: Set enableFinancialSuperstore to false (or use UI toggle) to instantly hide v4 services and revert to v3!
  enableFinancialSuperstore: true,
  partnerIds: {
    pbConnectId: "MB-NILESH-PB2026",
    amfiArn: "ARN-MB-NILESH-2026",
    pospCode: "POSP-MB-2026",
    dematPartnerCode: "AP-MB-NILESH",
    goldPartnerCode: "GOLD-MB-2026",
    cryptoPartnerCode: "VDA-MB-2026",
    utmSource: "moneybazaar_nileshmishra"
  }
};

function getPartnerConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(MB_CONFIG_STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      return {
        enableFinancialSuperstore: saved.enableFinancialSuperstore !== undefined ? saved.enableFinancialSuperstore : true,
        partnerIds: { ...defaultPartnerConfig.partnerIds, ...(saved.partnerIds || {}) }
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(defaultPartnerConfig));
}

function savePartnerConfig(cfg) {
  localStorage.setItem(MB_CONFIG_STORAGE_KEY, JSON.stringify(cfg));
  applySuperstoreVisibility();
}

function toggleSuperstoreRollback(enableState) {
  const cfg = getPartnerConfig();
  cfg.enableFinancialSuperstore = enableState !== undefined ? enableState : !cfg.enableFinancialSuperstore;
  savePartnerConfig(cfg);
  // Owner partner & rollback controls are mounted exclusively inside Owner Dashboard (dashboard.html)
  renderFinancialSuperstore("all");
}

function buildTrackedUrl(baseUrl, partnerKey) {
  const cfg = getPartnerConfig();
  const refId = cfg.partnerIds[partnerKey] || cfg.partnerIds.pbConnectId;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}utm_source=${encodeURIComponent(cfg.partnerIds.utmSource)}&partner_ref=${encodeURIComponent(refId)}`;
}

// Complete Financial Superstore Catalog (7 Core Categories + Policybazaar Replicas)
const financialSuperstoreServices = [
  // 1. CREDIT CARDS AGAINST FD
  {
    id: "cc-fd-idfc",
    category: "cc-fd",
    categoryLabel: "Credit Card vs FD",
    icon: "💳",
    title: "IDFC FIRST WOW! Secured Credit Card (100% Approval vs FD)",
    provider: "IDFC FIRST Bank • Zero CIBIL Required",
    highlight: "Up to 100% of FD Limit • Zero Forex Markup • Lifetime Free",
    commissionNote: "Owner CPA: ₹1,200 – ₹1,800 per issued card",
    officialUrl: "https://www.idfcfirstbank.com/credit-card/wow",
    partnerKey: "pbConnectId",
    ctaText: "Apply Card Against FD →"
  },
  {
    id: "cc-fd-kotak",
    category: "cc-fd",
    categoryLabel: "Credit Card vs FD",
    icon: "💳",
    title: "Kotak 811 #DreamDifferent FD Credit Card",
    provider: "Kotak Mahindra Bank • Min FD ₹10,000",
    highlight: "90% Credit Limit • Earn 7.0% FD Interest + Reward Points",
    commissionNote: "Owner CPA: ₹950 – ₹1,500 per approved card",
    officialUrl: "https://www.kotak.com/en/personal-banking/cards/credit-cards/811-dream-different-credit-card.html",
    partnerKey: "pbConnectId",
    ctaText: "Apply Kotak FD Card →"
  },
  {
    id: "cc-fd-paisabazaar",
    category: "cc-fd",
    categoryLabel: "Credit Card vs FD",
    icon: "🏦",
    title: "Compare All Secured FD Credit Cards (SBM, ICICI, Axis)",
    provider: "Paisabazaar Secured Card Marketplace",
    highlight: "Instant Digital KYC • Boosts CIBIL Score in 60 Days",
    commissionNote: "Owner CPA: ₹800 – ₹2,500 per card disbursal",
    officialUrl: "https://www.paisabazaar.com/credit-card/secured-credit-card/",
    partnerKey: "pbConnectId",
    ctaText: "Compare All FD Cards →"
  },

  // 2A. OPEN FD & ORGANISED MONTHLY SAVINGS (RECURRING DEPOSIT / FLEXI-RD)
  {
    id: "fd-stable",
    category: "fd-rd",
    categoryLabel: "FD & Monthly RD",
    icon: "🏛️",
    title: "High-Yield Bank & Corporate Fixed Deposits (Up to 9.10% p.a.)",
    provider: "Stable Money • RBI-Regulated Banks & NBFCs (DICGC ₹5L Insured)",
    highlight: "Zero Bank Account Needed • Instant Video KYC • Senior Citizen +0.50%",
    commissionNote: "Owner Commission: 0.60% – 1.25% on booked FD",
    officialUrl: "https://stablemoney.in/",
    partnerKey: "pbConnectId",
    ctaText: "Book High-Yield FD →"
  },
  {
    id: "rd-monthly-vault",
    category: "fd-rd",
    categoryLabel: "FD & Monthly RD",
    icon: "📅",
    title: "Organised Monthly Savings — Recurring Deposit (RD) & Flexi-RD Vault",
    provider: "Bajaj Finance Systematic Deposit Plan (SDP) & Bank RD",
    highlight: "Auto-Debit Monthly ₹1,000+ • Guaranteed Fixed Interest • Zero Market Risk",
    commissionNote: "Owner Commission: 0.50% – 1.00% on SDP/RD deposits",
    officialUrl: "https://www.bajajfinserv.in/fixed-deposit",
    partnerKey: "pbConnectId",
    ctaText: "Start Monthly RD Vault →"
  },

  // 2B. SHARES TRADING, CRYPTO TRADING & SECOND INCOME VIA SIP
  {
    id: "shares-demat",
    category: "trading-sip",
    categoryLabel: "Shares, Crypto & 2nd Income",
    icon: "📈",
    title: "Shares Trading & Free Demat Account (NSE / BSE / F&O)",
    provider: "Angel One / Dhan / Zerodha Authorized Partner Desk",
    highlight: "₹0 AMC 1st Year • Zero Brokerage on Equity Delivery • Instant Algo Charts",
    commissionNote: "Owner Payout: ₹500/Demat + 30% Lifetime Brokerage Share",
    officialUrl: "https://www.angelone.in/open-demat-account",
    partnerKey: "dematPartnerCode",
    ctaText: "Open Free Demat & Trade →"
  },
  {
    id: "crypto-fiu",
    category: "trading-sip",
    categoryLabel: "Shares, Crypto & 2nd Income",
    icon: "🪙",
    title: "Crypto Trading & Coin SIP (FIU-IND Registered Indian Exchange)",
    provider: "CoinDCX / Mudrex • 100% FIU-IND Compliant & INR Bank Verified",
    highlight: "Start Bitcoin/Ethereum SIP from ₹500 • Instant INR Deposit & Withdrawal",
    commissionNote: "Owner Revenue Share: 30% – 50% of trading fees",
    officialUrl: "https://coindcx.com/",
    partnerKey: "cryptoPartnerCode",
    ctaText: "Trade Crypto Safely →"
  },
  {
    id: "second-income-swp",
    category: "trading-sip",
    categoryLabel: "Shares, Crypto & 2nd Income",
    icon: "💸",
    title: "Second Income Monthly SIP + SWP Engine (KBC & Dynasty Pack)",
    provider: "Money Bazaar Automated Wealth + SWP Desk",
    highlight: "Build Corpus via Monthly SIP -> Draw Monthly SWP Salary Forever",
    commissionNote: "Owner Trail: 0.50% – 1.20% p.a. recurring AUM trail",
    officialUrl: "#premium-usps",
    partnerKey: "amfiArn",
    isInternalAction: "kbc-retire",
    ctaText: "Launch 2nd Income Planner →"
  },

  // 3. GOLD LOAN
  {
    id: "gold-loan-doorstep",
    category: "gold-loan",
    categoryLabel: "Gold Loan",
    icon: "⚱️",
    title: "Instant 30-Minute Doorstep Gold Loan (@ 0.79% p.m.)",
    provider: "Rupeek / Muthoot FinCorp / IIFL Gold Loan DSA",
    highlight: "Highest Per-Gram Rate • 100% Insured Vault • Zero Foreclosure Charges",
    commissionNote: "Owner DSA Payout: 0.65% – 1.50% of disbursed loan",
    officialUrl: "https://rupeek.com/",
    partnerKey: "pbConnectId",
    ctaText: "Check Gold Loan Value →"
  },

  // 4. CHECK CIBIL ACROSS ALL 4 BUREAUS
  {
    id: "cibil-all-4",
    category: "cibil-hub",
    categoryLabel: "Check CIBIL (All Platforms)",
    icon: "📊",
    title: "Free Multi-Bureau Credit Score Check (CIBIL + Experian + Equifax + CRIF)",
    provider: "Official RBI-Licensed Bureaus + Paisabazaar Unified Report",
    highlight: "Zero Impact on Score • Monthly Refresh • Instant Pre-Approved Loan Offers",
    commissionNote: "Owner Lead Revenue: ₹450 – ₹2,500 on converted card/loan offers",
    officialUrl: "https://www.cibil.com/freecibilscore",
    partnerKey: "pbConnectId",
    isCibilHub: true,
    ctaText: "Check CIBIL & All 4 Bureaus →"
  },

  // 5. INVEST IN GOLD THROUGH SIP
  {
    id: "gold-sip-24k",
    category: "gold-sip",
    categoryLabel: "Gold SIP (24K)",
    icon: "✨",
    title: "24K Digital Gold & Sovereign Gold SIP (999 Purity Vault)",
    provider: "SafeGold / MMTC-PAMP / Gullak Gold+ Partner",
    highlight: "Start Daily/Monthly Gold SIP from ₹100 • Redeem as Coins or Jewellery",
    commissionNote: "Owner Commission: 0.75% – 1.50% on every Gold SIP installment",
    officialUrl: "https://www.safegold.com/",
    partnerKey: "goldPartnerCode",
    ctaText: "Start 24K Gold SIP →"
  },

  // 6. INVEST IN MUTUAL FUNDS THROUGH SIP
  {
    id: "mf-sip-amfi",
    category: "mf-sip",
    categoryLabel: "Mutual Fund SIP",
    icon: "🌱",
    title: "AMFI-Guided Mutual Fund SIP Marketplace (Top 5-Star Funds)",
    provider: "BSE StAR MF / AssetPlus / NJ Wealth Partner Portal",
    highlight: "Nifty 50 Index, Flexi-Cap, Mid-Cap & ELSS Tax-Saver SIPs from ₹500/mo",
    commissionNote: "Owner Trail Commission: 0.45% – 1.20% p.a. lifelong trail",
    officialUrl: "https://www.amfiindia.com/investor-corner/online-center/invest-online.html",
    partnerKey: "amfiArn",
    ctaText: "Start Mutual Fund SIP →"
  },

  // 7. POLICYBAZAAR REPLICAS (LOANS, MOTOR, TRAVEL, TAX-SAVER)
  {
    id: "pb-personal-home-loan",
    category: "pb-replicas",
    categoryLabel: "Loans & Insurance",
    icon: "🏠",
    title: "Personal Loan & Home Loan Balance Transfer (30+ Banks)",
    provider: "PB Connect / BankBazaar Loan Aggregator",
    highlight: "Personal Loans up to ₹40L @ 10.49% • Home Loan Transfer @ 8.35%",
    commissionNote: "Owner DSA Commission: 0.50% – 2.00% on disbursal",
    officialUrl: "https://www.paisabazaar.com/personal-loan/",
    partnerKey: "pbConnectId",
    ctaText: "Compare 30+ Bank Loans →"
  },
  {
    id: "pb-motor-travel",
    category: "pb-replicas",
    categoryLabel: "Loans & Insurance",
    icon: "🚗",
    title: "Car, Bike & International Travel Insurance (Instant Policy PDF)",
    provider: "InsuranceDekho / Turtlemint POSP Marketplace",
    highlight: "Up to 85% Off Car/Bike Renewal • Zero-Depreciation + Roadside Assist",
    commissionNote: "Owner POSP Commission: 15% – 35% on policy premium",
    officialUrl: "https://www.insurancedekho.com/",
    partnerKey: "pospCode",
    ctaText: "Get Instant Motor/Travel Quote →"
  }
];

const cibilFourBureaus = [
  { name: "1. TransUnion CIBIL (Official)", url: "https://www.cibil.com/freecibilscore", note: "Primary Indian bank score (300–900)" },
  { name: "2. Experian India (Official)", url: "https://www.experian.in/consumer/free-credit-report", note: "Global bureau report & alerts" },
  { name: "3. Equifax India (Official)", url: "https://www.equifax.co.in/personal/products/credit-report", note: "Microfinance & retail credit report" },
  { name: "4. CRIF High Mark (Official)", url: "https://www.crifhighmark.com/personal-credit-score", note: "RBI-licensed 4th bureau score" },
  { name: "5. Unified Multi-Bureau Comparison", url: "https://www.paisabazaar.com/cibil-credit-report/", note: "Free monthly credit health tracker" }
];

let activeSuperstoreCategory = "all";

function applySuperstoreVisibility() {
  const cfg = getPartnerConfig();
  const sections = document.querySelectorAll(".mb-superstore-module");
  sections.forEach(sec => {
    sec.style.display = cfg.enableFinancialSuperstore ? "" : "none";
  });
  const badge = document.getElementById("superstoreRollbackBadge");
  if (badge) {
    badge.textContent = cfg.enableFinancialSuperstore
      ? "v4.0 Financial Superstore: LIVE"
      : "Rolled Back to v3.0 (Superstore Hidden)";
  }
}

function renderSuperstoreControls() {
  const box = document.getElementById("superstoreAdminBar");
  if (!box) return;
  const cfg = getPartnerConfig();
  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div>
        <strong style="color:var(--primary); font-size:0.92rem;">⚙️ Owner Partner & Rollback Control (Mr. Nilesh Mishra)</strong>
        <div style="font-size:0.76rem; color:var(--text-muted);">
          Active Partner Ref: <strong>${cfg.partnerIds.pbConnectId}</strong> | AMFI ARN: <strong>${cfg.partnerIds.amfiArn}</strong> | POSP: <strong>${cfg.partnerIds.pospCode}</strong>
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn-outline" onclick="openPartnerIdModal()">Edit Partner / DSA / ARN IDs</button>
        <button class="btn-primary" style="background:${cfg.enableFinancialSuperstore ? '#dc2626' : '#16a34a'};" onclick="toggleSuperstoreRollback()">
          ${cfg.enableFinancialSuperstore ? '⏪ Rollback to v3 (Hide v4 Superstore)' : '⏩ Re-Enable v4 Financial Superstore'}
        </button>
      </div>
    </div>
  `;
}

function renderFinancialSuperstore(category = "all") {
  activeSuperstoreCategory = category;
  const grid = document.getElementById("superstoreGrid");
  const tabs = document.getElementById("superstoreTabs");
  if (!grid) return;

  const categories = [
    { key: "all", label: "All Services (12)" },
    { key: "cc-fd", label: "💳 Credit Card vs FD" },
    { key: "fd-rd", label: "🏛️ FD & Monthly RD" },
    { key: "trading-sip", label: "📈 Shares, Crypto & 2nd Income" },
    { key: "gold-loan", label: "⚱️ Gold Loan" },
    { key: "cibil-hub", label: "📊 Check CIBIL (4 Bureaus)" },
    { key: "gold-sip", label: "✨ Gold SIP (24K)" },
    { key: "mf-sip", label: "🌱 Mutual Fund SIP" },
    { key: "pb-replicas", label: "🚗 Loans & Motor/Travel" }
  ];

  if (tabs) {
    tabs.innerHTML = categories.map(c => `
      <button class="modal-tab-btn ${c.key === category ? "active" : ""}" onclick="renderFinancialSuperstore('${c.key}')">
        ${c.label}
      </button>
    `).join("");
  }

  const filtered = category === "all"
    ? financialSuperstoreServices
    : financialSuperstoreServices.filter(item => item.category === category);

  grid.innerHTML = filtered.map(item => {
    const trackedLink = item.officialUrl.startsWith("http")
      ? buildTrackedUrl(item.officialUrl, item.partnerKey)
      : item.officialUrl;

    const actionHtml = item.isInternalAction
      ? `<button class="btn-primary" style="width:100%;" onclick="openFullPolicyModal('${item.isInternalAction}')">${item.ctaText}</button>`
      : item.isCibilHub
      ? `<button class="btn-primary" style="width:100%;" onclick="openCibilFourBureauModal()">${item.ctaText}</button>`
      : `<a href="${trackedLink}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:block; text-align:center; text-decoration:none; width:100%;">${item.ctaText}</a>`;

    return `
      <div class="superstore-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="usp-badge">${item.categoryLabel}</span>
            <span style="font-size:1.5rem;">${item.icon}</span>
          </div>
          <h4 style="font-size:1.05rem; color:var(--primary); margin-bottom:4px;">${item.title}</h4>
          <div style="font-size:0.76rem; font-weight:700; color:var(--secondary); margin-bottom:8px;">${item.provider}</div>
          <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:10px;">${item.highlight}</p>
        </div>
        <div>
          <div style="font-size:0.72rem; background:var(--bg-surface-alt); border:1px dashed var(--border-color); padding:6px 9px; border-radius:8px; margin-bottom:10px; color:var(--text-main);">
            💰 <strong>Partner Revenue Tracked:</strong> ${item.commissionNote}
          </div>
          ${actionHtml}
        </div>
      </div>
    `;
  }).join("");
}

function openCibilFourBureauModal() {
  let modal = document.getElementById("uspPolicyModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "uspPolicyModal";
    modal.className = "policy-modal-backdrop";
    modal.onclick = (e) => { if (e.target === modal) closeFullPolicyModal(); };
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="policy-modal-box">
      <div class="modal-top-bar">
        <div>
          <span class="usp-badge">RBI-Licensed Credit Bureaus</span>
          <h2 style="margin-top:8px; color:var(--primary);">Check CIBIL & Credit Score Across All 4 Official Platforms</h2>
          <p style="font-size:0.85rem; color:var(--text-muted);">Every Indian citizen is entitled to a free annual credit report from all 4 RBI-regulated bureaus without hurting their credit score.</p>
        </div>
        <button class="btn-primary" onclick="closeFullPolicyModal()">✕ Close</button>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${cibilFourBureaus.map(b => `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:12px 16px; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:12px;">
            <div>
              <strong style="color:var(--primary);">${b.name}</strong>
              <div style="font-size:0.78rem; color:var(--text-muted);">${b.note}</div>
            </div>
            <a href="${buildTrackedUrl(b.url, 'pbConnectId')}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none;">Check Score Official ↗</a>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  modal.classList.add("open");
}

function openPartnerIdModal() {
  const cfg = getPartnerConfig();
  let modal = document.getElementById("uspPolicyModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "uspPolicyModal";
    modal.className = "policy-modal-backdrop";
    modal.onclick = (e) => { if (e.target === modal) closeFullPolicyModal(); };
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="policy-modal-box">
      <div class="modal-top-bar">
        <div>
          <span class="usp-badge">Zero-Cost Partner Monetization Setup</span>
          <h2 style="margin-top:8px; color:var(--primary);">Configure Owner Partner / DSA / AMFI ARN / POSP IDs</h2>
          <p style="font-size:0.84rem; color:var(--text-muted);">Paste your official partner codes below so every outbound click on Money Bazaar automatically credits Mr. Nilesh Mishra's partner account.</p>
        </div>
        <button class="btn-primary" onclick="closeFullPolicyModal()">✕ Close</button>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
        <div><label style="font-size:0.78rem; font-weight:700;">PB Connect / DSA Partner ID</label><input id="inp_pb" value="${cfg.partnerIds.pbConnectId}" style="width:100%; padding:9px; border-radius:8px; border:1px solid var(--border-color);" /></div>
        <div><label style="font-size:0.78rem; font-weight:700;">AMFI Mutual Fund ARN Code</label><input id="inp_arn" value="${cfg.partnerIds.amfiArn}" style="width:100%; padding:9px; border-radius:8px; border:1px solid var(--border-color);" /></div>
        <div><label style="font-size:0.78rem; font-weight:700;">Insurance POSP Code</label><input id="inp_posp" value="${cfg.partnerIds.pospCode}" style="width:100%; padding:9px; border-radius:8px; border:1px solid var(--border-color);" /></div>
        <div><label style="font-size:0.78rem; font-weight:700;">Stock Broker AP / Demat Ref</label><input id="inp_demat" value="${cfg.partnerIds.dematPartnerCode}" style="width:100%; padding:9px; border-radius:8px; border:1px solid var(--border-color);" /></div>
        <div><label style="font-size:0.78rem; font-weight:700;">24K Digital Gold Partner ID</label><input id="inp_gold" value="${cfg.partnerIds.goldPartnerCode}" style="width:100%; padding:9px; border-radius:8px; border:1px solid var(--border-color);" /></div>
        <div><label style="font-size:0.78rem; font-weight:700;">FIU-IND Crypto Partner Ref</label><input id="inp_crypto" value="${cfg.partnerIds.cryptoPartnerCode}" style="width:100%; padding:9px; border-radius:8px; border:1px solid var(--border-color);" /></div>
      </div>
      <button class="btn-primary" onclick="savePartnerIdsFromModal()">💾 Save Partner IDs & Update All Live Links</button>
    </div>
  `;
  modal.classList.add("open");
}

function savePartnerIdsFromModal() {
  const cfg = getPartnerConfig();
  cfg.partnerIds.pbConnectId = document.getElementById("inp_pb").value.trim() || cfg.partnerIds.pbConnectId;
  cfg.partnerIds.amfiArn = document.getElementById("inp_arn").value.trim() || cfg.partnerIds.amfiArn;
  cfg.partnerIds.pospCode = document.getElementById("inp_posp").value.trim() || cfg.partnerIds.pospCode;
  cfg.partnerIds.dematPartnerCode = document.getElementById("inp_demat").value.trim() || cfg.partnerIds.dematPartnerCode;
  cfg.partnerIds.goldPartnerCode = document.getElementById("inp_gold").value.trim() || cfg.partnerIds.goldPartnerCode;
  cfg.partnerIds.cryptoPartnerCode = document.getElementById("inp_crypto").value.trim() || cfg.partnerIds.cryptoPartnerCode;
  savePartnerConfig(cfg);
  // Owner partner & rollback controls are mounted exclusively inside Owner Dashboard (dashboard.html)
  renderFinancialSuperstore(activeSuperstoreCategory);
  closeFullPolicyModal();
}

function runQuickSuperstoreCalculators() {
  const goldGrams = parseFloat(document.getElementById("glGrams")?.value) || 50;
  const goldLoanAmt = Math.round(goldGrams * 5850).toLocaleString("en-IN");
  const glOut = document.getElementById("glOutput");
  if (glOut) glOut.textContent = `Eligible 30-Min Loan: ₹${goldLoanAmt}`;

  const rdMonthly = parseFloat(document.getElementById("rdMonthly")?.value) || 5000;
  const rdYears = parseInt(document.getElementById("rdYears")?.value, 10) || 5;
  const r = 0.0825 / 4;
  const n = rdYears * 12;
  const rdMaturity = Math.round(rdMonthly * n + rdMonthly * ((n * (n + 1)) / 24) * 0.0825).toLocaleString("en-IN");
  const rdOut = document.getElementById("rdOutput");
  if (rdOut) rdOut.textContent = `Guaranteed RD Maturity: ₹${rdMaturity}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Owner partner & rollback controls are mounted exclusively inside Owner Dashboard (dashboard.html)
  renderFinancialSuperstore("all");
  applySuperstoreVisibility();
  runQuickSuperstoreCalculators();
});
