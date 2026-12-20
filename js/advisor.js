// ============================================================================
// MONEY BAZAAR — AI POLICY ADVISOR & DIRECT OWNER WHATSAPP ESCALATION BOT (v6.0)
// Owner & Founder: Mr. Nilesh Mishra | Direct WhatsApp: +918369200198
// ============================================================================

const OWNER_WHATSAPP_NUMBER = "918369200198"; // +918369200198

function getOwnerContactSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("mb_owner_profile_v6") || "null");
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

function buildOwnerWhatsAppUrl(visitorQuestion = "") {
  const ownerCfg = getOwnerContactSettings();
  const cleanNum = (ownerCfg.whatsapp || OWNER_WHATSAPP_NUMBER).replace(/[^0-9]/g, "");
  const session = typeof getActiveSession === "function" ? getActiveSession() : null;
  const senderTag = session ? `${session.name} (${session.email})` : "Website Visitor";
  const text = `Namaste Mr. Nilesh Mishra! I am ${senderTag} on Money Bazaar ("Policies that make you rich and pays for you!"). I would like to connect directly regarding: ${visitorQuestion || "Wealth & Policy Consultation"}`;
  return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
}

function mountAdvisorWidget() {
  const host = document.getElementById("sharedWidgets");
  if (!host) return;
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <button class="advisor-launcher" onclick="toggleAdvisorChat()">🤖 AI Policy Advisor</button>
    <div class="advisor-window" id="advisorWindow">
      <div class="advisor-head">
        <div>
          <strong style="font-size:0.92rem;">Money Bazaar AI Assistant</strong>
          <div style="font-size:0.7rem; opacity:0.9;">Instant Wealth Desk • Direct Owner Connect</div>
        </div>
        <button class="close-drawer" onclick="toggleAdvisorChat()">✕</button>
      </div>
      <div class="advisor-msgs" id="advisorMsgs">
        <div class="msg-bot">
          Namaste! 🙏 Welcome to <strong>Money Bazaar</strong> — <em>Policies that make you rich and pays for you!</em><br><br>
          Ask me about <strong>KBC Crorepati SIP+SWP</strong>, <strong>3-Generation Dynasty Plans</strong>, <strong>Credit Cards vs FD</strong>, <strong>Gold Loans</strong>, or type <strong>"Connect me to owner"</strong> anytime to chat directly with <strong>Mr. Nilesh Mishra</strong> on WhatsApp!
        </div>
      </div>
      <div class="advisor-chips">
        <button onclick="sendAdvisorQuick('Connect me to owner')">📲 Connect to Owner</button>
        <button onclick="sendAdvisorQuick('Explain KBC Crorepati SIP + SWP')">🏆 KBC Pack</button>
        <button onclick="sendAdvisorQuick('3-Generation Dynasty Plan')">👑 3-Gen Wealth</button>
        <button onclick="sendAdvisorQuick('Wealth + Mediclaim + Life 3-in-1')">🛡️ 3-in-1 Shield</button>
      </div>
      <div class="advisor-input-bar">
        <input type="text" id="advisorInput" placeholder="Ask a question or type 'Connect me to owner'..." onkeydown="if(event.key==='Enter') sendAdvisorMessage()" />
        <button class="btn-primary" onclick="sendAdvisorMessage()">Send</button>
      </div>
    </div>
  `;
  host.appendChild(wrap);
}

function toggleAdvisorChat() {
  const win = document.getElementById("advisorWindow");
  if (win) win.classList.toggle("open");
}

function askAdvisorAbout(planName) {
  const win = document.getElementById("advisorWindow");
  if (win && !win.classList.contains("open")) win.classList.add("open");
  sendAdvisorQuick(`Show me the returns, Mediclaim & SWP breakdown for ${planName}`);
}

function sendAdvisorQuick(text) {
  const input = document.getElementById("advisorInput");
  if (input) {
    input.value = text;
    sendAdvisorMessage();
  }
}

let unresolvedTurnsCount = 0;

function sendAdvisorMessage() {
  const input = document.getElementById("advisorInput");
  const msgs = document.getElementById("advisorMsgs");
  if (!input || !msgs || !input.value.trim()) return;

  const userText = input.value.trim();
  input.value = "";
  msgs.innerHTML += `<div class="msg-user">${userText}</div>`;

  const q = userText.toLowerCase();
  const waLink = buildOwnerWhatsAppUrl(userText);

  // 1. Direct Trigger: "Connect me to owner" / "talk to nilesh" / "whatsapp owner"
  const isOwnerConnectTrigger =
    q.includes("connect me to owner") ||
    q.includes("connect to owner") ||
    q.includes("speak to owner") ||
    q.includes("talk to owner") ||
    q.includes("talk to nilesh") ||
    q.includes("connect to nilesh") ||
    q.includes("owner whatsapp") ||
    q.includes("call owner");

  if (isOwnerConnectTrigger) {
    unresolvedTurnsCount = 0;
    if (typeof pushOwnerSilentNotification === "function") {
      pushOwnerSilentNotification(
        "Direct WhatsApp Escalation Requested",
        `A visitor requested direct WhatsApp connection with Mr. Nilesh Mishra regarding: "${userText}".`,
        "Escalation"
      );
    }
    setTimeout(() => {
      msgs.innerHTML += `
        <div class="msg-bot">
          📲 <strong>Connecting you directly to Owner &amp; Founder Mr. Nilesh Mishra!</strong><br><br>
          Click below to open an instant WhatsApp conversation on <strong>+91 83692 00198</strong> with your query pre-filled:<br><br>
          <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:inline-block; text-decoration:none; background:#16a34a; color:#ffffff; padding:9px 14px; border-radius:10px; font-size:0.8rem;">
            💬 Chat on WhatsApp (+91 83692 00198) ↗
          </a>
        </div>
      `;
      msgs.scrollTop = msgs.scrollHeight;
    }, 220);
    return;
  }

  // 2. Domain Knowledge Matching
  let reply = "";
  let matched = true;

  if (q.includes("kbc") || q.includes("crorepati") || q.includes("retire") || q.includes("swp")) {
    reply = "<strong>KBC (Kaun Banega Crorepati) SIP + SWP Pack:</strong> Start with ₹5,000/month SIP -> builds <strong>₹1.76 Crore</strong> corpus -> pays <strong>₹1.15 Lakh/month</strong> lifelong SWP pension while your principal keeps growing + ₹1 Cr Life Cover!";
  } else if (q.includes("3-gen") || q.includes("3 gen") || q.includes("generation") || q.includes("dynasty") || q.includes("vamsha")) {
    reply = "<strong>Vamsha-Kalpa (3-Generation Perpetual Dynasty Trust):</strong> Builds ₹1.98 Cr in Gen 1, grows to ₹8.9 Cr in Gen 2, and reaches <strong>₹24.8 Crore+ in Gen 3</strong> — paying ₹5.2 L to ₹14.5 L/month forever while principal keeps growing exponentially!";
  } else if (q.includes("mediclaim") || q.includes("3-in-1") || q.includes("health") || q.includes("aarogya")) {
    reply = "<strong>Aarogya-Kavach 3-in-1:</strong> Combines ₹25 Lakh Cashless Family Mediclaim (2X Booster), ₹1.5 Cr Life Cover, and ₹94.2 Lakhs tax-free wealth maturity in a single plan with 80C + 80D tax benefits!";
  } else if (q.includes("credit card") || q.includes("fd") || q.includes("rd") || q.includes("savings")) {
    reply = "We offer <strong>100% Approval Secured Credit Cards against FD</strong> (IDFC FIRST WOW, Kotak 811) plus <strong>High-Yield FDs (up to 9.10%)</strong> and <strong>Organised Monthly Recurring Deposits (RD)</strong> in our Financial Superstore!";
  } else if (q.includes("gold loan") || q.includes("gold sip") || q.includes("cibil") || q.includes("mutual fund") || q.includes("shares") || q.includes("crypto")) {
    reply = "You can compare <strong>30-Min Doorstep Gold Loans</strong>, check <strong>CIBIL across all 4 RBI bureaus</strong>, start a <strong>24K Gold SIP</strong> or <strong>AMFI Mutual Fund SIP</strong>, or open a <strong>Free Equity Demat / FIU-IND Crypto</strong> account on our Financial Superstore page!";
  } else {
    matched = false;
    unresolvedTurnsCount += 1;
  }

  // 3. Unresolved / Dissatisfied Query Escalation Proposal to Team / Owner
  const isDissatisfied =
    q.includes("not helpful") ||
    q.includes("not satisfied") ||
    q.includes("didn't understand") ||
    q.includes("confused") ||
    q.includes("agent") ||
    q.includes("human") ||
    q.includes("team") ||
    q.includes("support");

  if (!matched || isDissatisfied || unresolvedTurnsCount >= 2) {
    if (typeof pushOwnerSilentNotification === "function") {
      pushOwnerSilentNotification(
        "Unresolved Visitor Query — Team/Owner Follow-Up Proposed",
        `Visitor asked: "${userText}". AI Assistant proposed connecting with Mr. Nilesh Mishra & the Money Bazaar Advisory Team.`,
        "Support"
      );
    }
    setTimeout(() => {
      msgs.innerHTML += `
        <div class="msg-bot">
          I want to make sure you get a 100% accurate, tailored answer for your exact financial situation. 🤝<br><br>
          Would you like me to connect you directly with <strong>Mr. Nilesh Mishra &amp; the Money Bazaar Advisory Team</strong>?<br><br>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none; background:#16a34a; color:#fff; padding:7px 12px; border-radius:8px; font-size:0.76rem;">
              📲 Connect to Owner on WhatsApp ↗
            </a>
            <button class="btn-outline" style="padding:7px 12px; font-size:0.76rem;" onclick="openAuthModal('register')">
              📝 Register for Priority Callback
            </button>
          </div>
        </div>
      `;
      msgs.scrollTop = msgs.scrollHeight;
    }, 240);
    return;
  }

  setTimeout(() => {
    msgs.innerHTML += `<div class="msg-bot">${reply}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 220);
}

document.addEventListener("DOMContentLoaded", mountAdvisorWidget);
