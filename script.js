/* =========================================================
   Responsive Portfolio - script.js
   Author: Ananya M S

   Contents
   0. Setup (email address and footer year)
   1. Dark / light mode button
   2. Contact form check (email)
   3. Back-to-top button
   ========================================================= */

/* ---------- 0. Setup ---------- */
// Change this to your own email address:
const MY_EMAIL = "YOUR_EMAIL@example.com";

document.getElementById("year").textContent = new Date().getFullYear();


/* ---------- 1. Dark / light mode button ---------- */
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

// Show a theme on the page (CSS reads the data-theme attribute on <html>)
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const next = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${next} mode`);
  themeToggle.setAttribute("title", `Switch to ${next} mode`);
  themeColorMeta.setAttribute("content", theme === "dark" ? "#100d25" : "#f5f2ff");
}

// Start with the theme saved on the last visit (dark if nothing is saved)
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (error) { /* blocked */ }
applyTheme(savedTheme === "light" ? "light" : "dark");

// Each click switches to the other theme and remembers the choice
themeToggle.addEventListener("click", function () {
  const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(newTheme);
  try { localStorage.setItem("theme", newTheme); } catch (error) { /* blocked */ }
});


/* ---------- 2. Contact form check (email) ---------- */
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formNote = document.getElementById("form-note");

// name@domain.ext : no spaces, one @, and a dot followed by 2+ letters
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns an error message, or "" when the email is fine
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

// Show (or clear) the error under the email box
function showEmailError(message) {
  emailError.textContent = message;
  emailInput.classList.toggle("invalid", message !== "");
  emailInput.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();                       // never send an invalid form

  const message = getEmailError(emailInput.value);
  showEmailError(message);
  if (message !== "") {
    emailInput.focus();
    return;                                     // stop here: email is empty or wrong
  }
  if (!form.checkValidity()) {                  // name and message are still required
    form.reportValidity();
    return;
  }

  // Email is OK: open the visitor's email app (same as before)
  const data = new FormData(form);
  const name = data.get("name");
  const subject = encodeURIComponent("Portfolio contact from " + name);
  const body = encodeURIComponent(
    `From: ${name}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
  );
  formNote.textContent = "Thank you! Opening your email application...";
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
});

// While an error shows, re-check as the visitor types, so it clears when fixed
emailInput.addEventListener("input", function () {
  if (emailInput.classList.contains("invalid")) {
    showEmailError(getEmailError(emailInput.value));
  }
});


/* ---------- 3. Back-to-top button ---------- */
const backToTop = document.getElementById("back-to-top");
const SHOW_AFTER = 300;   // pixels scrolled before the button appears

function updateBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > SHOW_AFTER);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();        // also check once when the page loads

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
