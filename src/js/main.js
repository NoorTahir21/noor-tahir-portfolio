import { initNavigation } from "./navigation.js";
import { initAnimations } from "./animations.js";

function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#contact-name")?.value.trim() || "";
    const email = form.querySelector("#contact-email")?.value.trim() || "";
    const message = form.querySelector("#contact-message")?.value.trim() || "";

    status.classList.remove("hidden");
    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailtoUrl = `mailto:noorkhokhar869@gmail.com?subject=${subject}&body=${body}`;

    status.innerHTML =
      `Opening your email application to send this message to <a href="${mailtoUrl}" class="underline">noorkhokhar869@gmail.com</a>.`;
    window.location.href = mailtoUrl;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initAnimations();
  initContactForm();
});
