(function () {
  const WEBHOOK_URL =
    "https://ia-n8n.xmmqwd.easypanel.host/webhook/ledautoboavista";

  const form = document.getElementById("ficha-cadastro");
  const btn = document.getElementById("ficha-submit");
  const statusEl = document.getElementById("ficha-status");

  if (!form || !btn) return;

  function setStatus(text, kind) {
    if (!statusEl) return;
    statusEl.textContent = text || "";
    statusEl.classList.remove("ficha-status--ok", "ficha-status--erro");
    if (kind === "ok") statusEl.classList.add("ficha-status--ok");
    if (kind === "erro") statusEl.classList.add("ficha-status--erro");
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) {
      form.querySelector(":invalid")?.focus();
      return;
    }

    const data = new FormData(form);
    const payload = {
      nome: String(data.get("nome") || "").trim(),
      email: String(data.get("email") || "").trim(),
      telefone: String(data.get("telefone") || "").trim(),
      origem: "L.ED Alto da Boa Vista — landing",
      enviadoEm: new Date().toISOString(),
    };

    const labelOriginal = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Enviando…";
    setStatus("");

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const hint = await res.text().catch(function () {
          return "";
        });
        throw new Error(hint || "HTTP " + res.status);
      }

      setStatus("Cadastro enviado com sucesso. Obrigado!", "ok");
      form.reset();
    } catch (err) {
      console.error("Webhook:", err);
      setStatus(
        "Não foi possível enviar agora. Tente de novo ou use outro navegador. Se persistir, o servidor pode estar bloqueando o navegador (CORS).",
        "erro"
      );
    } finally {
      btn.disabled = false;
      btn.textContent = labelOriginal;
    }
  });
})();
