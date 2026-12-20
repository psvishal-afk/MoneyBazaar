// ============================================================================
// MONEY BAZAAR — AI-ENABLED SEARCH ENGINE BOT FOR VISITORS (v5.0)
// ============================================================================

const aiKnowledgeIndex = [
  {
    keywords: ["kbc", "crorepati", "retire", "retirement", "pension", "swp", "5000"],
    title: "KBC — Kaun Banega Crorepati SIP + SWP Retirement Pack",
    category: "Flagship Wealth Pack",
    summary: "Invest ₹5,000/month SIP -> builds ₹1.76 Crore corpus -> pays ₹1.15 Lakh/month lifelong SWP pension + ₹1 Cr Life Cover.",
    actionLabel: "View KBC Periodic & SWP Charts →",
    actionType: "modal",
    actionTarget: "kbc-retire"
  },
  {
    keywords: ["3 generation", "three generation", "generation", "dynasty", "vamsha", "kalpa", "family forever", "grandchildren"],
    title: "Vamsha-Kalpa: 3-Generation Perpetual Dynasty Trust",
    category: "Generational Wealth",
    summary: "Builds ₹1.98 Cr in Gen 1, ₹8.9 Cr in Gen 2, and ₹24.8 Cr+ in Gen 3 — paying ₹5.2 L to ₹14.5 L/mo perpetual family SWP forever.",
    actionLabel: "Inspect 3-Generation Charts →",
    actionType: "modal",
    actionTarget: "vamsha-kalpa-3gen"
  },
  {
    keywords: ["mediclaim", "health", "hospital", "aarogya", "3-in-1", "life cover", "term"],
    title: "Aarogya-Kavach: Wealth + ₹25L Mediclaim + ₹1.5Cr Life Cover",
    category: "3-in-1 Protection + Wealth",
    summary: "Unified plan with ₹25 Lakh Cashless Family Mediclaim, ₹1.5 Cr Term Life Cover, ₹94.2 Lakhs maturity wealth & 80C+80D tax savings.",
    actionLabel: "Open 3-in-1 Plan Details →",
    actionType: "modal",
    actionTarget: "aarogya-kavach-3in1"
  },
  {
    keywords: ["credit card", "fd card", "secured card", "idfc", "kotak", "against fd"],
    title: "Secured Credit Cards Against FD (100% Approval)",
    category: "Banking & Cards",
    summary: "Get IDFC FIRST WOW! or Kotak 811 Secured Credit Card against FD with zero CIBIL score required & up to 100% credit limit.",
    actionLabel: "Explore FD Credit Cards →",
    actionType: "link",
    actionTarget: "services.html"
  },
  {
    keywords: ["fd", "fixed deposit", "rd", "recurring", "monthly savings", "vault"],
    title: "High-Yield FD (Up to 9.10%) & Organised Monthly RD Vault",
    category: "Guaranteed Savings",
    summary: "Book RBI-regulated DICGC-insured Fixed Deposits or automated monthly Recurring Deposits (RD) with guaranteed fixed returns.",
    actionLabel: "Open FD & Monthly RD Hub →",
    actionType: "link",
    actionTarget: "services.html"
  },
  {
    keywords: ["shares", "stock", "demat", "trading", "crypto", "bitcoin", "fiu", "second income"],
    title: "Shares Trading (Free Demat), FIU-IND Crypto & Second Income SIP",
    category: "Capital Markets & Digital Assets",
    summary: "Open a zero-AMC Equity Demat account, trade on FIU-IND registered Indian crypto exchanges, or start a monthly SWP second-income engine.",
    actionLabel: "Go to Trading & 2nd Income →",
    actionType: "link",
    actionTarget: "services.html"
  },
  {
    keywords: ["gold loan", "jewellery loan", "doorstep gold", "rupeek", "muthoot"],
    title: "Instant 30-Minute Doorstep Gold Loan (@ 0.79% p.m.)",
    category: "Instant Credit",
    summary: "Check your 22K gold per-gram loan eligibility instantly and get 30-minute doorstep disbursal with 100% insured vault safety.",
    actionLabel: "Estimate Gold Loan Value →",
    actionType: "link",
    actionTarget: "services.html"
  },
  {
    keywords: ["cibil", "credit score", "experian", "equifax", "crif", "bureau"],
    title: "Free Multi-Bureau CIBIL & Credit Score Check (All 4 Bureaus)",
    category: "Credit Health",
    summary: "Check your official credit score across TransUnion CIBIL, Experian, Equifax, and CRIF High Mark with zero score impact.",
    actionLabel: "Check All 4 Credit Bureaus →",
    actionType: "cibil",
    actionTarget: ""
  },
  {
    keywords: ["gold sip", "24k gold", "digital gold", "safegold", "mmtc"],
    title: "24K Digital Gold SIP (999 Purity Vault)",
    category: "Gold Accumulation",
    summary: "Accumulate 999 purity 24K Digital Gold via daily or monthly SIP starting at ₹100 with instant coin/jewellery redemption.",
    actionLabel: "Start 24K Gold SIP →",
    actionType: "link",
    actionTarget: "services.html"
  },
  {
    keywords: ["mutual fund", "mf sip", "amfi", "elss", "nifty", "index fund"],
    title: "AMFI-Guided Mutual Fund SIP Marketplace",
    category: "Wealth Compounding",
    summary: "Invest in top-rated Flexi-Cap, Nifty 50 Index, Mid-Cap, and ELSS tax-saving Mutual Funds via monthly SIP from ₹500.",
    actionLabel: "Explore Mutual Fund SIPs →",
    actionType: "link",
    actionTarget: "services.html"
  },
  {
    keywords: ["track", "portfolio", "register", "login", "dashboard", "my investment", "my loan"],
    title: "Client Investment & Relationship Tracker Portal",
    category: "Client Account",
    summary: "Register or log in to track all your SIPs, SWPs, Secured Credit Cards, FDs, Gold Loans, and Insurance policies in one dashboard.",
    actionLabel: "Open Client Tracker →",
    actionType: "auth",
    actionTarget: "client"
  }
];

function runAiSiteSearch(queryText) {
  const resultsBox = document.getElementById("aiSearchResultsBox");
  if (!resultsBox) return;
  const q = (queryText || "").trim().toLowerCase();

  if (!q) {
    resultsBox.style.display = "none";
    return;
  }

  const matches = aiKnowledgeIndex.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.summary.toLowerCase().includes(q) ||
    item.keywords.some(k => q.includes(k) || k.includes(q))
  );

  resultsBox.style.display = "block";
  if (matches.length === 0) {
    resultsBox.innerHTML = `
      <div style="padding:14px; font-size:0.84rem; color:var(--text-muted);">
        🤖 AI Search didn't find an exact keyword match for "<strong>${queryText}</strong>". Try searching: <em>KBC retirement, 3-generation wealth, credit card against FD, gold loan, CIBIL, gold SIP, mutual fund, or track portfolio</em>.
      </div>
    `;
    return;
  }

  resultsBox.innerHTML = `
    <div style="padding:10px 14px; background:var(--bg-surface-alt); border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
      <span style="font-size:0.75rem; font-weight:800; color:var(--primary);">🤖 AI Search Engine found ${matches.length} instant match(es)</span>
      <button onclick="document.getElementById('aiSearchResultsBox').style.display='none'" style="background:none; border:none; cursor:pointer; font-weight:800; color:var(--text-muted);">✕</button>
    </div>
    <div style="display:flex; flex-direction:column; divide-y:1px solid var(--border-color);">
      ${matches.map(m => {
        let btnHtml = "";
        if (m.actionType === "modal") {
          btnHtml = `<button class="btn-primary" style="padding:6px 12px; font-size:0.76rem;" onclick="openFullPolicyModal('${m.actionTarget}')">${m.actionLabel}</button>`;
        } else if (m.actionType === "cibil") {
          btnHtml = `<button class="btn-primary" style="padding:6px 12px; font-size:0.76rem;" onclick="openCibilFourBureauModal()">${m.actionLabel}</button>`;
        } else if (m.actionType === "auth") {
          btnHtml = `<button class="btn-primary" style="padding:6px 12px; font-size:0.76rem;" onclick="openAuthModal('${m.actionTarget}')">${m.actionLabel}</button>`;
        } else {
          btnHtml = `<a href="${m.actionTarget}" class="btn-primary" style="padding:6px 12px; font-size:0.76rem; text-decoration:none;">${m.actionLabel}</a>`;
        }
        return `
          <div style="padding:12px 14px; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
            <div style="flex:1; min-width:220px;">
              <span style="font-size:0.68rem; font-weight:800; color:var(--secondary); text-transform:uppercase;">${m.category}</span>
              <div style="font-weight:800; font-size:0.9rem; color:var(--text-main);">${m.title}</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">${m.summary}</div>
            </div>
            ${btnHtml}
          </div>
        `;
      }).join("")}
    </div>
  `;
}
