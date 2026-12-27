"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const WHATSAPP = "233244993997";
  const EMAIL = "plumbnet10@gmail.com";

  // Mobile menu
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  if (menuToggle && navLinks) {
    const closeMenu = () => { navLinks.classList.remove("open"); menuToggle.classList.remove("active"); };
    menuToggle.addEventListener("click", () => {
      const isOpen = !navLinks.classList.contains("open");
      navLinks.classList.toggle("open", isOpen);
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    $$("a", navLinks).forEach(a => a.addEventListener("click", closeMenu));
  }

  // Auto-tick service(s) from services.html link
  const params = new URLSearchParams(location.search);
  if (params.get("service")) {
    const wanted = params.get("service").split(",").map(s => s.trim());
    wanted.forEach(name => {
      const box = document.querySelector(`#bkServices input[value="${CSS.escape(name)}"]`);
      if (box) box.checked = true;
    });
  }

  // Back to top - instant, no smooth scroll
  const toTop = $("#toTop");
  window.addEventListener("scroll", () => { if (toTop) toTop.classList.toggle("show", window.scrollY > 400); });
  if (toTop) toTop.addEventListener("click", () => window.scrollTo(0, 0));

  // QUOTE PAGE
  let lastQuote = "";
  const quoteBtn = $("#quoteBtn");
  if (quoteBtn) quoteBtn.addEventListener("click", () => {
    const jobLabel = $("#quoteJob").options[$("#quoteJob").selectedIndex].text;
    const urgLabel = { normal: "Normal — This week", urgent: "Urgent — Today / Tomorrow", emergency: "Emergency — Call to confirm" }[$("#quoteUrgency").value];
    lastQuote = `${jobLabel}, Accra, All Parts, ${urgLabel}`;
    $("#quoteResult").textContent = `Quote request ready: ${lastQuote}. Send it on WhatsApp — PlumbNet will call you back. Final price after inspection.`;
  });
  const quoteSend = $("#quoteSend");
  if (quoteSend) quoteSend.addEventListener("click", () => {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello PlumbNet H2O, I want a quote.\n\nQuote request: ${lastQuote || "Not prepared yet"}\n\nPlease call me back.`)}`, "_blank");
  });

  // Download as .doc - used for Careers only
  function downloadDoc(filename, title, lines) {
    const header = `${title}\nPlumbNet H2O Engineering — Accra, Ghana\nWhatsApp: 0244 993 997 | Email: ${EMAIL}\nDate: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}\n\n`;
    const body = lines.join("\n");
    const footer = `\n\n— — —\nSent from PlumbNet H2O Engineering website.\nFinal price / decision after inspection / interview.`;
    const blob = new Blob(["\ufeff" + header + body + footer], { type: "application/msword" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // BOOKING - Get text
  function getBookingText() {
    const picked = [...document.querySelectorAll("#bkServices input:checked")].map(c => c.value);
    const serviceLine = picked.length ? picked.join(", ") : "Not selected";
    const freq = $("#bkFrequency") ? $("#bkFrequency").value : "One-time — 1 visit";
    const otherDates = $("#bkOtherDates") ? ($("#bkOtherDates").value || "-") : "-";
    return [
      `Name: ${$("#bkName").value || "-"}`,
      `Phone / WhatsApp: ${$("#bkPhone").value || "-"}`,
      `Location / Address: ${$("#bkLocation").value || "-"}`,
      `Services Needed: ${serviceLine}`,
      `Urgency: ${$("#bkUrgency") ? $("#bkUrgency").value : "-"}`,
      `How Often: ${freq}`,
      `Preferred Date: ${$("#bkDate").value || "Not specified"}`,
      `Other Dates / Weeks: ${otherDates}`,
      `Problem / Details: ${$("#bkDetails").value || "Not provided"}`
    ];
  }

  // CAREERS - Get text
  function getApplyText() {
    return [
      `Name: ${$("#apName").value || "-"}`,
      `Phone / WhatsApp: ${$("#apPhone").value || "-"}`,
      `Role Applied For: ${$("#apRole").value}`,
      `Experience: ${$("#apExp").value}`,
      `Location: ${$("#apLocation").value || "-"}`,
      `Experience / Skills: ${$("#apSkills").value || "Not provided"}`
    ];
  }

  // Print only - used for Careers only
  function printOnly(title, lines) {
    const area = $("#print-area");
    if (!area) { window.print(); return; }
    area.innerHTML = `<h2>${title}</h2><p>PlumbNet H2O Engineering — Accra, WhatsApp: 0244 993 997, Email: ${EMAIL}</p><p>Date: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p><hr>${lines.map(l => `<p>${l.replace(/</g, "&lt;")}</p>`).join("")}<hr><p>Final price / decision after inspection / interview.</p>`;
    window.print();
  }
  window.addEventListener("afterprint", () => { const a = $("#print-area"); if (a) a.innerHTML = ""; });

  // BOOKING validation
  function bookingValid() {
    if (!$("#bkName").value || !$("#bkPhone").value || !$("#bkLocation").value) { alert("Please fill Name, Phone and Location first."); return false; }
    const picked = [...document.querySelectorAll("#bkServices input:checked")];
    if (document.querySelector("#bkServices") && picked.length === 0) { alert("Please tick at least 1 service."); return false; }
    return true;
  }

  // NEW - PROPER NICE PDF - Booking only - new PlumbNet colours: navy + brick, no teal
  function generateBookingPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });

    // Header Bar - navy
    doc.setFillColor(16, 26, 38);
    doc.rect(0, 0, 210, 38, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("PlumbNet", 14, 16);
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text("H2O ENGINEERING", 14, 22);
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("BOOKING REQUEST", 150, 16);
    doc.text("Accra, Ghana", 150, 22);
    doc.text("0244 993 997", 150, 28);

    // Title
    doc.setTextColor(16, 26, 38);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Booking Details", 14, 50);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(91, 107, 128);
    doc.text("Date: " + new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), 14, 57);

    // Line - brick
    doc.setDrawColor(166, 43, 31);
    doc.setLineWidth(0.8);
    doc.line(14, 62, 196, 62);

    // Body - Big and Clean
    const lines = getBookingText();
    let y = 72;
    doc.setTextColor(14, 30, 50);
    lines.forEach(line => {
      const parts = line.split(": ");
      const label = parts[0] + ":";
      const value = parts.slice(1).join(": ") || "-";
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(label, 14, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      const wrapped = doc.splitTextToSize(value, 115);
      doc.text(wrapped, 65, y);
      y += Math.max(wrapped.length * 7, 10) + 4;
      doc.setDrawColor(220, 227, 234);
      doc.setLineWidth(0.3);
      doc.line(14, y, 196, y);
      y += 6;
    });

    // Footer
    y += 4;
    doc.setFillColor(246, 245, 241);
    doc.rect(14, y, 182, 22, "F");
    doc.setTextColor(16, 26, 38);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Thank you for choosing PlumbNet H2O Engineering.", 18, y + 9);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Final price after inspection. We will call you to confirm.", 18, y + 16);
    doc.setTextColor(91, 107, 128);
    doc.setFontSize(9);
    doc.text("PlumbNet H2O Engineering  |  GE-177-3880, Ashongman, Accra  |  plumbnet10@gmail.com", 14, 282);
    return doc;
  }

  // BOOKING buttons - NO Send PDF, NO Print, NO Doc
  const bkDownloadPdf = $("#bkDownloadPdf");
  if (bkDownloadPdf) bkDownloadPdf.addEventListener("click", () => {
    if (!bookingValid()) return;
    generateBookingPDF().save("PlumbNet-Booking.pdf");
  });

  const bkSend = $("#bkSend");
  if (bkSend) bkSend.addEventListener("click", () => {
    if (!bookingValid()) return;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello PlumbNet H2O, I want to book.\n\n${getBookingText().join("\n")}\n\nPlease confirm.`)}`, "_blank");
  });

  const bkEmail = $("#bkEmail");
  if (bkEmail) bkEmail.addEventListener("click", () => {
    if (!bookingValid()) return;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("PlumbNet Booking Request — " + $("#bkName").value)}&body=${encodeURIComponent(`Hello PlumbNet H2O, I want to book.\n\n${getBookingText().join("\n")}\n\nPlease confirm.`)}`;
  });

  // CAREERS buttons
  function applyValid() {
    if (!$("#apName").value || !$("#apPhone").value) { alert("Please fill Name and Phone first."); return false; }
    return true;
  }
  const apDoc = $("#apDoc");
  if (apDoc) apDoc.addEventListener("click", () => { if (!applyValid()) return; downloadDoc("PlumbNet-Application.doc", "PLUMBNET H2O — JOB APPLICATION", getApplyText()); });
  const apPdf = $("#apPdf");
  if (apPdf) apPdf.addEventListener("click", () => { if (!applyValid()) return; alert("This will print ONLY your application. Choose: Destination → Save as PDF."); printOnly("PLUMBNET H2O — JOB APPLICATION", getApplyText()); });
  const apSend = $("#apSend");
  if (apSend) apSend.addEventListener("click", () => { if (!applyValid()) return; window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello PlumbNet H2O, I want to apply.\n\n${getApplyText().join("\n")}\n\nPlease call me.`)}`, "_blank"); });
  const apEmail = $("#apEmail");
  if (apEmail) apEmail.addEventListener("click", () => { if (!applyValid()) return; window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("PlumbNet Job Application — " + $("#apName").value)}&body=${encodeURIComponent(`Hello PlumbNet H2O, I want to apply.\n\n${getApplyText().join("\n")}\n\nPlease call me.`)}`; });
});