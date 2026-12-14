(() => {
  const toast = document.getElementById("toast");
  let toastTimer;

  const showToast = (text) => {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("toast--show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("toast--show"), 2600);
  };

  // Reveal on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Niche buttons -> preselect in the brief form
  const nicheSelect = document.getElementById("niche-select");
  const nicheMap = {
    "FiveM UI": "FiveM UI / CEF",
    "FiveM сервер под ключ": "FiveM сервер под ключ",
    "Minecraft": "Minecraft: плагин / сборка",
    "CS2 / SourceMod": "CS2 / SourceMod",
    "Discord": "Discord-бот",
    "Лаунчер": "Кастомный лаунчер",
  };
  document.querySelectorAll("[data-niche]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-niche");
      const option = nicheMap[value];
      if (nicheSelect && option) {
        Array.from(nicheSelect.options).forEach((item) => {
          if (item.textContent === option) nicheSelect.value = item.value;
        });
      }
    });
  });

  // Brief form
  const form = document.getElementById("brief-form");
  const success = document.getElementById("contact-success");
  const preview = document.getElementById("brief-preview");
  const telegramLink = document.getElementById("brief-telegram");
  const backButton = document.getElementById("brief-back");
  const telegramUser = (form && form.dataset.telegram) || "djerbbb";

  const buildBrief = (data) => {
    const lines = [
      "Бриф для NIGHTCODE",
      "",
      `Направление: ${data.niche}`,
      `Бюджет: ${data.budget || "не указан"}`,
      `Задача: ${data.task}`,
      `Контакт: ${data.contact}`,
      `Сервер / ник: ${data.server || "не указан"}`,
      "",
      `Отправлено: ${new Date().toLocaleString("ru-RU")}`,
    ];
    return lines.join("\n");
  };

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const fd = new FormData(form);
      const data = {
        niche: String(fd.get("niche") || ""),
        budget: String(fd.get("budget") || "").trim(),
        task: String(fd.get("task") || "").trim(),
        contact: String(fd.get("contact") || "").trim(),
        server: String(fd.get("server") || "").trim(),
      };

      if (!data.task || !data.contact) {
        showToast("Заполни задачу и контакт");
        return;
      }

      const brief = buildBrief(data);
      try {
        await navigator.clipboard.writeText(brief);
      } catch {
        // Clipboard may be unavailable — the textarea below still allows copying.
      }

      if (preview) preview.value = brief;
      if (telegramLink) {
        telegramLink.href = `https://t.me/${telegramUser}?text=${encodeURIComponent(brief)}`;
      }
      if (form) form.hidden = true;
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      showToast("Бриф скопирован");
    });
  }

  if (backButton) {
    backButton.addEventListener("click", () => {
      if (success) success.hidden = true;
      if (form) {
        form.hidden = false;
        form.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
