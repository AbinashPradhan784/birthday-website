/* =====================================================
   BIRTHDAY SURPRISE – SCRIPT
   1 Settings · 2 Page switching (home, photos, videos, shayari, letter) · 3 Password · 4 Videos
   5 Confetti · 6 Floating decorations · 7 Photo placeholders
   ===================================================== */

/* ---------- 1. SETTINGS ---------- */

// >>> CHANGE THE PASSWORD HERE <<<
// (Capital letters and extra spaces are ignored when checking.)
// Note: anyone who opens the file's source code could read this,
// so it is meant as a gentle "surprise lock", not real security.
const SECRET_PASSWORD = "bablu";

// Message shown when the password is wrong (change the wording here)
const WRONG_PASSWORD_MESSAGE = "Hmm, that doesn't seem right. Please try once more. 🌸";

// How long the confetti keeps falling (milliseconds)
const CONFETTI_DURATION = 5000;

/* ---------- 2. PAGE SWITCHING ---------- */

const pages = document.querySelectorAll(".page");
let currentPage = "lock";

// Shows one page section and hides the others
function showPage(name) {
  const target = document.getElementById("page-" + name);
  if (!target) return;

  // Leaving the video page? Pause everything first.
  if (currentPage === "videos" && name !== "videos") pauseAllVideos();

  pages.forEach(p => p.classList.remove("active"));
  target.classList.add("active");
  currentPage = name;
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Page-specific actions
  if (name === "videos") playAllVideos();
  if (name === "letter") startConfetti();
  if (name !== "letter") clearConfetti();
}

// Every button with data-goto="pageName" switches pages
document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.goto));
});

/* ---------- 3. PASSWORD ---------- */

const passwordInput = document.getElementById("passwordInput");
const errorMsg = document.getElementById("errorMsg");
const lockCard = document.querySelector(".lock-card");

function checkPassword() {
  const typed = passwordInput.value.trim().toLowerCase();
  if (typed === SECRET_PASSWORD.toLowerCase()) {
    errorMsg.textContent = "";
    passwordInput.value = "";
    showPage("home");
  } else {
    errorMsg.textContent = WRONG_PASSWORD_MESSAGE;
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;           // restart the shake animation
    lockCard.classList.add("shake");
  }
}

document.getElementById("unlockBtn").addEventListener("click", checkPassword);
passwordInput.addEventListener("keydown", e => { if (e.key === "Enter") checkPassword(); });

/* ---------- 4. VIDEOS ---------- */

const videos = document.querySelectorAll("#page-videos video");

// Try to play every video. Browsers may block autoplay, so errors are handled quietly
// (the viewer can still press play with the controls).
function playAllVideos() {
  videos.forEach(video => {
    const attempt = video.play();
    if (attempt !== undefined) {
      attempt.catch(() => { /* autoplay blocked or file missing – safe to ignore */ });
    }
  });
}

// Pause all videos so nothing plays in the background
function pauseAllVideos() {
  videos.forEach(video => video.pause());
}

// Safety net: the <video autoplay> attribute can start playback while the video page is hidden.
// If that happens, pause the video straight away so nothing plays in the background.
videos.forEach(video => {
  video.addEventListener("play", () => { if (currentPage !== "videos") video.pause(); });
});
pauseAllVideos();

// Also pause if the browser tab is hidden while on the video page
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseAllVideos();
  else if (currentPage === "videos") playAllVideos();
});

/* ---------- 5. CONFETTI (soft hearts, flowers and dots) ---------- */

const confettiLayer = document.getElementById("confettiLayer");
let confettiTimer = null;

// Change the shapes and pastel colors here
const CONFETTI_SHAPES = ["❤", "🌸", "✿", "•", "💗"];
const CONFETTI_COLORS = ["#f3a9b6", "#f6d28a", "#f9d9dd", "#e9c9a0", "#f1b6c5"];

function startConfetti() {
  clearConfetti();
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = CONFETTI_SHAPES[Math.floor(Math.random() * CONFETTI_SHAPES.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.fontSize = 12 + Math.random() * 14 + "px";
    piece.style.color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    piece.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
    piece.style.animationDuration = 3 + Math.random() * 2.5 + "s";
    piece.style.animationDelay = Math.random() * 1.5 + "s";
    confettiLayer.appendChild(piece);
  }
  // Clean up automatically after a few seconds
  confettiTimer = setTimeout(clearConfetti, CONFETTI_DURATION + 3500);
}

function clearConfetti() {
  clearTimeout(confettiTimer);
  confettiLayer.innerHTML = "";
}

/* ---------- 6. FLOATING DECORATIONS (always gentle, always in background) ---------- */

const floatLayer = document.getElementById("floatLayer");
const FLOAT_SHAPES = ["❤", "✿", "✦", "❀"];
const FLOAT_COLORS = ["#f3c9cf", "#e9c9a0", "#f6d28a", "#efb7c0"];

for (let i = 0; i < 12; i++) {
  const item = document.createElement("span");
  item.className = "float-item";
  item.textContent = FLOAT_SHAPES[i % FLOAT_SHAPES.length];
  item.style.left = Math.random() * 100 + "vw";
  item.style.fontSize = 14 + Math.random() * 16 + "px";
  item.style.color = FLOAT_COLORS[i % FLOAT_COLORS.length];
  item.style.animationDuration = 16 + Math.random() * 14 + "s";
  item.style.animationDelay = -Math.random() * 20 + "s";
  floatLayer.appendChild(item);
}

/* ---------- 7. PHOTO PLACEHOLDERS ---------- */
// If a photo file is missing, hide the broken-image icon and show the soft pink frame instead.
document.querySelectorAll(".photo-frame img").forEach(img => {
  const frame = img.parentElement;
  const markMissing = () => frame.classList.add("missing");
  img.addEventListener("error", markMissing);
  if (img.complete && img.naturalWidth === 0) markMissing();
});
