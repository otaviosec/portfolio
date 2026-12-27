(() => {
  const button = document.querySelector("[data-copy-email]");
  if (!button) return;

  const feedback = document.querySelector(".copy-feedback");
  const label = button.querySelector("[data-copy-label]");
  const originalLabel = label ? label.textContent : "Copiar e-mail";
  let resetTimer;

  function legacyCopy(value) {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.setAttribute("aria-hidden", "true");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    field.style.top = "0";
    document.body.appendChild(field);
    field.focus();
    field.select();
    field.setSelectionRange(0, field.value.length);
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } finally {
      field.remove();
    }
    if (!copied) throw new Error("Cópia não autorizada pelo navegador");
  }

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return;
      } catch (_) {
        // Tenta o método compatível com navegadores que bloqueiam Clipboard API.
      }
    }
    legacyCopy(value);
  }

  button.addEventListener("click", async () => {
    const email = button.dataset.copyEmail;
    if (!email) return;
    button.disabled = true;
    if (label) label.textContent = "Copiando...";
    if (feedback) feedback.textContent = "";

    try {
      await copyText(email);
      if (label) label.textContent = "E-mail copiado";
      if (feedback) feedback.textContent = "E-MAIL COPIADO";
    } catch (_) {
      if (label) label.textContent = "Não foi possível copiar";
      if (feedback) feedback.textContent = "COPIE MANUALMENTE: " + email;
    } finally {
      button.disabled = false;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (label) label.textContent = originalLabel;
        if (feedback) feedback.textContent = "";
      }, 3200);
    }
  });
})();