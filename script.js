"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WHATSAPP = "233244993997";

  const menuToggle = $("#menuToggle"), navLinks = $("#navLinks");
  if (menuToggle && navLinks) {
    const closeMenu = () => { navLinks.classList.remove("open"); menuToggle.classList.remove("active"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); };
    menuToggle.addEventListener("click", () => {
      const isOpen = !navLinks.classList.contains("open");
      navLinks.classList.toggle("open", isOpen); menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen)); document.body.classList.toggle("menu-open", isOpen);
    });
    $$("a", navLinks).forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
  }

  const tagEl = $("#rotatingTag");
  if (tagEl && !prefersReducedMotion) {
    const phrases = ["Over 2 Decades of Plumbing", "Sales · Installation · Maintenance", "Water, Done Right"];
    let pi = 0, ci = phrases[0].length, deleting = false;
    const typeLoop = () => {
      const word = phrases[pi]; ci += deleting ? -1 : 1;
      tagEl.textContent = word.slice(0, ci);
      let delay = deleting ? 40 : 90;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 300; }
      setTimeout(typeLoop, delay);
    };
    setTimeout(typeLoop, 1600);
  }

  const progress = $("#progress"), toTop = $("#toTop");
  const updateUI = () => {
    const st = window.scrollY || document.documentElement.scrollTop;
    const sh = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${sh > 0 ? (st / sh) * 100 : 0}%`;
    if (toTop) toTop.classList.toggle("show", st > 400);
  };
  window.addEventListener("scroll", updateUI, { passive: true }); updateUI();
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
  const cards = $$(".card");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } }); }, { threshold: 0.12 });
    cards.forEach(c => obs.observe(c));
  } else cards.forEach(c => c.classList.add("visible"));

  /* WATER RIPPLE — TAP HERO = WATER */
  const heroEl = document.querySelector(".hero");
  if (heroEl && !prefersReducedMotion) {
    heroEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a, button, input, select")) return;
      const rect = heroEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement("span");
      ripple.className = "tap-ripple";
      ripple.style.left = x + "px"; ripple.style.top = y + "px";
      ripple.style.width = "110px"; ripple.style.height = "110px";
      heroEl.appendChild(ripple);
      setTimeout(() => ripple.remove(), 950);
      const ripple2 = document.createElement("span");
      ripple2.className = "tap-ripple";
      ripple2.style.left = x + "px"; ripple2.style.top = y + "px";
      ripple2.style.width = "70px"; ripple2.style.height = "70px";
      ripple2.style.animationDelay = "0.12s";
      heroEl.appendChild(ripple2);
      setTimeout(() => ripple2.remove(), 1100);
    });
  }

  /* FIX 4: QUOTE — No fake price. Request only. */
  let lastQuote = "";
  const quoteBtn = $("#quoteBtn");
  if (quoteBtn) quoteBtn.addEventListener("click", () => {
    const jobLabel = $("#quoteJob").options[$("#quoteJob").selectedIndex].text;
    const locLabel = "Accra — All Parts";
    const urgLabel = { normal: "Normal — This week", urgent: "Urgent — Today / Tomorrow", emergency: "Emergency — Call to confirm" }[$("#quoteUrgency").value];
    lastQuote = `${jobLabel} · ${locLabel} · ${urgLabel}`;
    $("#quoteResult").textContent = `Quote request ready: ${lastQuote}. Send am on WhatsApp — PlumbNet go call you back with a quote. Final price after inspection.`;
  });
  const quoteSend = $("#quoteSend");
  if (quoteSend) quoteSend.addEventListener("click", () => {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello PlumbNet H2O, I want a quote.\n\nQuote request: ${lastQuote || "Not prepared yet"}\n\nPlease call me back with a quote.`)}`, "_blank");
  });

  /* DOC BUILDER */
  function downloadDoc(filename, title, lines) {
    const header = `${title}\nPlumbNet H2O Engineering — Accra, Ghana\nWhatsApp: 0244 993 997\nDate: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}\n\n`;
    const body = lines.map(l => `${l}`).join("\n");
    const footer = `\n\n— — —\nSent from PlumbNet H2O Engineering website.\nFinal price / decision after inspection / interview.\nNote: WhatsApp sends details as text. Attach this DOC yourself inside WhatsApp if you want PlumbNet to have the file.`;
    const blob = new Blob(["\ufeff" + header + body + footer], { type: "application/msword" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function getBookingText() {
    return [
      `Name: ${$("#bkName").value || "-"}`,
      `Phone / WhatsApp: ${$("#bkPhone").value || "-"}`,
      `Location / Address: ${$("#bkLocation").value || "-"}`,
      `Service Needed: ${$("#bkService").value}`,
      `Urgency: ${$("#bkUrgency").value}`,
      `Preferred Date: ${$("#bkDate").value || "Not specified"}`,
      `Problem / Details: ${$("#bkDetails").value || "Not provided"}`,
    ];
  }
  function getApplyText() {
    return [
      `Name: ${$("#apName").value || "-"}`,
      `Phone / WhatsApp: ${$("#apPhone").value || "-"}`,
      `Role Applied For: ${$("#apRole").value}`,
      `Experience: ${$("#apExp").value}`,
      `Location: ${$("#apLocation").value}`,
      `Experience / Skills: ${$("#apSkills").value || "Not provided"}`,
    ];
  }
  /* FIX 2: PDF — Print ONLY this booking / application, not whole site */
  function printOnly(title, lines) {
    const area = $("#print-area");
    if (!area) { window.print(); return; }
    area.innerHTML = `<h2>${title}</h2><p>PlumbNet H2O Engineering — Accra, Ghana · WhatsApp: 0244 993 997</p><p>Date: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p><hr>${lines.map(l => `<p>${l.replace(/</g,"&lt;")}</p>`).join("")}<hr><p>Final price / decision after inspection / interview.</p>`;
    // Give browser a tick to render, then print, then clear
    setTimeout(() => { window.print(); setTimeout(() => { area.innerHTML = ""; }, 500); }, 100);
  }
  const bkDoc = $("#bkDoc");
  if (bkDoc) bkDoc.addEventListener("click", () => {
    if (!$("#bkName").value || !$("#bkPhone").value || !$("#bkLocation").value) { alert("Please fill Name, Phone and Location first."); return; }
    downloadDoc("PlumbNet-Booking.doc", "PLUMBNET H2O — BOOKING REQUEST", getBookingText());
    const hint = $("#bkHint"); if (hint) hint.textContent = "DOC downloaded. Now tap Send on WhatsApp for details — attach the DOC yourself inside WhatsApp if you want PlumbNet to have the file.";
  });
  const bkPdf = $("#bkPdf");
  if (bkPdf) bkPdf.addEventListener("click", () => {
    if (!$("#bkName").value || !$("#bkPhone").value || !$("#bkLocation").value) { alert("Please fill Name, Phone and Location first."); return; }
    alert("This will print ONLY your booking — not the whole site. Choose: Destination → Save as PDF.");
    printOnly("PLUMBNET H2O — BOOKING REQUEST", getBookingText());
  });
  const bkSend = $("#bkSend");
  if (bkSend) bkSend.addEventListener("click", () => {
    if (!$("#bkName").value || !$("#bkPhone").value || !$("#bkLocation").value) { alert("Please fill Name, Phone and Location first."); return; }
    const msg = `Hello PlumbNet H2O, I want to book.\n\n${getBookingText().join("\n")}\n\nI downloaded my DOC copy. If I attach it here, that be the file. Please confirm.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  });
  const apDoc = $("#apDoc");
  if (apDoc) apDoc.addEventListener("click", () => {
    if (!$("#apName").value || !$("#apPhone").value) { alert("Please fill Name and Phone first."); return; }
    downloadDoc("PlumbNet-Application.doc", "PLUMBNET H2O — JOB APPLICATION", getApplyText());
  });
  const apPdf = $("#apPdf");
  if (apPdf) apPdf.addEventListener("click", () => {
    if (!$("#apName").value || !$("#apPhone").value) { alert("Please fill Name and Phone first."); return; }
    alert("This will print ONLY your application — not the whole site. Choose: Destination → Save as PDF.");
    printOnly("PLUMBNET H2O — JOB APPLICATION", getApplyText());
  });
  const apSend = $("#apSend");
  if (apSend) apSend.addEventListener("click", () => {
    if (!$("#apName").value || !$("#apPhone").value) { alert("Please fill Name and Phone first."); return; }
    const msg = `Hello PlumbNet H2O, I want to apply.\n\n${getApplyText().join("\n")}\n\nI downloaded my DOC copy. If I attach it here, that be the file. Please call me.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  /* FIX 5: BOT — Whole-word match only. "this" no go trigger "hi", "know" no go trigger emergency. */
  const assistantButton = $("#pj-ai-btn"), assistantBox = $("#pj-ai-box"), assistantClose = $("#pj-ai-close"), assistantMessages = $("#pj-ai-messages"), assistantInput = $("#pj-ai-text"), assistantSend = $("#pj-ai-send");
  let assistantStarted = false;
  function escapeReg(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function matchesWholeWord(text, keyword){
    // keyword can be phrase like "bore hole" — match whole phrase with word boundaries
    const re = new RegExp(`\\b${escapeReg(keyword)}\\b`, "i");
    return re.test(text);
  }
  const KNOW = [
    { keys: ["price","how much","cost","charge","fee","quote"], answer: "Price depends on job, materials and location in Accra. Send a Quote Request on this page. We give final quote after inspection, before work starts. Want to book?" },
    { keys: ["leak","burst"], answer: "Leak repair na our work — pipe, tap, ceiling, hidden leak. Turn off main valve if e dey burst, then book. We go find am, fix am, test am. Is it emergency now?" },
    { keys: ["blocked","choke","drain","toilet"], answer: "Blocked pipes / WC / drain — we clear am, flush am, make water flow again. Tell me: WC, sink, or main drain?" },
    { keys: ["borehole","bore hole"], answer: "Yes! Borehole drilling + pump + tank + pressure system. We do drilling, installation and maintenance. Where is the site in Accra?" },
    { keys: ["treatment","filter","clean water"], answer: "Yes! Water treatment — filtration, softening, clean & safe water for home & business. Borehole water or pipe water?" },
    { keys: ["heater","hot water","geyser"], answer: "Yes! Electric & solar water heaters — sales, installation, repair. Which one you want: electric or solar?" },
    { keys: ["solar"], answer: "Yes! Solar for water heaters & pumps. We install solar water systems and electrical for pumps. Want quote for solar?" },
    { keys: ["job","apply","work","vacancy","hire","apprentice","helper","electrician","technician"], answer: "We dey hire! Roles: Plumber, Plumber Apprentice / Helper, Electrician, Solar Technician, Borehole / Water Treatment Technician. Fill the Careers form — download DOC copy + send details on WhatsApp. Which role you want?" },
    { keys: ["where","location","accra","based"], answer: "PlumbNet H2O is based in Accra, Ghana — all parts of Accra. Where is your site?" },
    { keys: ["emergency","urgent"], answer: "Emergency? Call now — 0244 993 997 to check availability. If burst pipe, turn off main valve first. Then tell me your location." },
    { keys: ["hello","hi","hey","good morning","good afternoon","good evening"], answer: "Hello! Welcome to PlumbNet H2O Engineering. I fit help with booking, quote, borehole, heater, or job application. Wetin you need today?" },
    { keys: ["thank","thanks"], answer: "You are welcome! Anything else? Booking, quote, or job?" },
  ];
  function findK(msg){ for(const it of KNOW){ if(it.keys.some(k => matchesWholeWord(msg, k))) return it.answer; } return null; }
  function openAssistant() {
    if (!assistantBox || !assistantButton) return;
    assistantBox.classList.add("open"); assistantBox.setAttribute("aria-hidden", "false"); assistantButton.setAttribute("aria-expanded", "true");
    if (!assistantStarted) { assistantStarted = true; addBotMessage("Hello! Welcome to PlumbNet H2O Engineering."); addBotMessage("I fit help with booking, quote, borehole, heater, or job application. Tap one:"); showQuick(["Book a Plumber","How much?","Borehole","Water Heater","Apply for Job"]); }
    setTimeout(() => { if (assistantInput) assistantInput.focus(); }, 200);
  }
  function closeAssistant() { if (!assistantBox || !assistantButton) return; assistantBox.classList.remove("open"); assistantBox.setAttribute("aria-hidden", "true"); assistantButton.setAttribute("aria-expanded", "false"); }
  function addMessage(msg, type = "bot") { if (!assistantMessages) return null; const el = document.createElement("div"); el.className = `pj-msg ${type === "user" ? "pj-user" : "pj-bot"}`; el.textContent = msg; assistantMessages.appendChild(el); assistantMessages.scrollTop = assistantMessages.scrollHeight; return el; }
  function addBotMessage(m) { return addMessage(m, "bot"); }
  function addUserMessage(m) { return addMessage(m, "user"); }
  function showQuick(options) { if (!assistantMessages) return; const c = document.createElement("div"); c.className = "pj-quick"; options.forEach(opt => { const b = document.createElement("button"); b.type = "button"; b.textContent = opt; b.addEventListener("click", () => { c.remove(); handleMsg(opt); }); c.appendChild(b); }); assistantMessages.appendChild(c); assistantMessages.scrollTop = assistantMessages.scrollHeight; }
  function handleMsg(raw) {
    const msg = raw.trim(); if (!msg) return; addUserMessage(msg);
    const n = msg.toLowerCase();
    if (matchesWholeWord(n, "book")) { addBotMessage("Let's book. Go to Booking section, fill Name, Phone, Location, Service — then Download DOC and Send details on WhatsApp. Or tell me: wetin be the problem? Leak, blocked, WC, borehole?"); showQuick(["Leak Repair","Blocked Pipes","WC & Bathroom","Borehole"]); return; }
    const ans = findK(msg);
    if (ans) { addBotMessage(ans); return; }
    addBotMessage("I no fully understand, but I fit help with booking, quote, borehole, heater, or job. Which one you want?");
    showQuick(["Book a Plumber","How much?","Apply for Job"]);
  }
  function sendMsg() { if (!assistantInput) return; const m = assistantInput.value.trim(); if (!m) return; assistantInput.value = ""; handleMsg(m); }
  if (assistantButton) assistantButton.addEventListener("click", () => { if (assistantBox && assistantBox.classList.contains("open")) closeAssistant(); else openAssistant(); });
  if (assistantClose) assistantClose.addEventListener("click", closeAssistant);
  if (assistantSend) assistantSend.addEventListener("click", sendMsg);
  if (assistantInput) assistantInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); sendMsg(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && assistantBox?.classList.contains("open")) closeAssistant(); });
  document.addEventListener("click", (e) => { if (!assistantBox || !assistantBox.classList.contains("open")) return; if (assistantBox.contains(e.target) || assistantButton.contains(e.target)) return; closeAssistant(); });

  document.documentElement.classList.add("js-ready");
});