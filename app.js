// Salva Tent Making website settings.
// IMPORTANT: Replace this with your WhatsApp number in international format.
// Philippines example: 639171234567 (no +, spaces, or dashes).
const WHATSAPP_NUMBER = "63XXXXXXXXXX";

// Demo-only admin password. Change it before testing.
// This is NOT secure authentication; the password is visible in browser source.
const ADMIN_PASSWORD = "ChangeThisPassword123!";

const STORAGE_KEY = "salvaTentInquiries_v1";
const $ = (selector) => document.querySelector(selector);

function getInquiries() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveInquiries(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}
function openWhatsApp(message) {
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please set your real WhatsApp number in app.js first. Use country code 63 and your number without the first 0.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

$("#year").textContent = new Date().getFullYear();
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const isOpen = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
});
$("#mainNav").querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  $("#mainNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}));

const contactMessage = "Hello Salva Tent Making! I would like to ask about your tent services and request a quotation.";
$("#contactWhatsApp").addEventListener("click", (event) => {
  event.preventDefault();
  openWhatsApp(contactMessage);
});

$("#quoteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  const inquiry = {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    status: "New",
    ...data
  };
  const all = getInquiries();
  all.unshift(inquiry);
  saveInquiries(all);

  const message = [
    "NEW QUOTATION REQUEST — SALVA TENT MAKING",
    `Name: ${data.name}`,
    `Mobile: ${data.phone}`,
    `Service: ${data.service}`,
    `Preferred date: ${data.date || "Not specified"}`,
    `Location: ${data.location}`,
    `Project details: ${data.details}`
  ].join("\n");
  $("#formStatus").textContent = "Your inquiry is ready. WhatsApp will open so you can send it to Salva Tent Making.";
  openWhatsApp(message);
  event.currentTarget.reset();
});

const modal = $("#adminModal");
function showAdmin() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  $("#adminLogin").hidden = false;
  $("#adminDashboard").hidden = true;
  $("#adminPassword").value = "";
  $("#adminError").textContent = "";
}
function closeAdmin() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
$("#adminOpen").addEventListener("click", showAdmin);
$("#adminClose").addEventListener("click", closeAdmin);
modal.addEventListener("click", e => { if (e.target === modal) closeAdmin(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAdmin(); });

$("#adminLoginBtn").addEventListener("click", () => {
  if ($("#adminPassword").value === ADMIN_PASSWORD) {
    $("#adminLogin").hidden = true;
    $("#adminDashboard").hidden = false;
    renderInquiries();
  } else {
    $("#adminError").textContent = "Incorrect password. Check ADMIN_PASSWORD in app.js.";
  }
});
$("#adminPassword").addEventListener("keydown", e => { if (e.key === "Enter") $("#adminLoginBtn").click(); });
$("#adminLogout").addEventListener("click", showAdmin);

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderInquiries() {
  const inquiries = getInquiries();
  $("#totalInquiries").textContent = inquiries.length;
  $("#newInquiries").textContent = inquiries.filter(x => x.status === "New").length;
  const list = $("#inquiryList");
  if (!inquiries.length) {
    list.innerHTML = '<div class="empty-state">No inquiries saved in this browser yet. Test the quotation form to see one here.</div>';
    return;
  }
  list.innerHTML = inquiries.map(item => `
    <article class="inquiry-card">
      <button type="button" data-delete="${item.id}" aria-label="Delete inquiry">Delete ×</button>
      <strong>${escapeHtml(item.name)}</strong>
      <p>${escapeHtml(item.service)} · ${escapeHtml(item.phone)}</p>
      <p>Location: ${escapeHtml(item.location)} · Date: ${escapeHtml(item.date || "Not specified")}</p>
      <p>${escapeHtml(item.details)}</p>
      <label>Status <select data-status="${item.id}">
        ${["New","Contacted","Quoted","Booked","Completed","Cancelled"].map(s => `<option ${item.status === s ? "selected" : ""}>${s}</option>`).join("")}
      </select></label>
      <small>${new Date(item.createdAt).toLocaleString()}</small>
    </article>`).join("");
  list.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", () => {
    if (!confirm("Delete this inquiry from this browser?")) return;
    saveInquiries(getInquiries().filter(x => String(x.id) !== button.dataset.delete));
    renderInquiries();
  }));
  list.querySelectorAll("[data-status]").forEach(select => select.addEventListener("change", () => {
    const all = getInquiries();
    const item = all.find(x => String(x.id) === select.dataset.status);
    if (item) item.status = select.value;
    saveInquiries(all);
    renderInquiries();
  }));
}
$("#exportCsv").addEventListener("click", () => {
  const items = getInquiries();
  if (!items.length) { alert("There are no inquiries to export."); return; }
  const fields = ["createdAt","name","phone","service","date","location","details","status"];
  const csvCell = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [fields.join(","), ...items.map(item => fields.map(f => csvCell(item[f])).join(","))].join("\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "salva-tent-inquiries.csv"; link.click();
  URL.revokeObjectURL(url);
});
