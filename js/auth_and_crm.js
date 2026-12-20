// ============================================================================
// MONEY BAZAAR — COMPREHENSIVE REGISTRATION, CLIENT PROFILE VAULT,
// AI AUTOMATION ALERTS/WISHES ENGINE & OWNER CONTROLLER (v6.0)
// Owner & Founder: Mr. Nilesh Mishra | WhatsApp: +918369200198
// ============================================================================

const MB_AUTH_SESSION_KEY = "mb_active_session_v5";
const MB_USERS_DB_KEY = "mb_registered_clients_v6";
const MB_RELATIONS_DB_KEY = "mb_client_relationships_v6";
const MB_VERSION_STATE_KEY = "mb_site_version_flags_v5";
const MB_OWNER_PROFILE_KEY = "mb_owner_profile_v6";
const MB_OWNER_NOTIFS_KEY = "mb_owner_notifications_v6";

const OWNER_ACCOUNT = {
  role: "owner",
  name: "Mr. Nilesh Mishra",
  loginId: "nilesh@moneybazaar.in",
  altUserId: "MB-OWNER-NILESH",
  passcode: "Nilesh@2026",
  title: "Owner & Founder — Money Bazaar"
};

const defaultVersionFlags = {
  activeVersionLabel: "v6.0 (AI Automation Alerts & Wishes + Extended Client Vault + Direct Owner WhatsApp)",
  enableV2UspCarousel: true,
  enableV3SanataniDrawer: true,
  enableV4FinancialSuperstore: true,
  enableV5AiSearchAndClientPortal: true
};

function getOwnerProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(MB_OWNER_PROFILE_KEY) || "null");
    if (saved) return saved;
  } catch (e) {}
  return {
    name: "Mr. Nilesh Mishra",
    whatsapp: "918369200198",
    email: "nilesh@moneybazaar.in",
    autoAlertWhatsapp: true,
    autoAlertEmail: true
  };
}

function saveOwnerProfile(prof) {
  localStorage.setItem(MB_OWNER_PROFILE_KEY, JSON.stringify(prof));
}

function getOwnerNotifications() {
  try {
    return JSON.parse(localStorage.getItem(MB_OWNER_NOTIFS_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function pushOwnerSilentNotification(title, message, category = "AI Automation") {
  const list = getOwnerNotifications();
  list.unshift({
    id: "NTF-" + Math.floor(1000 + Math.random() * 9000),
    title,
    message,
    category,
    timestamp: new Date().toLocaleString("en-IN"),
    read: false
  });
  localStorage.setItem(MB_OWNER_NOTIFS_KEY, JSON.stringify(list.slice(0, 60)));
}

function initDefaultCrmData() {
  if (!localStorage.getItem(MB_USERS_DB_KEY)) {
    const seedUsers = [
      {
        id: "CL-1001",
        name: "Aarav Sharma",
        email: "aarav@example.com",
        phone: "+91 98201 44510",
        whatsapp: "+91 98201 44510",
        password: "Client@123",
        dob: "1990-08-18",
        anniversary: "2018-12-18",
        city: "Mumbai, Maharashtra",
        occupation: "Senior Product Architect",
        annualIncome: "₹24,00,000",
        festivals: "Diwali, Holi, Ganesh Chaturthi, New Year",
        creditCards: [
          { bankCard: "IDFC FIRST WOW! Secured Card", billingDate: "15th of every month", dueDate: "3rd of next month", creditLimit: "₹50,000", avgBill: "₹14,500" },
          { bankCard: "HDFC Regalia Gold", billingDate: "20th of every month", dueDate: "8th of next month", creditLimit: "₹4,50,000", avgBill: "₹42,000" }
        ],
        oldPolicies: [
          { insurerPlan: "LIC Jeevan Anand (Old Policy)", policyNo: "LIC-8849201", premiumAmt: "₹28,500 / yr", renewalDate: "2026-12-22", sumAssured: "₹10,00,000" }
        ],
        consentAlerts: true,
        joinedDate: "2026-11-12",
        kycStatus: "Verified"
      },
      {
        id: "CL-1002",
        name: "Priya Deshmukh",
        email: "priya@example.com",
        phone: "+91 98192 77320",
        whatsapp: "+91 98192 77320",
        password: "Client@123",
        dob: "1987-12-19",
        anniversary: "2015-02-14",
        city: "Pune, Maharashtra",
        occupation: "Business Owner",
        annualIncome: "₹36,00,000",
        festivals: "Diwali, Gudi Padwa, Navratri, Makar Sankranti",
        creditCards: [
          { bankCard: "Kotak 811 #DreamDifferent FD Card", billingDate: "12th of every month", dueDate: "1st of next month", creditLimit: "₹90,000", avgBill: "₹21,000" }
        ],
        oldPolicies: [
          { insurerPlan: "Star Health Family Optima", policyNo: "SH-449102", premiumAmt: "₹34,200 / yr", renewalDate: "2026-12-28", sumAssured: "₹15,00,000" }
        ],
        consentAlerts: true,
        joinedDate: "2026-12-03",
        kycStatus: "Verified"
      }
    ];
    localStorage.setItem(MB_USERS_DB_KEY, JSON.stringify(seedUsers));
  }

  if (!localStorage.getItem(MB_RELATIONS_DB_KEY)) {
    const seedRelations = [
      {
        id: "REL-501",
        clientId: "CL-1001",
        clientName: "Aarav Sharma",
        category: "SIP + SWP Retirement",
        productName: "KBC — Kaun Banega Crorepati SIP + SWP",
        partnerProvider: "Money Bazaar / AMFI Wealth Desk",
        amountInvested: 120000,
        monthlyCommitment: 5000,
        currentValue: 138400,
        nextDueDate: "2026-12-20",
        ownerCommissionEarned: 1450,
        status: "Active • Auto-Debit",
        updatedAt: "2026-12-14"
      },
      {
        id: "REL-502",
        clientId: "CL-1001",
        clientName: "Aarav Sharma",
        category: "Credit Card vs FD",
        productName: "IDFC FIRST WOW! Secured Credit Card (₹50,000 FD)",
        partnerProvider: "IDFC FIRST Bank",
        amountInvested: 50000,
        monthlyCommitment: 14500,
        currentValue: 53500,
        nextDueDate: "2026-12-18",
        ownerCommissionEarned: 1500,
        status: "Card Issued • Active",
        updatedAt: "2026-12-10"
      },
      {
        id: "REL-503",
        clientId: "CL-1002",
        clientName: "Priya Deshmukh",
        category: "3-Generation Wealth",
        productName: "Vamsha-Kalpa: 3-Generation Perpetual Dynasty Trust",
        partnerProvider: "Money Bazaar Dynasty Desk",
        amountInvested: 360000,
        monthlyCommitment: 15000,
        currentValue: 418500,
        nextDueDate: "2026-12-25",
        ownerCommissionEarned: 4200,
        status: "Active • Gen-1 Vault",
        updatedAt: "2026-12-15"
      },
      {
        id: "REL-504",
        clientId: "CL-1002",
        clientName: "Priya Deshmukh",
        category: "Gold Loan",
        productName: "30-Min Doorstep Gold Loan (45g 22K)",
        partnerProvider: "Rupeek / Muthoot FinCorp",
        amountInvested: 260000,
        monthlyCommitment: 2050,
        currentValue: 260000,
        nextDueDate: "2026-12-21",
        ownerCommissionEarned: 2600,
        status: "Disbursed • Active",
        updatedAt: "2026-12-08"
      }
    ];
    localStorage.setItem(MB_RELATIONS_DB_KEY, JSON.stringify(seedRelations));
  }

  if (!localStorage.getItem(MB_OWNER_NOTIFS_KEY)) {
    pushOwnerSilentNotification(
      "AI Renewal Alert Triggered: Aarav Sharma (LIC Policy)",
      "LIC Jeevan Anand renewal (₹28,500 due Dec 22) & IDFC WOW Card bill reminder dispatched to client & synced to Owner.",
      "Renewal & Bill Alert"
    );
    pushOwnerSilentNotification(
      "AI Occasion Wish Queued: Priya Deshmukh Birthday",
      "Birthday greeting + personalized 24K Gold SIP offer scheduled for Dec 19 via WhatsApp & Email.",
      "Festival & Occasion Wish"
    );
  }
}

function getVersionFlags() {
  try {
    const raw = JSON.parse(localStorage.getItem(MB_VERSION_STATE_KEY) || "null");
    if (raw) return { ...defaultVersionFlags, ...raw };
  } catch (e) {}
  return { ...defaultVersionFlags };
}

function saveVersionFlags(flags) {
  localStorage.setItem(MB_VERSION_STATE_KEY, JSON.stringify(flags));
  applyRoleAndVersionVisibility();
}

function getActiveSession() {
  try {
    return JSON.parse(localStorage.getItem(MB_AUTH_SESSION_KEY) || "null");
  } catch (e) {
    return null;
  }
}

function setActiveSession(sessionObj) {
  if (sessionObj) {
    localStorage.setItem(MB_AUTH_SESSION_KEY, JSON.stringify(sessionObj));
  } else {
    localStorage.removeItem(MB_AUTH_SESSION_KEY);
  }
  updateNavbarAuthUI();
  applyRoleAndVersionVisibility();
}

function getRegisteredClients() {
  initDefaultCrmData();
  return JSON.parse(localStorage.getItem(MB_USERS_DB_KEY) || "[]");
}

function saveRegisteredClients(list) {
  localStorage.setItem(MB_USERS_DB_KEY, JSON.stringify(list));
}

function getAllRelationships() {
  initDefaultCrmData();
  return JSON.parse(localStorage.getItem(MB_RELATIONS_DB_KEY) || "[]");
}

function saveAllRelationships(list) {
  localStorage.setItem(MB_RELATIONS_DB_KEY, JSON.stringify(list));
}

function recordClientActivity(category, productName, partnerProvider, amount = 5000, monthly = 5000, estCommission = 500) {
  const session = getActiveSession();
  if (!session || session.role !== "client") return;
  const list = getAllRelationships();
  const newItem = {
    id: "REL-" + Math.floor(100 + Math.random() * 900),
    clientId: session.id,
    clientName: session.name,
    category,
    productName,
    partnerProvider,
    amountInvested: Number(amount) || 0,
    monthlyCommitment: Number(monthly) || 0,
    currentValue: Math.round((Number(amount) || 0) * 1.06),
    nextDueDate: "2027-01-05",
    ownerCommissionEarned: Number(estCommission) || 350,
    status: "Initiated via Money Bazaar",
    updatedAt: new Date().toISOString().slice(0, 10)
  };
  list.unshift(newItem);
  saveAllRelationships(list);
  pushOwnerSilentNotification(
    `New Client Enrollment: ${session.name}`,
    `${session.name} (${session.id}) added "${productName}" (₹${Number(amount).toLocaleString("en-IN")}). Est. Owner Commission: ₹${estCommission}.`,
    "New Enrollment"
  );
}

// AI Automation Engine: Generates personalized alerts, bill/renewal reminders, and festival/birthday/anniversary wishes
function generateAiAutomationQueue(filterClientId = null) {
  const clients = getRegisteredClients();
  const rels = getAllRelationships();
  const events = [];

  clients.forEach(c => {
    if (filterClientId && c.id !== filterClientId) return;
    if (c.consentAlerts === false) return;

    if (c.dob) {
      events.push({
        type: "🎂 Birthday Wish + Wealth Gift",
        clientId: c.id,
        clientName: c.name,
        contact: `${c.whatsapp || c.phone} | ${c.email}`,
        dueDate: c.dob,
        message: `Warm Birthday Wishes to ${c.name}! Enjoy zero-fee KBC SIP & 24K Gold bonus on Money Bazaar.`
      });
    }
    if (c.anniversary) {
      events.push({
        type: "💍 Anniversary Wish + Couple Shield",
        clientId: c.id,
        clientName: c.name,
        contact: `${c.whatsapp || c.phone} | ${c.email}`,
        dueDate: c.anniversary,
        message: `Happy Anniversary ${c.name}! Celebrate with Aarogya-Kavach Family Floater & 3-Gen Dynasty Vault.`
      });
    }
    if (c.festivals) {
      events.push({
        type: "🪔 Festival Greetings & Muhurat Offer",
        clientId: c.id,
        clientName: c.name,
        contact: `${c.whatsapp || c.phone} | ${c.email}`,
        dueDate: "Upcoming Festival",
        message: `Festive Greetings (${c.festivals}) to ${c.name} from Mr. Nilesh Mishra & Money Bazaar!`
      });
    }
    (c.creditCards || []).forEach(cc => {
      events.push({
        type: "💳 Credit Card Bill Due Alert",
        clientId: c.id,
        clientName: c.name,
        contact: `${c.whatsapp || c.phone} | ${c.email}`,
        dueDate: `Bill: ${cc.billingDate} | Due: ${cc.dueDate}`,
        message: `Reminder for ${c.name}: ${cc.bankCard} statement (${cc.avgBill || "Due"}) — pay on time to boost CIBIL 800+.`
      });
    });
    (c.oldPolicies || []).forEach(op => {
      events.push({
        type: "🛡️ Old Policy Renewal Reminder",
        clientId: c.id,
        clientName: c.name,
        contact: `${c.whatsapp || c.phone} | ${c.email}`,
        dueDate: op.renewalDate || "Upcoming Renewal",
        message: `Renewal Alert for ${c.name}: ${op.insurerPlan} (${op.policyNo}) premium ${op.premiumAmt} is due soon.`
      });
    });
  });

  rels.forEach(r => {
    if (filterClientId && r.clientId !== filterClientId) return;
    events.push({
      type: "📅 SIP / EMI / Service Payment Alert",
      clientId: r.clientId,
      clientName: r.clientName,
      contact: "Auto-Synced Enrolled Service",
      dueDate: r.nextDueDate || "Monthly Cycle",
      message: `Scheduled SIP/Payment reminder for ${r.clientName}: ${r.productName} (₹${Number(r.monthlyCommitment).toLocaleString("en-IN")}/mo).`
    });
  });

  return events;
}

function applyRoleAndVersionVisibility() {
  const session = getActiveSession();
  const isOwner = session && session.role === "owner";
  const flags = getVersionFlags();

  document.querySelectorAll(".owner-only-element").forEach(el => {
    el.style.display = isOwner ? "" : "none";
  });

  const uspSec = document.getElementById("premium-usps");
  if (uspSec) uspSec.style.display = flags.enableV2UspCarousel ? "" : "none";

  const sanataniDock = document.getElementById("sanataniSliderDock");
  if (sanataniDock) sanataniDock.style.display = flags.enableV3SanataniDrawer ? "" : "none";

  document.querySelectorAll(".mb-superstore-module").forEach(el => {
    el.style.display = flags.enableV4FinancialSuperstore ? "" : "none";
  });
}

function updateNavbarAuthUI() {
  const session = getActiveSession();
  const slot = document.getElementById("navAuthSlot");
  if (!slot) return;

  if (!session) {
    slot.innerHTML = `
      <button class="btn-primary" onclick="openAuthModal('login')">👤 Login / Register</button>
    `;
  } else if (session.role === "owner") {
    const unread = getOwnerNotifications().filter(n => !n.read).length;
    slot.innerHTML = `
      <a href="dashboard.html" class="btn-primary" style="text-decoration:none; background:var(--accent); color:#111827;">👑 Owner Controller (${unread} Alerts)</a>
      <button class="btn-outline" onclick="logoutAccount()">Logout</button>
    `;
  } else {
    slot.innerHTML = `
      <a href="dashboard.html" class="btn-primary" style="text-decoration:none;">📊 My Vault (${session.name.split(" ")[0]})</a>
      <button class="btn-outline" onclick="logoutAccount()">Logout</button>
    `;
  }
}

function logoutAccount() {
  setActiveSession(null);
  if (window.location.pathname.endsWith("dashboard.html")) {
    window.location.href = "index.html";
  }
}

// Unified Login / Rich Visitor Registration Modal
function openAuthModal(defaultTab = "login") {
  let modal = document.getElementById("uspPolicyModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "uspPolicyModal";
    modal.className = "policy-modal-backdrop";
    modal.onclick = (e) => { if (e.target === modal) closeFullPolicyModal(); };
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="policy-modal-box" style="max-width:620px;">
      <div class="modal-top-bar">
        <div>
          <span class="usp-badge">Money Bazaar Smart Vault &amp; AI Automation</span>
          <h2 style="margin-top:8px; color:var(--primary); font-size:1.35rem;">Sign In or Create Personalized Wealth Profile</h2>
        </div>
        <button class="btn-primary" onclick="closeFullPolicyModal()">✕</button>
      </div>

      <div class="modal-tabs">
        <button class="modal-tab-btn ${defaultTab === "login" ? "active" : ""}" onclick="openAuthModal('login')">Sign In</button>
        <button class="modal-tab-btn ${defaultTab === "register" ? "active" : ""}" onclick="openAuthModal('register')">New Visitor Register (AI Alerts &amp; Wishes)</button>
      </div>

      <div id="authFormContainer"></div>
    </div>
  `;

  const container = document.getElementById("authFormContainer");
  if (defaultTab === "login") {
    container.innerHTML = `
      <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:12px;">Sign in with your Email or User ID to access your Money Bazaar portfolio, bill reminders, and relationship tracker.</p>
      <div style="display:flex; flex-direction:column; gap:10px;">
        <input id="unifiedLoginId" type="text" placeholder="Email Address or User ID" onkeydown="if(event.key==='Enter') submitUnifiedLogin()" style="padding:11px; border-radius:10px; border:1px solid var(--border-color);" />
        <input id="unifiedLoginPass" type="password" placeholder="Password" onkeydown="if(event.key==='Enter') submitUnifiedLogin()" style="padding:11px; border-radius:10px; border:1px solid var(--border-color);" />
        <button class="btn-primary" onclick="submitUnifiedLogin()">Sign In to Dashboard →</button>
      </div>
    `;
  } else {
    container.innerHTML = `
      <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:12px;">
        Share your key milestones &amp; existing card/policy details so our <strong>AI Automation Engine</strong> can send timely renewal alerts, bill reminders, festival/birthday/anniversary wishes, and custom wealth offers via Email &amp; WhatsApp.
      </p>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <input id="regName" type="text" placeholder="Full Name *" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <input id="regEmail" type="email" placeholder="Email Address *" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <input id="regPhone" type="tel" placeholder="Mobile / WhatsApp (+91) *" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <input id="regPass" type="password" placeholder="Create Password *" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <div><label style="font-size:0.7rem; font-weight:700;">Date of Birth (Birthday Wishes)</label><input id="regDob" type="date" style="width:100%; padding:8px; border-radius:9px; border:1px solid var(--border-color);" /></div>
        <div><label style="font-size:0.7rem; font-weight:700;">Anniversary Date (Optional)</label><input id="regAnniv" type="date" style="width:100%; padding:8px; border-radius:9px; border:1px solid var(--border-color);" /></div>
        <input id="regCity" type="text" placeholder="City &amp; State (e.g., Mumbai, MH)" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <input id="regFestivals" type="text" placeholder="Festivals Celebrated (Diwali, Holi, Eid...)" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <input id="regCardInfo" type="text" placeholder="Credit Card &amp; Billing Date (e.g., HDFC 20th)" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
        <input id="regOldPolicy" type="text" placeholder="Old Policy &amp; Renewal/Premium (Optional)" style="padding:9px; border-radius:9px; border:1px solid var(--border-color);" />
      </div>
      <label style="display:flex; align-items:flex-start; gap:8px; font-size:0.76rem; color:var(--text-main); margin:12px 0; cursor:pointer;">
        <input id="regConsent" type="checkbox" checked style="margin-top:3px;" />
        <span>I agree to receive automated AI renewal alerts, bill payment reminders, birthday/anniversary/festival wishes, and personalized Money Bazaar wealth offers via WhatsApp &amp; Email.</span>
      </label>
      <button class="btn-primary" style="width:100%;" onclick="submitClientRegister()">Create Account &amp; Activate AI Reminders →</button>
    `;
  }

  modal.classList.add("open");
}

function submitUnifiedLogin() {
  const rawId = document.getElementById("unifiedLoginId").value.trim();
  const idLower = rawId.toLowerCase();
  const pass = document.getElementById("unifiedLoginPass").value.trim();

  if (
    (idLower === OWNER_ACCOUNT.loginId.toLowerCase() || rawId.toUpperCase() === OWNER_ACCOUNT.altUserId) &&
    pass === OWNER_ACCOUNT.passcode
  ) {
    setActiveSession({
      role: "owner",
      name: OWNER_ACCOUNT.name,
      email: OWNER_ACCOUNT.loginId,
      title: OWNER_ACCOUNT.title
    });
    closeFullPolicyModal();
    window.location.href = "dashboard.html";
    return;
  }

  const clients = getRegisteredClients();
  const match = clients.find(
    c => (c.email.toLowerCase() === idLower || c.id.toLowerCase() === idLower) && c.password === pass
  );
  if (!match) {
    alert("Invalid Email/User ID or Password. Please try again or register a new visitor account.");
    return;
  }
  setActiveSession({ role: "client", id: match.id, name: match.name, email: match.email });
  closeFullPolicyModal();
  window.location.href = "dashboard.html";
}

function submitClientRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPass").value.trim();
  if (!name || !email || !password) {
    alert("Please enter your full name, email address, and password.");
    return;
  }
  const dob = document.getElementById("regDob").value;
  const anniversary = document.getElementById("regAnniv").value;
  const city = document.getElementById("regCity").value.trim() || "India";
  const festivals = document.getElementById("regFestivals").value.trim() || "Diwali, Holi, New Year";
  const cardRaw = document.getElementById("regCardInfo").value.trim();
  const oldPolRaw = document.getElementById("regOldPolicy").value.trim();
  const consentAlerts = document.getElementById("regConsent").checked;

  const clients = getRegisteredClients();
  const newClient = {
    id: "CL-" + Math.floor(1000 + Math.random() * 9000),
    name,
    email,
    phone: phone || "+91 90000 00000",
    whatsapp: phone || "+91 90000 00000",
    password,
    dob,
    anniversary,
    city,
    occupation: "Investor",
    annualIncome: "Not Disclosed",
    festivals,
    creditCards: cardRaw
      ? [{ bankCard: cardRaw, billingDate: "Monthly Cycle", dueDate: "As per statement", creditLimit: "Tracked", avgBill: "Auto-Alert" }]
      : [],
    oldPolicies: oldPolRaw
      ? [{ insurerPlan: oldPolRaw, policyNo: "USER-ADDED", premiumAmt: "Tracked", renewalDate: "Upcoming", sumAssured: "Tracked" }]
      : [],
    consentAlerts,
    joinedDate: new Date().toISOString().slice(0, 10),
    kycStatus: "Verified via e-Consent"
  };

  clients.push(newClient);
  saveRegisteredClients(clients);

  pushOwnerSilentNotification(
    `New Visitor Registered: ${newClient.name} (${newClient.id})`,
    `Phone/WhatsApp: ${newClient.whatsapp} | City: ${city} | DOB: ${dob || "N/A"} | AI Alerts Consent: ${consentAlerts ? "YES" : "NO"}`,
    "New Registration"
  );

  setActiveSession({ role: "client", id: newClient.id, name: newClient.name, email: newClient.email });
  closeFullPolicyModal();
  window.location.href = "dashboard.html";
}

document.addEventListener("DOMContentLoaded", () => {
  initDefaultCrmData();
  updateNavbarAuthUI();
  applyRoleAndVersionVisibility();
});
