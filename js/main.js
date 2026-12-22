document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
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
        errorBox.classList.add("is-visible");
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
        errorBox.classList.remove("is-visible");
      }
    });
  }
});
