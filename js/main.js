const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

function setTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  if (themeBtn) {
    themeBtn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    themeBtn.textContent = mode === "dark" ? "فاتح" : "داكن";
  }
}

if (savedTheme === "dark" || savedTheme === "light") {
  setTheme(savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  setTheme("dark");
} else {
  setTheme("light");
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
  });
}

const menuBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  });
}

const form = document.getElementById("contact-form");
if (form) {
  const err = document.getElementById("form-error");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const msgInput = document.getElementById("message");

  form.addEventListener("submit", (e) => {
    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const msg = msgInput ? msgInput.value.trim() : "";

    if (!name) {
      e.preventDefault();
      err.textContent = "يرجى إدخال الاسم.";
      err.classList.add("show");
      nameInput.focus();
      return;
    }

    if (!email || !email.includes("@") || !email.includes(".")) {
      e.preventDefault();
      err.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      err.classList.add("show");
      emailInput.focus();
      return;
    }

    if (!msg) {
      e.preventDefault();
      err.textContent = "يرجى كتابة الرسالة قبل الإرسال.";
      err.classList.add("show");
      msgInput.focus();
      return;
    }

    err.textContent = "";
    err.classList.remove("show");
  });
}
