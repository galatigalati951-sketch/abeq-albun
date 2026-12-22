const THEME_KEY = "theme";
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

const applyTheme = (theme) => {
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "فاتح" : "داكن";
  }
};

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
} else {
  applyTheme("light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

const setMenuOpen = (isOpen) => {
  if (!menuToggle || !mainNav) return;
  mainNav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
};

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = !mainNav.classList.contains("open");
    setMenuOpen(isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (!mainNav.classList.contains("open")) return;
    if (!event.target.closest("#main-nav") && !event.target.closest("#menu-toggle")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const errorBox = document.getElementById("form-error");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const showError = (message, targetInput) => {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.classList.add("show");
    }
    if (targetInput) {
      targetInput.focus();
    }
  };

  contactForm.addEventListener("submit", (event) => {
    const nameValue = nameInput ? nameInput.value.trim() : "";
    const emailValue = emailInput ? emailInput.value.trim() : "";
    const messageValue = messageInput ? messageInput.value.trim() : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameValue) {
      event.preventDefault();
      showError("يرجى إدخال الاسم.", nameInput);
      return;
    }

    if (!emailValue || !emailPattern.test(emailValue)) {
      event.preventDefault();
      showError("يرجى إدخال بريد إلكتروني صحيح.", emailInput);
      return;
    }

    if (!messageValue) {
      event.preventDefault();
      showError("يرجى كتابة الرسالة قبل الإرسال.", messageInput);
      return;
    }

    if (errorBox) {
      errorBox.textContent = "";
      errorBox.classList.remove("show");
    }
  });
}
