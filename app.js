const nameInput      = document.getElementById("fname");
const emailInput     = document.getElementById("femail");
const passwordInput  = document.getElementById("fpassword");
const submitBtn      = document.getElementById("submitBtn");
const resetBtn       = document.getElementById("resetBtn");

const nameError      = document.getElementById("nameError");
const emailError     = document.getElementById("emailError");
const passwordError  = document.getElementById("passwordError");

const nameStatus     = document.getElementById("nameStatus");
const emailStatus    = document.getElementById("emailStatus");
const passwordStatus = document.getElementById("passwordStatus");

const nameHint       = document.getElementById("nameHint");
const emailHint      = document.getElementById("emailHint");

const strengthMeter  = document.getElementById("strengthMeter");
const strengthLabel  = document.getElementById("strengthLabel");
const bars           = [
  document.getElementById("bar1"),
  document.getElementById("bar2"),
  document.getElementById("bar3"),
  document.getElementById("bar4"),
];

const formCard       = document.getElementById("formCard");
const successCard    = document.getElementById("successCard");
const successName    = document.getElementById("successName");
const metaName       = document.getElementById("metaName");
const metaEmail      = document.getElementById("metaEmail");

// ── Touched state ────────────────────────────────────────
const touched = { name: false, email: false, password: false };

// ── Validation functions ─────────────────────────────────
function validateName(value) {
  if (!value.trim())        return "Name is required";
  if (value.trim().length < 2) return "Name must be at least 2 characters";
  return "";
}

function validateEmail(value) {
  if (!value.trim()) return "Email is required";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) return "Enter a valid email address";
  return "";
}

function validatePassword(value) {
  if (!value)          return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  return "";
}

// ── Password strength ────────────────────────────────────
const STRENGTH_COLORS = ["#e8e7e0", "#ef4444", "#f97316", "#eab308", "#22c55e"];
const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];

function getStrengthScore(value) {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8)        score++;
  if (/[A-Z]/.test(value))      score++;
  if (/[0-9]/.test(value))      score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score; // 0–4
}

function updateStrengthMeter(value) {
  if (!value) {
    strengthMeter.style.display = "none";
    strengthLabel.textContent = "";
    return;
  }
  const score = getStrengthScore(value);
  strengthMeter.style.display = "flex";
  bars.forEach((bar, i) => {
    bar.style.background = i < score ? STRENGTH_COLORS[score] : "#e8e7e0";
  });
  strengthLabel.textContent = STRENGTH_LABELS[score];
  strengthLabel.style.color = STRENGTH_COLORS[score];
}

// ── Icon SVG strings ─────────────────────────────────────
const checkIcon = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="#22c55e" stroke-width="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>`;

const xIcon = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="#ef4444" stroke-width="2.5">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>`;

// ── Update field UI ──────────────────────────────────────
function updateField(input, errorEl, statusEl, hintEl, error, isTouched) {
  errorEl.textContent = "";
  statusEl.innerHTML = "";
  input.classList.remove("is-error", "is-valid");

  if (!isTouched) return;

  if (error) {
    input.classList.add("is-error");
    statusEl.innerHTML = xIcon;
    errorEl.textContent = "↳ " + error;
    if (hintEl) { hintEl.textContent = ""; hintEl.className = "field-hint"; }
  } else {
    input.classList.add("is-valid");
    statusEl.innerHTML = checkIcon;
    if (hintEl) { hintEl.textContent = "looks good"; hintEl.className = "field-hint valid"; }
  }
}

// ── Validate all fields and update UI ────────────────────
function validateAll() {
  const nameErr     = validateName(nameInput.value);
  const emailErr    = validateEmail(emailInput.value);
  const passwordErr = validatePassword(passwordInput.value);

  updateField(nameInput,     nameError,     nameStatus,     nameHint,  nameErr,     touched.name);
  updateField(emailInput,    emailError,    emailStatus,    emailHint, emailErr,    touched.email);
  updateField(passwordInput, passwordError, passwordStatus, null,      passwordErr, touched.password);

  updateStrengthMeter(passwordInput.value);

  // Enable submit only when all fields are valid
  const allValid = !nameErr && !emailErr && !passwordErr;
  submitBtn.disabled = !allValid;
}

// ── Event listeners ──────────────────────────────────────
nameInput.addEventListener("input", () => {
  touched.name = true;
  validateAll();
});

emailInput.addEventListener("input", () => {
  touched.email = true;
  validateAll();
});

passwordInput.addEventListener("input", () => {
  touched.password = true;
  validateAll();
});

nameInput.addEventListener("blur", () => {
  touched.name = true;
  validateAll();
});

emailInput.addEventListener("blur", () => {
  touched.email = true;
  validateAll();
});

passwordInput.addEventListener("blur", () => {
  touched.password = true;
  validateAll();
});

// ── Submit ───────────────────────────────────────────────
submitBtn.addEventListener("click", () => {
  // Mark all as touched and re-validate
  touched.name = touched.email = touched.password = true;
  validateAll();

  const isValid =
    !validateName(nameInput.value) &&
    !validateEmail(emailInput.value) &&
    !validatePassword(passwordInput.value);

  if (!isValid) return;

  // Show success screen
  const firstName = nameInput.value.trim().split(" ")[0];
  successName.textContent = "Welcome aboard, " + firstName + "!";
  metaName.textContent  = nameInput.value.trim();
  metaEmail.textContent = emailInput.value.trim();

  formCard.style.display    = "none";
  successCard.style.display = "block";
});

// ── Reset ────────────────────────────────────────────────
resetBtn.addEventListener("click", () => {
  // Clear inputs
  nameInput.value     = "";
  emailInput.value    = "";
  passwordInput.value = "";

  // Reset touched state
  touched.name = touched.email = touched.password = false;

  // Reset UI
  [nameInput, emailInput, passwordInput].forEach((el) =>
    el.classList.remove("is-error", "is-valid")
  );
  [nameError, emailError, passwordError].forEach((el) => (el.textContent = ""));
  [nameStatus, emailStatus, passwordStatus].forEach((el) => (el.innerHTML = ""));
  [nameHint, emailHint].forEach((el) => {
    if (el) { el.textContent = ""; el.className = "field-hint"; }
  });

  strengthMeter.style.display = "none";
  strengthLabel.textContent   = "";
  submitBtn.disabled          = true;

  // Switch back to form
  successCard.style.display = "none";
  formCard.style.display    = "block";
});
