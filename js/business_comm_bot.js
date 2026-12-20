// ============================================================================
// MONEY BAZAAR — BUSINESS COMMUNICATION & WHATSAPP BROADCAST BOT (v6.2)
// Exclusive to Owner Controller Dashboard (Mr. Nilesh Mishra)
// Supports:
//  - Contact File Upload (.csv, .txt, .vcf) with automatic phone/name parsing
//  - Direct manual TO list / quick import from Registered Clients Vault
//  - Rich text message composer with {{name}} personalization token
//  - Multiple attachments (PDF, Images, Documents) with file preview & cloud link/API dispatch
//  - One-click WhatsApp Broadcast via:
//      (A) Official WhatsApp Business Cloud API (Meta Graph API) for true silent 1-click bulk send
//      (B) Direct WhatsApp Web Queue Mode (wa.me) when no API token is configured yet
// ============================================================================

const MB_COMM_LOGS_KEY = "mb_comm_bot_logs_v62";
const MB_WA_API_CFG_KEY = "mb_wa_cloud_api_cfg_v62";

let commBotContacts = [];       // [{ name, phone, selected }]
let commBotAttachments = [];    // [{ name, type, size, dataUrl, fileObj }]
let commBotSending = false;

function getWaApiConfig() {
  try {
    return JSON.parse(localStorage.getItem(MB_WA_API_CFG_KEY) || "null") || {
      phoneNumberId: "",
      accessToken: "",
      apiVersion: "v21.0"
    };
  } catch (e) {
    return { phoneNumberId: "", accessToken: "", apiVersion: "v21.0" };
  }
}

function saveWaApiConfig(cfg) {
  localStorage.setItem(MB_WA_API_CFG_KEY, JSON.stringify(cfg));
}

function getCommLogs() {
  try {
    return JSON.parse(localStorage.getItem(MB_COMM_LOGS_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function pushCommLog(entry) {
  const logs = getCommLogs();
  logs.unshift({
    id: "MSG-" + Math.floor(1000 + Math.random() * 9000),
    timestamp: new Date().toLocaleString("en-IN"),
    ...entry
  });
  localStorage.setItem(MB_COMM_LOGS_KEY, JSON.stringify(logs.slice(0, 100)));
}

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/[^0-9]/g, "");
  if (digits.length === 10) return "91" + digits; // Default India country code
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return "";
}

function parseContactsFromText(content, fileName = "") {
  const ext = fileName.toLowerCase().split(".").pop();
  const parsed = [];
  const seen = new Set();

  if (ext === "vcf" || content.includes("BEGIN:VCARD")) {
    const cards = content.split(/BEGIN:VCARD/i);
    cards.forEach(card => {
      const fnMatch = card.match(/FN[^:]*:(.+)/i);
      const telMatches = card.match(/TEL[^:]*:([^
]+)/gi) || [];
      const name = fnMatch ? fnMatch[1].trim() : "Business Contact";
      telMatches.forEach(tm => {
        const rawPhone = tm.split(":").slice(1).join(":");
        const phone = normalizePhone(rawPhone);
        if (phone && !seen.has(phone)) {
          seen.add(phone);
          parsed.push({ name, phone, selected: true });
        }
      });
    });
    return parsed;
  }

  // CSV or TXT parsing
  const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  lines.forEach((line, idx) => {
    // Skip obvious CSV header row
    if (idx === 0 && /name|phone|mobile|whatsapp|number/i.test(line) && !/\d{8,}/.test(line)) {
      return;
    }
    const cols = line.split(/[;,\t]/).map(c => c.replace(/^["']|["']$/g, "").trim());
    let foundPhone = "";
    let foundName = "";
    cols.forEach(col => {
      const p = normalizePhone(col);
      if (!foundPhone && p.length >= 10) {
        foundPhone = p;
      } else if (!foundName && col && !/^[+\d\s()-]+$/.test(col)) {
        foundName = col;
      }
    });
    if (foundPhone && !seen.has(foundPhone)) {
      seen.add(foundPhone);
      parsed.push({ name: foundName || "Valued Client", phone: foundPhone, selected: true });
    }
  });

  return parsed;
}

function handleContactFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const text = e.target.result || "";
    const newContacts = parseContactsFromText(text, file.name);
    if (newContacts.length === 0) {
      alert("No valid phone numbers found in " + file.name + ". Use a .CSV, .TXT, or .VCF file with 10-12 digit numbers.");
      return;
    }
    const existingPhones = new Set(commBotContacts.map(c => c.phone));
    let added = 0;
    newContacts.forEach(c => {
      if (!existingPhones.has(c.phone)) {
        commBotContacts.push(c);
        existingPhones.add(c.phone);
        added++;
      }
    });
    renderCommBotContactsUI();
    alert(`Loaded ${added} unique business contacts from "${file.name}" into the TO section!`);
  };
  reader.readAsText(file);
  event.target.value = "";
}

function importRegisteredClientsToBot() {
  if (typeof getRegisteredClients !== "function") return;
  const clients = getRegisteredClients();
  const existing = new Set(commBotContacts.map(c => c.phone));
  let added = 0;
  clients.forEach(c => {
    const phone = normalizePhone(c.whatsapp || c.phone);
    if (phone && !existing.has(phone)) {
      commBotContacts.push({ name: c.name || "Client", phone, selected: true });
      existing.add(phone);
      added++;
    }
  });
  renderCommBotContactsUI();
  alert(`Imported ${added} registered Money Bazaar client(s) into the TO list.`);
}

function addManualContactsToBot() {
  const input = document.getElementById("commManualTo");
  if (!input || !input.value.trim()) return;
  const parsed = parseContactsFromText(input.value.trim(), "manual.txt");
  const existing = new Set(commBotContacts.map(c => c.phone));
  parsed.forEach(c => {
    if (!existing.has(c.phone)) {
      commBotContacts.push(c);
      existing.add(c.phone);
    }
  });
  input.value = "";
  renderCommBotContactsUI();
}

function toggleCommContact(idx) {
  if (commBotContacts[idx]) {
    commBotContacts[idx].selected = !commBotContacts[idx].selected;
    renderCommBotContactsUI();
  }
}

function clearCommContacts() {
  commBotContacts = [];
  renderCommBotContactsUI();
}

function handleBotAttachmentsUpload(event) {
  const files = Array.from(event.target.files || []);
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function (e) {
      commBotAttachments.push({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: Math.round(file.size / 1024) + " KB",
        dataUrl: e.target.result,
        fileObj: file
      });
      renderCommBotAttachmentsUI();
    };
    reader.readAsDataURL(file);
  });
  event.target.value = "";
}

function removeBotAttachment(idx) {
  commBotAttachments.splice(idx, 1);
  renderCommBotAttachmentsUI();
}

function formatBotMessageForClient(template, contact) {
  return (template || "")
    .replace(/\{\{\s*name\s*\}\}/gi, contact.name || "Valued Client")
    .replace(/\{\{\s*phone\s*\}\}/gi, contact.phone || "");
}

function renderCommBotContactsUI() {
  const box = document.getElementById("commContactsList");
  const countBadge = document.getElementById("commToCount");
  if (!box) return;

  const selectedCount = commBotContacts.filter(c => c.selected).length;
  if (countBadge) countBadge.textContent = `${selectedCount} / ${commBotContacts.length} Selected`;

  if (commBotContacts.length === 0) {
    box.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); padding:10px;">No contacts loaded yet. Upload a CSV/TXT/VCF file, import Registered Clients, or type numbers above.</div>`;
    return;
  }

  box.innerHTML = commBotContacts.map((c, i) => `
    <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 10px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:8px; font-size:0.8rem; cursor:pointer;">
      <span style="display:flex; align-items:center; gap:8px;">
        <input type="checkbox" ${c.selected ? "checked" : ""} onchange="toggleCommContact(${i})" />
        <strong>${c.name}</strong>
      </span>
      <span style="color:var(--primary); font-weight:700;">+${c.phone}</span>
    </label>
  `).join("");
}

function renderCommBotAttachmentsUI() {
  const box = document.getElementById("commAttachmentsList");
  if (!box) return;

  if (commBotAttachments.length === 0) {
    box.innerHTML = `<div style="font-size:0.78rem; color:var(--text-muted);">No attachments added yet (supports PDF, PNG, JPG, DOCX, XLSX).</div>`;
    return;
  }

  box.innerHTML = commBotAttachments.map((att, i) => {
    const isImg = att.type.startsWith("image/");
    const icon = att.type.includes("pdf") ? "📄 PDF" : isImg ? "🖼️ Image" : "📎 Doc";
    return `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:10px; font-size:0.78rem;">
        <div style="display:flex; align-items:center; gap:8px;">
          ${isImg ? `<img src="${att.dataUrl}" alt="${att.name}" style="width:32px; height:32px; object-fit:cover; border-radius:6px;" />` : `<span class="wealth-pill">${icon}</span>`}
          <div>
            <strong>${att.name}</strong>
            <div style="color:var(--text-muted); font-size:0.72rem;">${att.size}</div>
          </div>
        </div>
        <button class="btn-outline" style="padding:3px 8px; font-size:0.72rem;" onclick="removeBotAttachment(${i})">✕ Remove</button>
      </div>
    `;
  }).join("");
}

function renderCommBotLogsUI() {
  const box = document.getElementById("commBotLogs");
  if (!box) return;
  const logs = getCommLogs();
  if (logs.length === 0) {
    box.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted);">No broadcasts sent yet.</div>`;
    return;
  }
  box.innerHTML = logs.slice(0, 12).map(l => `
    <div style="padding:9px 12px; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:10px; font-size:0.78rem;">
      <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <strong>${l.mode} • ${l.recipientCount} Contact(s) • ${l.attachmentCount} Attachment(s)</strong>
        <small style="color:var(--text-muted);">${l.timestamp}</small>
      </div>
      <div style="color:var(--text-muted); margin-top:3px;">${l.preview}</div>
    </div>
  `).join("");
}

function saveWaApiSettingsFromUI() {
  const cfg = {
    phoneNumberId: (document.getElementById("waPhoneId")?.value || "").trim(),
    accessToken: (document.getElementById("waAccessToken")?.value || "").trim(),
    apiVersion: "v21.0"
  };
  saveWaApiConfig(cfg);
  alert(cfg.phoneNumberId && cfg.accessToken
    ? "Official WhatsApp Cloud API saved! One-click send will now dispatch silently in the background."
    : "API fields cleared. Bot will use WhatsApp Web Direct Queue mode (wa.me).");
}

async function sendViaMetaCloudApi(cfg, recipient, messageText, attachments) {
  const endpoint = `https://graph.facebook.com/${cfg.apiVersion || "v21.0"}/${cfg.phoneNumberId}/messages`;

  // 1. Send main text message
  const textRes = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${cfg.accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: recipient.phone,
      type: "text",
      text: { body: messageText }
    })
  });

  if (!textRes.ok) {
    throw new Error(`Text API error ${textRes.status}`);
  }

  // 2. Upload & send each attachment (PDF / Image / Doc)
  for (const att of attachments) {
    const mediaForm = new FormData();
    mediaForm.append("messaging_product", "whatsapp");
    mediaForm.append("file", att.fileObj, att.name);

    const uploadRes = await fetch(`https://graph.facebook.com/${cfg.apiVersion || "v21.0"}/${cfg.phoneNumberId}/media`, {
      method: "POST",
      headers: { "Authorization": `Bearer ${cfg.accessToken}` },
      body: mediaForm
    });
    if (!uploadRes.ok) continue;
    const uploadData = await uploadRes.json();
    const mediaId = uploadData.id;
    if (!mediaId) continue;

    const mediaType = att.type.startsWith("image/") ? "image" : "document";
    await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${cfg.accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: recipient.phone,
        type: mediaType,
        [mediaType]: mediaType === "document"
          ? { id: mediaId, filename: att.name }
          : { id: mediaId }
      })
    });
  }
}

async function triggerOneClickWhatsAppBroadcast() {
  if (commBotSending) return;
  const recipients = commBotContacts.filter(c => c.selected);
  const template = (document.getElementById("commMessageText")?.value || "").trim();
  const statusEl = document.getElementById("commSendStatus");

  if (recipients.length === 0) {
    alert("Please upload a contact file or add at least one WhatsApp number in the TO section.");
    return;
  }
  if (!template && commBotAttachments.length === 0) {
    alert("Please enter a message or attach at least one PDF, image, or document.");
    return;
  }

  const cfg = getWaApiConfig();
  const useCloudApi = Boolean(cfg.phoneNumberId && cfg.accessToken);
  commBotSending = true;

  if (useCloudApi) {
    let ok = 0;
    let fail = 0;
    for (const r of recipients) {
      if (statusEl) statusEl.textContent = `Sending via WhatsApp Cloud API (${ok + fail + 1}/${recipients.length})...`;
      try {
        await sendViaMetaCloudApi(cfg, r, formatBotMessageForClient(template, r), commBotAttachments);
        ok++;
      } catch (err) {
        console.warn("Cloud API send failed for", r.phone, err);
        fail++;
      }
    }
    pushCommLog({
      mode: "WhatsApp Cloud API",
      recipientCount: ok,
      attachmentCount: commBotAttachments.length,
      preview: template.slice(0, 110) || "[Attachments Only]"
    });
    if (typeof pushOwnerSilentNotification === "function") {
      pushOwnerSilentNotification(
        `Bulk WhatsApp Broadcast Completed (${ok} Sent, ${fail} Failed)`,
        `Dispatched to ${ok} contacts with ${commBotAttachments.length} attachment(s).`,
        "Business Comm Bot"
      );
    }
    if (statusEl) statusEl.textContent = `✅ Done! Sent: ${ok}, Failed: ${fail}`;
  } else {
    // Instant WhatsApp Web Queue Fallback (works with zero API setup)
    const attNote = commBotAttachments.length > 0
      ? `\n\n[Attachments ready to attach from your device: ${commBotAttachments.map(a => a.name).join(", ")}]`
      : "";
    const queueBox = document.getElementById("commWaQueueLinks");
    if (queueBox) {
      queueBox.innerHTML = `
        <div style="margin-top:10px; padding:12px; background:var(--bg-surface-alt); border:1px solid var(--secondary); border-radius:10px;">
          <strong style="color:var(--primary); font-size:0.84rem;">⚡ Instant WhatsApp Dispatch Queue (${recipients.length} Ready):</strong>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
            ${recipients.map(r => {
              const msg = formatBotMessageForClient(template, r) + attNote;
              return `<a href="https://wa.me/${r.phone}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none; background:#16a34a; font-size:0.75rem; padding:6px 10px;">📲 ${r.name} (+${r.phone}) ↗</a>`;
            }).join("")}
          </div>
        </div>
      `;
    }
    // Open the first recipient tab automatically on click
    const first = recipients[0];
    const firstMsg = formatBotMessageForClient(template, first) + attNote;
    window.open(`https://wa.me/${first.phone}?text=${encodeURIComponent(firstMsg)}`, "_blank", "noopener,noreferrer");

    pushCommLog({
      mode: "WhatsApp Web Queue",
      recipientCount: recipients.length,
      attachmentCount: commBotAttachments.length,
      preview: template.slice(0, 110) || "[Attachments Only]"
    });
    if (statusEl) statusEl.textContent = `✅ Ready! Opened first chat (${first.name}) + generated ${recipients.length} direct WhatsApp send buttons below.`;
  }

  commBotSending = false;
  renderCommBotLogsUI();
}

function renderBusinessCommBotTab(container) {
  const cfg = getWaApiConfig();
  container.innerHTML = `
    <div class="compare-panel" style="margin-bottom:18px; border-left:4px solid #16a34a;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <span class="usp-badge" style="background:#16a34a; color:#fff;">📲 Business Communication Bot • One-Click WhatsApp</span>
          <h3 style="color:var(--primary); margin-top:6px;">Upload Contact File, Compose Message / Attachments &amp; Broadcast</h3>
          <p style="font-size:0.8rem; color:var(--text-muted);">Supports <strong>.CSV, .TXT &amp; .VCF</strong> contact files, personalized <code>{{name}}</code> tokens, and multiple <strong>PDF, Image &amp; Document</strong> attachments.</p>
        </div>
        <span class="wealth-pill" id="commToCount">0 / 0 Selected</span>
      </div>

      <!-- STEP 1: TO SECTION (CONTACT FILE UPLOAD + MANUAL + CRM IMPORT) -->
      <div style="background:var(--bg-surface-alt); padding:14px; border-radius:12px; border:1px solid var(--border-color); margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong style="color:var(--primary); font-size:0.88rem;">1. TO Section — Upload Business Contact File</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <label class="btn-primary" style="cursor:pointer; font-size:0.78rem; padding:7px 12px;">
              📂 Upload CSV / TXT / VCF
              <input type="file" accept=".csv,.txt,.vcf" onchange="handleContactFileUpload(event)" style="display:none;" />
            </label>
            <button class="btn-outline" style="font-size:0.78rem; padding:7px 12px;" onclick="importRegisteredClientsToBot()">👥 Import Registered Clients</button>
            <button class="btn-outline" style="font-size:0.78rem; padding:7px 12px;" onclick="clearCommContacts()">Clear List</button>
          </div>
        </div>
        <div style="display:flex; gap:8px; margin-bottom:10px;">
          <input id="commManualTo" placeholder="Or add manual contact(s): e.g. Rajesh Kumar, 9820144510" style="flex:1; padding:9px; border-radius:9px; border:1px solid var(--border-color); font-size:0.82rem;" />
          <button class="btn-outline" onclick="addManualContactsToBot()">+ Add</button>
        </div>
        <div id="commContactsList" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:8px; max-height:170px; overflow-y:auto;"></div>
      </div>

      <!-- STEP 2: MESSAGE CONTENT & MULTIPLE ATTACHMENTS -->
      <div style="background:var(--bg-surface-alt); padding:14px; border-radius:12px; border:1px solid var(--border-color); margin-bottom:14px;">
        <strong style="color:var(--primary); font-size:0.88rem; display:block; margin-bottom:8px;">2. Message Content &amp; Multiple Attachments (PDF, Pictures, Documents)</strong>
        <textarea id="commMessageText" rows="5" placeholder="Namaste {{name}}! 🙏 Greetings from Mr. Nilesh Mishra — Money Bazaar. Explore our latest KBC Crorepati SIP+SWP &amp; 3-in-1 Wealth Shield..." style="width:100%; padding:11px; border-radius:10px; border:1px solid var(--border-color); font-family:inherit; font-size:0.86rem; margin-bottom:10px;"></textarea>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <label class="btn-outline" style="cursor:pointer; font-size:0.8rem; padding:8px 14px;">
            📎 Add Multiple Attachments (PDF / Image / Doc)
            <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.csv,.txt" onchange="handleBotAttachmentsUpload(event)" style="display:none;" />
          </label>
          <small style="color:var(--text-muted);">Tip: Use <code>{{name}}</code> to automatically insert each contact's name.</small>
        </div>
        <div id="commAttachmentsList" style="display:flex; flex-direction:column; gap:6px;"></div>
      </div>

      <!-- STEP 3: ONE-CLICK SEND -->
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <button class="btn-primary" style="background:#16a34a; color:#fff; padding:12px 24px; font-size:0.95rem;" onclick="triggerOneClickWhatsAppBroadcast()">
          🚀 One-Click Send WhatsApp Broadcast
        </button>
        <span id="commSendStatus" style="font-size:0.82rem; font-weight:700; color:var(--primary);"></span>
      </div>
      <div id="commWaQueueLinks"></div>
    </div>

    <!-- OPTIONAL OFFICIAL WHATSAPP CLOUD API CONFIG -->
    <div class="compare-panel" style="margin-bottom:18px;">
      <h4 style="color:var(--primary); margin-bottom:4px;">⚙️ Optional: Official WhatsApp Business Cloud API (True Silent Bulk Send + Media)</h4>
      <p style="font-size:0.78rem; color:var(--text-muted); margin-bottom:10px;">Leave blank to use instant WhatsApp Web Queue links (<code>wa.me</code>). Paste your Meta Cloud API Phone Number ID &amp; Access Token to send text + PDF/image attachments directly without opening browser tabs.</p>
      <div style="display:grid; grid-template-columns:1fr 1fr auto; gap:10px; align-items:center;">
        <input id="waPhoneId" value="${cfg.phoneNumberId || ""}" placeholder="Meta Phone Number ID" style="padding:9px; border-radius:9px; border:1px solid var(--border-color); font-size:0.8rem;" />
        <input id="waAccessToken" type="password" value="${cfg.accessToken || ""}" placeholder="Meta Permanent Access Token" style="padding:9px; border-radius:9px; border:1px solid var(--border-color); font-size:0.8rem;" />
        <button class="btn-outline" onclick="saveWaApiSettingsFromUI()">Save API</button>
      </div>
    </div>

    <!-- BROADCAST LOG -->
    <div class="compare-panel">
      <h4 style="color:var(--primary); margin-bottom:8px;">📋 Recent Broadcast History</h4>
      <div id="commBotLogs" style="display:flex; flex-direction:column; gap:8px;"></div>
    </div>
  `;

  renderCommBotContactsUI();
  renderCommBotAttachmentsUI();
  renderCommBotLogsUI();
}
