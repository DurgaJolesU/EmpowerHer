// ========================
// Toggle Menu
// ========================
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
  });
}

// ========================
// Routine Planning Demo
// ========================
const routineForm = document.getElementById("routineForm");
if (routineForm) {
  routineForm.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("distance").textContent = "5.4 km";
    document.getElementById("eta").textContent = "18 mins";
    document.getElementById("safety").textContent = "Safe ✅";
    document.getElementById("results").style.display = "flex";
  });
}

// ========================
// Safety Monitoring Demo
// ========================
const monitorBtn = document.getElementById("startMonitoring");
if (monitorBtn) {
  monitorBtn.addEventListener("click", () => {
    const status = document.getElementById("monitorStatus");
    status.textContent = "Live monitoring started. Stay safe ✅";
    status.style.color = "green";
  });
}

// ========================
// Community Chat Demo
// ========================
const chatForm = document.getElementById("chatForm");
const chatBox = document.getElementById("chatBox");

if (chatForm && chatBox) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("chatInput");
    const msg = input.value.trim();
    if (msg) {
      const p = document.createElement("p");
      p.textContent = "You: " + msg;
      chatBox.appendChild(p);
      chatBox.scrollTop = chatBox.scrollHeight;
      input.value = "";
    }
  });
}

// ========================
// Emergency SOS
// ========================
const sosBtn = document.getElementById("sosBtn");
if (sosBtn) {
  sosBtn.addEventListener("click", () => {
    const status = document.getElementById("sosStatus");
    status.textContent = "🚨 SOS Alert Sent! Authorities notified.";
  });
}

// ========================
// Emergency Report Form
// ========================
const reportForm = document.getElementById("reportForm");
if (reportForm) {
  reportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("reportStatus");
    status.textContent = "✅ Report submitted successfully. Stay safe!";
    reportForm.reset();
  });
}

// ========================
// Language Switch (Global with Active Highlight)
// ========================
const englishBtn = document.getElementById("englishBtn");
const tamilBtn = document.getElementById("tamilBtn");

// Function to switch language on page
function switchLanguage(lang) {
  const elements = document.querySelectorAll("[data-en]");
  elements.forEach(el => {
    el.textContent = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-ta");
  });

  // Highlight active button
  if (englishBtn && tamilBtn) {
    if (lang === "en") {
      englishBtn.classList.add("lang-active");
      tamilBtn.classList.remove("lang-active");
    } else {
      tamilBtn.classList.add("lang-active");
      englishBtn.classList.remove("lang-active");
    }
  }
}

// Save selection to localStorage
function setLanguage(lang) {
  localStorage.setItem("empowerLang", lang);
  switchLanguage(lang);
}

// Load saved language on page load
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("empowerLang") || "en";
  switchLanguage(savedLang);
});

// Event listeners for buttons
if (englishBtn) {
  englishBtn.addEventListener("click", () => setLanguage("en"));
}
if (tamilBtn) {
  tamilBtn.addEventListener("click", () => setLanguage("ta"));
}
