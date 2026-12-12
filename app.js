document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. NAVEGACIÓN ENTRE LAS TRES INTERFACES (SEGMENTOS 1, 2 Y 3)
     ======================================================================== */
  const tabs = document.querySelectorAll(".seg-tab");
  const sections = document.querySelectorAll(".screen-section");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.target;

      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-pressed", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");

      sections.forEach((sec) => {
        const isMatch = sec.id === targetId;
        sec.hidden = !isMatch;
        sec.classList.toggle("active", isMatch);
      });
    });
  });

  /* ========================================================================
     2. INTERACCIONES SEGMENTO 1: ESTUDIANTES EN MOVILIDAD
     ======================================================================== */
  const btnConfirmClass = document.getElementById("btn-confirm-class");
  const btnDismissClass = document.getElementById("btn-dismiss-class");
  const seg1AiStatus = document.getElementById("seg1-ai-status");
  const seg1AiButtons = document.getElementById("seg1-ai-buttons");
  const mobileAutosave = document.getElementById("mobile-autosave-text");

  btnConfirmClass.addEventListener("click", () => {
    seg1AiButtons.hidden = true;
    seg1AiStatus.hidden = false;
    seg1AiStatus.textContent = "✓ Asistencia confirmada para Diseño de Interacción (Aula 302).";
    mobileAutosave.textContent = "Sincronizado en tiempo real · Confirmación guardada";
  });

  btnDismissClass.addEventListener("click", () => {
    seg1AiButtons.hidden = true;
    seg1AiStatus.hidden = false;
    seg1AiStatus.textContent = "Sugerencia descartada. Puedes revisar tu horario completo abajo.";
  });

  document.querySelectorAll(".quick-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      mobileAutosave.textContent = tile.dataset.action;
    });
  });

  /* ========================================================================
     3. INTERACCIONES SEGMENTO 2: DISCAPACIDAD VISUAL / MOTORA
     ======================================================================== */
  const a11yWorkspace = document.getElementById("a11y-workspace");
  const btnHighContrast = document.getElementById("btn-high-contrast");
  const btnVoiceSummary = document.getElementById("btn-voice-summary");
  const btnSimVoiceCmd = document.getElementById("btn-sim-voice-cmd");
  const btnStopVoice = document.getElementById("btn-stop-voice");
  const mmState = document.getElementById("mm-voice-state");
  const mmTranscript = document.getElementById("mm-transcript");
  const selectSala = document.getElementById("reserva-sala");
  const seg2AlertText = document.getElementById("seg2-alert-text");
  const seg2Form = document.getElementById("seg2-form");
  const btnCancelSeg2 = document.getElementById("btn-cancel-seg2");

  // Alternar Modo Alto Contraste
  btnHighContrast.addEventListener("click", () => {
    const isHC = a11yWorkspace.classList.toggle("high-contrast");
    btnHighContrast.setAttribute("aria-pressed", String(isHC));
    btnHighContrast.textContent = isHC ? "🌗 Alto Contraste: ON" : "🌗 Alto Contraste: OFF";
  });

  // Simular lectura auditiva de resumen
  btnVoiceSummary.addEventListener("click", () => {
    mmState.textContent = "🔊 Leyendo resumen en voz alta...";
    mmTranscript.textContent =
      "Resumen: Formulario de Reserva de Sala. Fecha seleccionada: 12 de diciembre de 2026. Sala actual: Sala 2 Planta Baja. Presiona Enter para confirmar o Esc para detener.";
  });

  // Simular comando de voz multimodal
  btnSimVoiceCmd.addEventListener("click", () => {
    selectSala.value = "sala2";
    mmState.textContent = "✓ Comando reconocido";
    mmTranscript.textContent =
      'Comando ejecutado: "Sala 2 - Planta Baja seleccionada". Confirma con Enter o cancela con Esc.';
    seg2AlertText.textContent = "Aviso de estado: Sala 2 seleccionada mediante asistente de voz.";
  });

  // Detener lectura (botón o tecla Escape)
  function stopVoiceReading() {
    mmState.textContent = "⏹ Lectura detenida por el usuario";
    mmTranscript.textContent = "Asistente en pausa. Control manual por teclado activo.";
  }

  btnStopVoice.addEventListener("click", stopVoiceReading);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !document.getElementById("segmento-2").hidden) {
      stopVoiceReading();
    }
  });

  // Validación semántica al cambiar sala
  selectSala.addEventListener("change", () => {
    if (selectSala.value === "sala1") {
      seg2AlertText.textContent =
        "Error semántico: La Sala 1 ya está ocupada en este bloque. Por favor elige Sala 2 o Sala 3.";
    } else {
      seg2AlertText.textContent =
        "Aviso de estado: Sala accesible disponible y lista para confirmar.";
    }
  });

  seg2Form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (selectSala.value === "sala1") {
      seg2AlertText.textContent =
        "No se puede enviar: Sala 1 ocupada. Cambia a Sala 2 o Sala 3.";
      selectSala.focus();
      return;
    }
    seg2AlertText.textContent =
      "✅ Reserva confirmada exitosamente. Comprobante enviado en formato accesible.";
  });

  btnCancelSeg2.addEventListener("click", () => {
    selectSala.value = "sala2";
    seg2AlertText.textContent = "Formulario restablecido a valores iniciales.";
  });

  /* ========================================================================
     4. INTERACCIONES SEGMENTO 3: ADMINISTRADORES Y DOCENTES (HUMAN-IN-THE-LOOP)
     ======================================================================== */
  const adminPanel = document.getElementById("admin-panel");
  const btnDarkMode = document.getElementById("btn-dark-mode");
  const btnUndoAdmin = document.getElementById("btn-undo-admin");
  const adminSaveStatus = document.getElementById("admin-save-status");
  const adminSearch = document.getElementById("admin-search");
  const adminFilter = document.getElementById("admin-filter");

  // Pila para deshacer (Undo)
  let lastActionUndo = null;

  // Modo oscuro para fatiga visual
  btnDarkMode.addEventListener("click", () => {
    const isDark = adminPanel.classList.toggle("dark-mode");
    btnDarkMode.setAttribute("aria-pressed", String(isDark));
    btnDarkMode.textContent = isDark ? "☀️ Modo Oscuro: ON" : "🌙 Modo Oscuro: OFF";
  });

  // Aprobar propuestas de IA con supervisión humana
  document.querySelectorAll(".btn-approve-ai").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rowId = btn.dataset.id;
      const fixValue = btn.dataset.fix;
      const tableRow = document.querySelector(`#admin-table-body tr[data-id="${rowId}"]`);
      const anomalyCard = document.querySelector(`.anomaly-item[data-row-id="${rowId}"]`);

      if (!tableRow) return;

      const statusBadge = tableRow.querySelector(".status-tag");
      const targetCell =
        rowId === "014" ? tableRow.querySelector(".cell-nota") : tableRow.querySelector(".cell-asist");

      // Guardar estado anterior para Undo
      lastActionUndo = {
        rowId,
        prevCellText: targetCell.textContent,
        prevStatusText: statusBadge.textContent,
        anomalyCard,
      };

      // Aplicar cambio aprobado por el humano
      targetCell.textContent = fixValue;
      statusBadge.textContent = "Validado";
      statusBadge.classList.remove("warn");
      statusBadge.classList.add("ok");
      tableRow.dataset.status = "ok";

      anomalyCard.hidden = true;
      btnUndoAdmin.disabled = false;
      adminSaveStatus.textContent = `Cambio aprobado en Fila ${rowId}. Puedes revertirlo con "Deshacer".`;
    });
  });

  // Ignorar propuesta de IA
  document.querySelectorAll(".btn-reject-ai").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rowId = btn.dataset.id;
      const anomalyCard = document.querySelector(`.anomaly-item[data-row-id="${rowId}"]`);
      if (anomalyCard) anomalyCard.hidden = true;
      adminSaveStatus.textContent = `Sugerencia de IA ignorada para la Fila ${rowId}.`;
    });
  });

  // Botón Deshacer (Undo)
  btnUndoAdmin.addEventListener("click", () => {
    if (!lastActionUndo) return;
    const { rowId, prevCellText, prevStatusText, anomalyCard } = lastActionUndo;
    const tableRow = document.querySelector(`#admin-table-body tr[data-id="${rowId}"]`);
    const statusBadge = tableRow.querySelector(".status-tag");
    const targetCell =
      rowId === "014" ? tableRow.querySelector(".cell-nota") : tableRow.querySelector(".cell-asist");

    targetCell.textContent = prevCellText;
    statusBadge.textContent = prevStatusText;
    statusBadge.classList.remove("ok");
    statusBadge.classList.add("warn");
    tableRow.dataset.status = "ia";

    if (anomalyCard) anomalyCard.hidden = false;
    lastActionUndo = null;
    btnUndoAdmin.disabled = true;
    adminSaveStatus.textContent = `↩️ Acción revertida en Fila ${rowId}.`;
  });

  // Búsqueda y filtrado en tiempo real
  function filterTable() {
    const query = adminSearch.value.toLowerCase();
    const filterVal = adminFilter.value;

    document.querySelectorAll("#admin-table-body tr").forEach((row) => {
      const textMatch = row.textContent.toLowerCase().includes(query);
      const statusMatch = filterVal === "all" || row.dataset.status === filterVal;
      row.hidden = !(textMatch && statusMatch);
    });
  }

  adminSearch.addEventListener("input", filterTable);
  adminFilter.addEventListener("change", filterTable);

  // Confirmación masiva y simulación de carga CSV
  document.getElementById("btn-csv-upload").addEventListener("click", () => {
    adminSaveStatus.textContent = "📂 Modo carga masiva (.CSV/Excel) listo para importar registros.";
  });

  document.getElementById("btn-export-data").addEventListener("click", () => {
    adminSaveStatus.textContent = "⬇️ Exportando reporte consolidado en formato .CSV...";
  });

  document.getElementById("btn-save-admin").addEventListener("click", () => {
    adminSaveStatus.textContent = "✅ Todos los cambios masivos han sido guardados y auditados.";
  });
});
