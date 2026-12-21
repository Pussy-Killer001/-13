import { STORAGE_KEYS, readJSON } from "./storage.js";
import { requestJSON } from "./api.js";

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function formatKyrgyzPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("996")) digits = digits.slice(3);
  digits = digits.slice(0, 9);
  if (!digits) return "";

  let formatted = `+996 (${digits.slice(0, 3)}`;
  if (digits.length >= 3) formatted += ")";
  if (digits.length > 3) formatted += ` ${digits.slice(3, 6)}`;
  if (digits.length > 6) formatted += `-${digits.slice(6, 9)}`;
  return formatted;
}

export function initForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const nameInput = document.querySelector("#contact-name");
  const emailInput = document.querySelector("#contact-email");
  const phoneInput = document.querySelector("#contact-phone");
  const serviceSelect = document.querySelector("#contact-service");
  const messageInput = document.querySelector("#contact-message");
  const agreementInput = document.querySelector("#contact-agreement");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const phoneError = document.querySelector("#phone-error");
  const serviceError = document.querySelector("#service-error");
  const messageError = document.querySelector("#message-error");
  const agreementError = document.querySelector("#agreement-error");

  const messageCounter = document.querySelector("#message-counter");
  const feedbackEl = document.querySelector("#form-feedback");
  const statusEl = document.querySelector("#form-status");
  const spinnerEl = document.querySelector("#spinner");
  const statusTextEl = document.querySelector("#status-text");
  const sendBtn = document.querySelector("#send-btn");

  const metaDraft = readJSON(STORAGE_KEYS.contactDraft, null);
  if (metaDraft && typeof metaDraft === "object") {
    if (nameInput && metaDraft.name) nameInput.value = metaDraft.name;
    if (emailInput && metaDraft.email) emailInput.value = metaDraft.email;
    if (phoneInput && metaDraft.phone) phoneInput.value = metaDraft.phone;
    if (serviceSelect && metaDraft.service) serviceSelect.value = metaDraft.service;
  }
  if (messageInput) {
    messageInput.value = localStorage.getItem(STORAGE_KEYS.draft) ?? "";
  }

  function updateCounter() {
    if (messageCounter && messageInput) {
      messageCounter.textContent = `${messageInput.value.length} / 500`;
    }
  }
  updateCounter();

  function showResult(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    const isInvalid = message !== "";
    if (input) {
      input.classList.toggle("invalid", isInvalid);
      input.classList.toggle("valid", !isInvalid);
      input.setAttribute("aria-invalid", String(isInvalid));
    }
    return !isInvalid;
  }

  function validateName() {
    const trimmed = nameInput?.value.trim() ?? "";
    if (!trimmed) return showResult(nameInput, nameError, "Введите ваше имя");
    if (trimmed.length < 2 || trimmed.length > 50) {
      return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
    }
    if (!nameRe.test(trimmed)) {
      return showResult(nameInput, nameError, "Имя может содержать только буквы, пробел и дефис");
    }
    return showResult(nameInput, nameError, "");
  }

  function validateEmail() {
    const trimmed = emailInput?.value.trim() ?? "";
    if (!trimmed) return showResult(emailInput, emailError, "Введите email");
    if (!emailRe.test(trimmed)) return showResult(emailInput, emailError, "Введите корректный email");
    return showResult(emailInput, emailError, "");
  }

  function validatePhone() {
    const cleaned = phoneInput?.value.trim().replace(/[\s()-]/g, "") ?? "";
    if (!cleaned) {
      return showResult(phoneInput, phoneError, "Введите номер телефона в формате +996 (700) 123-456");
    }
    if (!phoneRe.test(cleaned)) {
      return showResult(phoneInput, phoneError, "Номер должен начинаться с +996 и содержать 9 цифр");
    }
    return showResult(phoneInput, phoneError, "");
  }

  function validateService() {
    if (!serviceSelect?.value) return showResult(serviceSelect, serviceError, "Выберите услугу из списка");
    return showResult(serviceSelect, serviceError, "");
  }

  function validateMessage() {
    const trimmed = messageInput?.value.trim() ?? "";
    if (!trimmed) return showResult(messageInput, messageError, "Введите сообщение о проекте");
    if (trimmed.length < 10) {
      return showResult(messageInput, messageError, "Сообщение должно содержать не менее 10 символов");
    }
    if (trimmed.length > 500) {
      return showResult(messageInput, messageError, "Сообщение не должно превышать 500 символов");
    }
    return showResult(messageInput, messageError, "");
  }

  function validateAgreement() {
    if (!agreementInput?.checked) {
      return showResult(agreementInput, agreementError, "Необходимо подтвердить согласие");
    }
    return showResult(agreementInput, agreementError, "");
  }

  function clearValidation() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

    fields.forEach((field) => {
      field?.classList.remove("invalid", "valid");
      field?.removeAttribute("aria-invalid");
    });
    errors.forEach((el) => {
      if (el) el.textContent = "";
    });
    if (feedbackEl) {
      feedbackEl.textContent = "";
      feedbackEl.classList.remove("success", "error");
    }
  }

  function setState(type, message = "") {
    if (!statusEl) return;
    statusEl.classList.remove("loading", "success", "error");
    if (type) statusEl.classList.add(type);
    statusEl.hidden = false;
    if (spinnerEl) spinnerEl.hidden = type !== "loading";
    if (statusTextEl) statusTextEl.textContent = message;
    if (sendBtn) sendBtn.disabled = type === "loading";
  }

  function persistMetaDraft() {
    localStorage.setItem(
      STORAGE_KEYS.contactDraft,
      JSON.stringify({
        name: nameInput?.value ?? "",
        email: emailInput?.value ?? "",
        phone: phoneInput?.value ?? "",
        service: serviceSelect?.value ?? ""
      })
    );
  }

  phoneInput?.addEventListener("input", () => {
    phoneInput.value = formatKyrgyzPhone(phoneInput.value);
    persistMetaDraft();
    validatePhone();
  });
  phoneInput?.addEventListener("blur", validatePhone);

  nameInput?.addEventListener("input", () => {
    persistMetaDraft();
    validateName();
  });
  nameInput?.addEventListener("blur", validateName);

  emailInput?.addEventListener("input", () => {
    persistMetaDraft();
    validateEmail();
  });
  emailInput?.addEventListener("blur", validateEmail);

  serviceSelect?.addEventListener("change", () => {
    persistMetaDraft();
    validateService();
  });
  serviceSelect?.addEventListener("blur", validateService);

  messageInput?.addEventListener("input", () => {
    localStorage.setItem(STORAGE_KEYS.draft, messageInput.value);
    updateCounter();
    validateMessage();
  });
  messageInput?.addEventListener("blur", validateMessage);

  agreementInput?.addEventListener("change", validateAgreement);

  document.querySelector("#services-list")?.addEventListener("click", (event) => {
    const orderBtn = event.target.closest(".service-order-btn");
    if (!orderBtn || !serviceSelect) return;
    serviceSelect.value = orderBtn.dataset.service || "";
    persistMetaDraft();
    validateService();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput?.focus();
  });

  let sending = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;

    if (feedbackEl) {
      feedbackEl.textContent = "";
      feedbackEl.classList.remove("success", "error");
    }

    const checks = [
      validateName(),
      validateEmail(),
      validatePhone(),
      validateService(),
      validateMessage(),
      validateAgreement()
    ];

    if (!checks.every(Boolean)) {
      setState("error", "Проверьте выделенные поля формы.");
      if (feedbackEl) {
        feedbackEl.textContent = "Проверьте выделенные поля формы.";
        feedbackEl.classList.add("error");
      }
      return;
    }

    const payload = Object.fromEntries(new FormData(form));
    sending = true;
    setState("loading", "Отправляем заявку...");

    try {
      await requestJSON("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify(payload)
      });

      form.reset();
      clearValidation();
      updateCounter();
      localStorage.removeItem(STORAGE_KEYS.draft);
      localStorage.removeItem(STORAGE_KEYS.contactDraft);

      const msg = "Заявка успешно отправлена!";
      setState("success", msg);
      if (feedbackEl) {
        feedbackEl.textContent = msg;
        feedbackEl.classList.add("success");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Ошибка при отправке заявки.";
      setState("error", msg);
      if (feedbackEl) {
        feedbackEl.textContent = msg;
        feedbackEl.classList.add("error");
      }
    } finally {
      sending = false;
      if (sendBtn) sendBtn.disabled = false;
    }
  });
}