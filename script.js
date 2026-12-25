/* =========================================================
   Ananya M S - portfolio script
   Contents
   0. Setup (email address, footer year)
   1. Dark / light theme button
   2. Contact form check
   3. 3D effects (hero cube, tilting cards)
   4. Back-to-top button
   ========================================================= */

/* ---------- 0. Setup ---------- */
// Change this to your own email address (used by the contact form):
const MY_EMAIL = "ananyams242002@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();


/* ---------- 1. Theme button ---------- */
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const next = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${next} mode`);
  themeToggle.setAttribute("title", `Switch to ${next} mode`);
  themeColorMeta.setAttribute("content", theme === "dark" ? "#100d25" : "#f5f2ff");
}

// Start with the saved theme (dark if nothing is saved or storage is blocked)
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (error) { /* storage blocked */ }
applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", function () {
  const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(newTheme);
  try { localStorage.setItem("theme", newTheme); } catch (error) { /* storage blocked */ }
});


/* ---------- 2. Contact form check ---------- */
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formNote = document.getElementById("form-note");

// name@domain.ext : no spaces, one @, and a dot followed by 2+ letters
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getEmailError(value) {
  const email = value.trim();
  if (email === "") {
    return "Please enter your email address.";
  }
  if (!EMAIL_PATTERN.test(email)) {
    return "Please enter a valid email address, for example name@example.com.";
  }
  return "";
}

function showEmailError(message) {
  emailError.textContent = message;
  emailInput.classList.toggle("invalid", message !== "");
  emailInput.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const message = getEmailError(emailInput.value);
  showEmailError(message);
  if (message !== "") {
    emailInput.focus();
    return;
  }
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

    if (MY_EMAIL === "YOUR_EMAIL@example.com" || !MY_EMAIL.includes("@")) {
      formNote.textContent = "Please add your email address in script.js before using the contact form.";
    return;
  }

  const data = new FormData(form);
  const name = data.get("name");
  const subject = encodeURIComponent("Portfolio contact from " + name);
  const body = encodeURIComponent(
    `From: ${name}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
  );
  formNote.textContent = "Opening your email app...";
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
});

// Re-check while an error shows, so it clears as soon as the email is fixed
emailInput.addEventListener("input", function () {
  if (emailInput.classList.contains("invalid")) {
    showEmailError(getEmailError(emailInput.value));
  }
});


/* ---------- 3. 3D effects ---------- */
// Only with a mouse or trackpad, and never when the visitor asks for less motion
const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canTilt && !reduceMotion) {
  // The hero cube turns toward the mouse across the hero section
  const hero = document.getElementById("home");
  const cubeWrap = document.getElementById("cube-wrap");
  hero.addEventListener("pointermove", function (event) {
    const box = hero.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    cubeWrap.style.transform = `rotateX(${-y * 30}deg) rotateY(${x * 40}deg)`;
  });
  hero.addEventListener("pointerleave", function () {
    cubeWrap.style.transform = "";
  });

  // Cards tilt toward the mouse
  document.querySelectorAll("[data-tilt]").forEach(function (el) {
    el.addEventListener("pointermove", function (event) {
      const box = el.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave", function () {
      el.style.transform = "";
    });
  });
}


/* ---------- 4. Back-to-top button ---------- */
const backToTop = document.getElementById("back-to-top");
const SHOW_AFTER = 300;

function updateBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > SHOW_AFTER);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
