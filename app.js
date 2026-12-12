document.addEventListener("DOMContentLoaded", () => {
  const menuItems = document.querySelectorAll(".menu-item");
  const screens = document.querySelectorAll(".screen");

  // Activa pantalla y sombrea la opción del menú lateral izquierdo
  function openScreen(screenId, activeNavKey) {
    screens.forEach((sec) => {
      const match = sec.id === screenId;
      sec.hidden = !match;
      sec.classList.toggle("active", match);
    });

    menuItems.forEach((btn) => {
      const isActive =
        (activeNavKey && btn.dataset.nav === activeNavKey) ||
        (!activeNavKey && btn.dataset.screen === screenId && btn.dataset.nav === "inicio");
      btn.classList.toggle("active", isActive);
    });
  }

  menuItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      openScreen(btn.dataset.screen, btn.dataset.nav);
    });
  });

  // Botón de ayuda IA en la esquina inferior derecha del Segmento 2 -> lleva a Segmento 3 ("ayuda" sombreado)
  document.getElementById("btn-jump-ai").addEventListener("click", () => {
    openScreen("seg3", "ayuda");
  });

  /* ========================================================================
     SEGMENTO 1: VERIFICACIÓN, SALDO, TRANSFERENCIA Y BARRA AHORRO / GASTO
     ======================================================================== */
  let saldo = 2450.0;
  let ahorro = 1200;
  let gasto = 800;

  const balanceDisplay = document.getElementById("balance-display");
  const verifyStatus = document.getElementById("verify-status");
  const transferForm = document.getElementById("transfer-form");
  const transferFeedback = document.getElementById("transfer-feedback");
  const barSavings = document.getElementById("bar-savings");
  const barExpense = document.getElementById("bar-expense");
  const budgetSummary = document.getElementById("budget-summary");

  document.getElementById("btn-verify-toggle").addEventListener("click", () => {
    verifyStatus.textContent = "✓ Cuenta Verificada (Hoy)";
  });

  function updateBudgetBar() {
    const total = Math.max(ahorro + gasto, 1);
    const pctAhorro = Math.round((ahorro / total) * 100);
    const pctGasto = 100 - pctAhorro;

    barSavings.style.width = `${pctAhorro}%`;
    barSavings.textContent = `Ahorro ${pctAhorro}%`;

    barExpense.style.width = `${pctGasto}%`;
    barExpense.textContent = `Gasto ${pctGasto}%`;

    budgetSummary.textContent = `Ahorro: S/ ${ahorro} (${pctAhorro}%) · Gasto: S/ ${gasto} (${pctGasto}%)`;
  }

  document.getElementById("btn-add-saving").addEventListener("click", () => {
    ahorro += 100;
    updateBudgetBar();
  });

  document.getElementById("btn-add-expense").addEventListener("click", () => {
    gasto += 100;
    updateBudgetBar();
  });

  transferForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dest = document.getElementById("dest-input").value.trim();
    const monto = parseFloat(document.getElementById("amount-input").value);

    if (!dest || isNaN(monto) || monto <= 0) return;

    if (monto > saldo) {
      transferFeedback.style.color = "#DC2626";
      transferFeedback.textContent = "Saldo insuficiente para completar la transferencia.";
      return;
    }

    saldo -= monto;
    gasto += monto;
    balanceDisplay.textContent = `S/ ${saldo.toLocaleString("es-PE", { minimumFractionDigits: 2 })}`;
    transferFeedback.style.color = "#16A34A";
    transferFeedback.textContent = `✓ Transferencia de S/ ${monto.toFixed(2)} enviada a ${dest}.`;
    updateBudgetBar();
    transferForm.reset();
  });

  /* ========================================================================
     SEGMENTO 3: ASISTENTE DE IA TÉCNICO Y DE LA APP
     ======================================================================== */
  const aiMessages = document.getElementById("ai-messages");
  const aiChatForm = document.getElementById("ai-chat-form");
  const aiQuestionInput = document.getElementById("ai-question-input");

  function getAiReply(question) {
    const q = question.toLowerCase();
    if (q.includes("cuenta") || q.includes("vincular")) {
      return "Para vincular otra cuenta bancaria, ve a la opción 'Agregar cuenta' o 'Datos' en el menú izquierdo y valida el código enviado a tu número registrado.";
    }
    if (q.includes("transferencia") || q.includes("técnico") || q.includes("error")) {
      return "Soporte técnico: verifica que tu saldo cubra el monto más comisiones y que tu conexión esté estable. Si el error persiste, cierra y vuelve a abrir sesión.";
    }
    if (q.includes("red") || q.includes("wifi") || q.includes("datos")) {
      return "En 'Datos' puedes revisar tu DNI, datos personales y el indicador de red 'WiFi Estable 100%' para confirmar una transmisión segura.";
    }
    return "Entendido. En Conecta Pay puedo guiarte paso a paso en transferencias, seguridad de cuenta, vinculación bancaria o diagnóstico técnico de conexión.";
  }

  function sendAiMessage(text) {
    const clean = text.trim();
    if (!clean) return;

    const userDiv = document.createElement("div");
    userDiv.className = "msg user-msg";
    userDiv.textContent = clean;
    aiMessages.appendChild(userDiv);

    const botDiv = document.createElement("div");
    botDiv.className = "msg bot-msg";
    botDiv.textContent = getAiReply(clean);
    aiMessages.appendChild(botDiv);

    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  aiChatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendAiMessage(aiQuestionInput.value);
    aiQuestionInput.value = "";
  });

  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      sendAiMessage(chip.dataset.q);
    });
  });
});
