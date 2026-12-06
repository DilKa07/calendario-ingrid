const STORAGE_KEY = "adviento_ingrid_dilmer_v5";

const DEFAULT_DATA = {
  recipient: "Ingrid",
  sender: "Dilmer",
  signoff: "Con todo mi amor, Dilmer. Recuerda que a pesar de todo Te amo.",
  subtitle: "24 sorpresas para recordarte cuánto me importas",
  openedDays: [],
  messages: {
    1: {
      title: "Empieza este diciembre contigo",
      body: "Ingrid, hoy arranca diciembre y quise hacer este rincón especial para ti. Cada cajita es una forma de recordarte lo importante que eres para mí y lo bonito que se siente tenerte en mi vida."
    },
    2: {
      title: "Lo que haces en mis días",
      body: "Hay algo muy especial en tu forma de ser que logra calmarme y alegrarme incluso en los días más pesados. Gracias por existir y por ser tú."
    },
    3: {
      title: "Un pedacito de mí para ti",
      body: "A veces las palabras faltan, pero el cariño se nota. Que sepas que aquí tienes a alguien que te valora de verdad."
    },
    4: {
      title: "Tu sonrisa favorita",
      body: "Si hoy el día está un poco difícil, ojalá este mensaje te saque una sonrisa. Tu alegría tiene un efecto único en mí."
    },
    5: {
      title: "Pequeños detalles que importan",
      body: "No hace falta un gran motivo para pensar en ti; apareces en mi mente de forma natural y siempre me haces bien."
    },
    6: {
      title: "Un abrazo a la distancia",
      photo: "IMG/foto6.jpeg",
      body: "Hoy te mando un abrazo bien sincero y cálido. A pesar de todo, mi cariño por ti sigue ahí, firme y de verdad."
    },
    7: {
      title: "Lo que admiro de ti",
      body: "Admiro tu corazón, tu esfuerzo y esa esencia tan tuya que te hace incomparable. Nunca dudes de lo valiosa que eres."
    },
    8: {
      title: "Un deseo para este mes",
      body: "Deseo que diciembre te traiga tranquilidad, paz en tu corazón, momentos lindos y muchos motivos para sonreír."
    },
    9: {
      title: "Cómplices de historias",
      body: "Me encanta lo nuestro, las conversaciones, las risas y cada instante compartido. Cada momento contigo suma."
    },
    10: {
      title: "Diez días de este recorrido",
      body: "Ya llevamos diez días de esta cuenta regresiva y cada uno me sirve para recordar cuánto me importas, Ingrid."
    },
    11: {
      title: "Lo que siento sin rodeos",
      body: "A pesar de los altibajos o de cualquier circunstancia, lo que siento por ti no se borra de un día para otro. Te amo."
    },
    12: {
      title: "Un respiro en medio del mes",
      body: "Hoy tómate un momento para ti, respira profundo y recuerda que no estás sola y que alguien piensa en ti con mucho amor."
    },
    13: {
      title: "Ganas de seguir compartiendo",
      body: "Ojalá este mes y lo que viene nos regalen más charlas sinceras, buenos momentos y calma."
    },
    14: {
      title: "Tu luz propia",
      body: "Tienes una luz muy bonita, Ingrid. Incluso cuando sientes que estás cansada, sigues brillando a tu manera."
    },
    15: {
      title: "Mitad de diciembre",
      body: "Llegamos a la mitad del mes. Gracias por formar parte de mi historia y por dejar tantas huellas bonitas."
    },
    16: {
      title: "Un detalle pendiente",
      body: "Esta cajita guarda un antojo o detalle pendiente para ti. Porque los gestos bonitos nunca sobran."
    },
    17: {
      title: "La víspera de tu día",
      body: "Mañana es un día muy especial porque celebramos tu cumpleaños, Ingrid. Que hoy empieces a sentir toda la alegría que mereces."
    },
    18: {
      title: "🎂 ¡Feliz cumpleaños, Ingrid! 🎂",
      photo: "IMG/foto18.jpeg",
      body: "Hoy celebramos tu vida y tu cumpleaños, Ingrid. Gracias por existir, por tu esencia y por cada momento que has marcado. Pido que este nuevo año de vida te traiga paz, salud, sueños cumplidos y muchísima felicidad. Perdón que a pesar de las discusiones siempre quiero lo mejor para ti y una vez más: Te amo necronchis. Recuerda que a pesar de todo, te amo."
    },
    19: {
      title: "Siguiendo la celebración",
      body: "Ayer fue tu cumpleaños y hoy sigo celebrando la suerte de tenerte en mi vida. Que la alegría de tu día te acompañe toda la semana."
    },
    20: {
      title: "Cinco días para Nochebuena",
      body: "Se siente cerca la Navidad y con ella las ganas de desearte siempre lo mejor, hoy y en cada etapa."
    },
    21: {
      title: "Gracias, Ingrid",
      body: "Gracias por los momentos buenos, por lo vivido y por ser una persona tan importante en mi camino."
    },
    22: {
      title: "Casi en la recta final",
      body: "Ya falta muy poco para el 24. Quería recordarte hoy que tu felicidad y tu bienestar siempre me importan."
    },
    23: {
      title: "Un día antes de Nochebuena",
      body: "Mañana es Nochebuena. Que hoy descanses bonito y sientas cerca todo el cariño que te mando."
    },
    24: {
      title: "✨ ¡Feliz Nochebuena, Ingrid! ✨",
      photo: "IMG/foto24.jpeg",
      body: "Llegó el día 24. Gracias por cada momento compartido, por lo que eres y por lo que significas para mí. Recuerda que a pesar de todo, te amo muchísimo."
    },
    25: {
      title: "🎄 ¡Feliz Navidad, mi amor! 🎄",
      body: "Hoy es Navidad y mi mayor deseo para ti es paz, amor, salud y alegría. Gracias por estar en mi vida. Te amo hoy y siempre."
    }
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      openedDays: Array.isArray(parsed.openedDays) ? parsed.openedDays : [],
      messages: {
        ...structuredClone(DEFAULT_DATA.messages),
        ...(parsed.messages || {})
      }
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

let state = loadState();
let previewAllUnlocked = false;
let activeDay = null;
let musicEnabled = false;
let birthdayTrackPlaying = false;

const els = {
  snowLayer: document.getElementById("snow-layer"),
  doorScreen: document.getElementById("door-screen"),
  doorKicker: document.getElementById("door-kicker"),
  doorTitle: document.getElementById("door-title"),
  doorBadge: document.getElementById("door-badge"),
  openDoorBtn: document.getElementById("open-door-btn"),
  reenterDoorBtn: document.getElementById("reenter-door-btn"),
  calendarApp: document.getElementById("calendar-app"),
  todayPill: document.getElementById("today-pill"),
  countdownPill: document.getElementById("countdown-pill"),
  previewToggleBtn: document.getElementById("preview-toggle-btn"),
  musicToggleBtn: document.getElementById("music-toggle-btn"),
  customizeOpenBtn: document.getElementById("customize-open-btn"),
  heroRecipient: document.getElementById("hero-recipient"),
  heroSubtitle: document.getElementById("hero-subtitle"),
  progressLabel: document.getElementById("progress-label"),
  progressPercent: document.getElementById("progress-percent"),
  progressFill: document.getElementById("progress-fill"),
  giftsGrid: document.getElementById("gifts-grid"),
  signoffText: document.getElementById("signoff-text"),
  reminderBtn: document.getElementById("reminder-btn"),
  homescreenBtn: document.getElementById("homescreen-btn"),
  letterModal: document.getElementById("letter-modal"),
  letterDayTag: document.getElementById("letter-day-tag"),
  letterTitle: document.getElementById("letter-title"),
  envelopeStage: document.getElementById("envelope-stage"),
  openEnvelopeBtn: document.getElementById("open-envelope-btn"),
  letterPaper: document.getElementById("letter-paper"),
  letterBadge: document.getElementById("letter-badge"),
  letterPhotoWrap: document.getElementById("letter-photo-wrap"),
  letterPhoto: document.getElementById("letter-photo"),
  letterBody: document.getElementById("letter-body"),
  letterSignature: document.getElementById("letter-signature"),
  lockedModal: document.getElementById("locked-modal"),
  lockedDayTag: document.getElementById("locked-day-tag"),
  lockedTitle: document.getElementById("locked-title"),
  lockedDaysCount: document.getElementById("locked-days-count"),
  lockedSubtext: document.getElementById("locked-subtext"),
  homescreenModal: document.getElementById("homescreen-modal"),
  customizeModal: document.getElementById("customize-modal"),
  customizeForm: document.getElementById("customize-form"),
  inputRecipient: document.getElementById("input-recipient"),
  inputSender: document.getElementById("input-sender"),
  inputSignoff: document.getElementById("input-signoff"),
  inputSubtitle: document.getElementById("input-subtitle"),
  selectDay: document.getElementById("select-day"),
  inputDayTitle: document.getElementById("input-day-title"),
  inputDayMessage: document.getElementById("input-day-message"),
  resetDefaultsBtn: document.getElementById("reset-defaults-btn"),
  toast: document.getElementById("toast"),
  bgMusic: document.getElementById("bg-music"),
  birthdayMusic: document.getElementById("birthday-music")
};

function updateMusicButton() {
  if (!els.musicToggleBtn) return;
  if (birthdayTrackPlaying) {
    els.musicToggleBtn.textContent = "🎂 Canción cumple";
    els.musicToggleBtn.classList.add("is-music-on");
  } else if (musicEnabled) {
    els.musicToggleBtn.textContent = "🎵 Navidad: On";
    els.musicToggleBtn.classList.add("is-music-on");
  } else {
    els.musicToggleBtn.textContent = "🎵 Música: Off";
    els.musicToggleBtn.classList.remove("is-music-on");
  }
}

async function startChristmasMusic() {
  if (!els.bgMusic) return;
  try {
    els.bgMusic.volume = 0.45;
    await els.bgMusic.play();
    musicEnabled = true;
    birthdayTrackPlaying = false;
    updateMusicButton();
  } catch (err) {
    console.warn("No se pudo iniciar la música navideña:", err);
    musicEnabled = false;
    updateMusicButton();
  }
}

function stopAllMusic() {
  if (els.bgMusic) {
    els.bgMusic.pause();
  }
  if (els.birthdayMusic) {
    els.birthdayMusic.pause();
    els.birthdayMusic.currentTime = 0;
  }
  musicEnabled = false;
  birthdayTrackPlaying = false;
  updateMusicButton();
}

async function playBirthdaySongForDay18() {
  if (!els.birthdayMusic) return;
  if (els.bgMusic) {
    els.bgMusic.pause();
  }
  try {
    els.birthdayMusic.currentTime = 0;
    els.birthdayMusic.volume = 0.6;
    await els.birthdayMusic.play();
    birthdayTrackPlaying = true;
    updateMusicButton();
  } catch (err) {
    console.warn("No se pudo reproducir la canción del día 18:", err);
    birthdayTrackPlaying = false;
    updateMusicButton();
  }
}

function restoreChristmasMusicIfNeeded() {
  if (!birthdayTrackPlaying) return;
  if (els.birthdayMusic) {
    els.birthdayMusic.pause();
    els.birthdayMusic.currentTime = 0;
  }
  birthdayTrackPlaying = false;
  if (musicEnabled && els.bgMusic) {
    els.bgMusic.play().catch(() => {});
  }
  updateMusicButton();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2600);
}

function getDateContext() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const date = now.getDate();

  const currentDecemberDay = month === 11 ? date : month > 11 ? 25 : 0;
  const christmas = new Date(year, 11, 25);
  const startOfToday = new Date(year, now.getMonth(), date);
  const diffDays = Math.max(0, Math.ceil((christmas - startOfToday) / (1000 * 60 * 60 * 24)));

  const formattedDate = now.toLocaleDateString("es-PE", {
    day: "numeric",
    month: "short"
  });

  return { year, currentDecemberDay, diffDays, formattedDate };
}

function isDayUnlocked(day) {
  if (previewAllUnlocked) return true;
  const { currentDecemberDay } = getDateContext();
  return day <= currentDecemberDay;
}

function renderTexts() {
  els.doorBadge.textContent = state.recipient;
  els.doorTitle.textContent = `${state.sender} te espera dentro`;
  els.heroRecipient.textContent = state.recipient;
  els.heroSubtitle.textContent = state.subtitle;
  els.signoffText.textContent = state.signoff;

  const { diffDays, formattedDate } = getDateContext();
  els.todayPill.textContent = `Hoy: ${formattedDate}`;
  els.countdownPill.textContent =
    diffDays === 0 ? "¡Hoy es Navidad!" : `${diffDays} ${diffDays === 1 ? "día" : "días"} hasta Navidad`;

  const openedCount = state.openedDays.length;
  const pct = Math.round((openedCount / 25) * 100);
  els.progressLabel.textContent = `${openedCount} de 25 cajitas abiertas`;
  els.progressPercent.textContent = `${pct}%`;
  els.progressFill.style.width = `${pct}%`;
}

function renderGrid() {
  els.giftsGrid.innerHTML = "";
  const order = Array.from({ length: 25 }, (_, i) => i + 1);

  order.forEach((day) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const unlocked = isDayUnlocked(day);
    const opened = state.openedDays.includes(day);

    let toneClass = day % 2 === 0 ? "gift-box--red" : "gift-box--rose";
    if (day === 18) toneClass = "gift-box--18";
    if (day === 24) toneClass = "gift-box--24";

    btn.className = `gift-box ${toneClass} ${opened ? "is-opened" : ""} ${unlocked && !opened ? "is-unlocked-today" : ""}`;
    btn.setAttribute("aria-label", day === 18 ? `Día 18, cumpleaños de ${state.recipient}` : `Día ${day} de diciembre`);

    let statusText = opened ? "Abierta" : unlocked ? "Abrir" : `${day} dic`;
    if (day === 18 && !opened) {
      statusText = unlocked ? "🎂 ¡Cumple!" : "🎂 18 dic";
    }

    const bowIcon = day === 24 ? "✨" : day === 18 ? "🎂" : "🎀";

    btn.innerHTML = `
      <span class="gift-ribbon-v"></span>
      <span class="gift-ribbon-h"></span>
      <span class="gift-bow">${bowIcon}</span>
      <span class="gift-number">${day}</span>
      <span class="gift-status">${statusText}</span>
    `;

    btn.addEventListener("click", () => handleGiftClick(day));
    els.giftsGrid.appendChild(btn);
  });
}

function handleGiftClick(day) {
  if (isDayUnlocked(day)) {
    openLetterModal(day);
  } else {
    openLockedModal(day);
  }
}

function openLetterModal(day) {
  activeDay = day;
  const msg = state.messages[day] || DEFAULT_DATA.messages[day];
  els.letterDayTag.textContent = day === 18
    ? `DÍA 18 · ¡CUMPLEAÑOS DE ${state.recipient.toUpperCase()}!`
    : `DÍA ${day} · ${day} DE DICIEMBRE`;
  els.letterTitle.textContent = msg.title;

  if (day === 18) {
    els.letterBadge.textContent = `🎂 Cumpleaños de ${state.recipient}`;
  } else if (day === 24) {
    els.letterBadge.textContent = "Sorpresa especial de Nochebuena";
  } else {
    els.letterBadge.textContent = `Cajita #${day}`;
  }

  if (msg.photo) {
    els.letterPhotoWrap.classList.remove("hidden");
    els.letterPhoto.src = msg.photo;
    els.letterPhoto.alt = `Foto del día ${day} para ${state.recipient}`;
  } else {
    els.letterPhotoWrap.classList.add("hidden");
    els.letterPhoto.removeAttribute("src");
  }

  els.letterBody.textContent = msg.body;
  els.letterSignature.textContent = state.signoff;

  const alreadyOpened = state.openedDays.includes(day);
  if (alreadyOpened) {
    els.envelopeStage.classList.add("hidden");
    els.letterPaper.classList.remove("hidden");
    if (day === 18) {
      playBirthdaySongForDay18();
    }
  } else {
    els.envelopeStage.classList.remove("hidden");
    els.letterPaper.classList.add("hidden");
  }

  els.letterModal.classList.remove("hidden");
}

function revealLetter() {
  if (activeDay === null) return;
  els.envelopeStage.classList.add("hidden");
  els.letterPaper.classList.remove("hidden");

  if (activeDay === 18) {
    playBirthdaySongForDay18();
  }

  if (!state.openedDays.includes(activeDay)) {
    state.openedDays.push(activeDay);
    saveState();
    renderTexts();
    renderGrid();
  }
}

function openLockedModal(day) {
  const { year, currentDecemberDay } = getDateContext();
  const targetDate = new Date(year, 11, day);
  const todayRef = new Date(year, 11, Math.max(1, currentDecemberDay || 1));
  const daysLeft = Math.max(1, Math.ceil((targetDate - todayRef) / (1000 * 60 * 60 * 24)));

  els.lockedDayTag.textContent = day === 18 ? `DÍA 18 · CUMPLEAÑOS DE ${state.recipient.toUpperCase()}` : `DÍA ${day}`;
  els.lockedTitle.textContent = day === 18
    ? `¡Falta poco para tu cumple, ${state.recipient}! 🎂`
    : `Todavía no, ${state.recipient} 😉`;
  els.lockedDaysCount.textContent = `${daysLeft} ${daysLeft === 1 ? "día" : "días"}`;
  els.lockedSubtext.textContent = day === 18
    ? `Esta sorpresa de cumpleaños se abre el 18 de diciembre.`
    : `Esta cajita se abre el ${day} de diciembre.`;
  els.lockedModal.classList.remove("hidden");
}

function downloadDailyReminderICS() {
  const { year } = getDateContext();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Calendario de Adviento//ES",
    "BEGIN:VEVENT",
    `UID:adviento-${year}-${state.recipient.toLowerCase().replace(/\s+/g, "-")}@calendario`,
    `DTSTAMP:${year}1201T080000`,
    `DTSTART:${year}1201T080000`,
    `DTEND:${year}1201T081500`,
    `RRULE:FREQ=DAILY;UNTIL=${year}1225T080000`,
    `SUMMARY:🎁 Abre tu cajita de Adviento (${state.recipient})`,
    `DESCRIPTION:Tu sorpresa diaria de ${state.sender} te está esperando.`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([lines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "recordatorio-adviento-8am.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Recordatorio diario (8:00 a.m.) descargado");
}

function populateCustomizeModal() {
  els.inputRecipient.value = state.recipient;
  els.inputSender.value = state.sender;
  els.inputSignoff.value = state.signoff;
  els.inputSubtitle.value = state.subtitle;

  els.selectDay.innerHTML = "";
  for (let d = 1; d <= 25; d++) {
    const opt = document.createElement("option");
    opt.value = d;
    opt.textContent = d === 18 ? `Día 18 de diciembre (🎂 Cumpleaños)` : `Día ${d} de diciembre`;
    els.selectDay.appendChild(opt);
  }
  const initialDay = activeDay || 18;
  els.selectDay.value = initialDay;
  loadDayEditor(initialDay);
}

function loadDayEditor(day) {
  const msg = state.messages[day] || DEFAULT_DATA.messages[day];
  els.inputDayTitle.value = msg.title;
  els.inputDayMessage.value = msg.body;
}

function createSnow() {
  for (let i = 0; i < 24; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    const size = 2 + Math.random() * 4;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.25 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${Math.random() * -10}s`;
    els.snowLayer.appendChild(flake);
  }
}

// Eventos
els.openDoorBtn.addEventListener("click", () => {
  startChristmasMusic();
  els.openDoorBtn.classList.add("is-open");
  setTimeout(() => {
    els.doorScreen.classList.add("opening");
    setTimeout(() => {
      els.doorScreen.classList.add("hidden");
      els.doorScreen.classList.remove("opening");
      els.openDoorBtn.classList.remove("is-open");
      els.calendarApp.classList.remove("hidden");
      renderTexts();
      renderGrid();
    }, 550);
  }, 450);
});

els.reenterDoorBtn.addEventListener("click", () => {
  restoreChristmasMusicIfNeeded();
  els.calendarApp.classList.add("hidden");
  els.doorScreen.classList.remove("hidden");
});

els.musicToggleBtn.addEventListener("click", () => {
  if (birthdayTrackPlaying) {
    if (els.birthdayMusic && !els.birthdayMusic.paused) {
      els.birthdayMusic.pause();
      showToast("Canción del cumpleaños pausada");
    } else if (els.birthdayMusic) {
      els.birthdayMusic.play().catch(() => {});
      showToast("Reproduciendo canción del cumpleaños");
    }
    return;
  }

  if (musicEnabled) {
    stopAllMusic();
    showToast("Música navideña pausada");
  } else {
    startChristmasMusic();
    showToast("Música navideña activada");
  }
});

els.previewToggleBtn.addEventListener("click", () => {
  previewAllUnlocked = !previewAllUnlocked;
  els.previewToggleBtn.textContent = previewAllUnlocked ? "Modo: Ver todos" : "Modo: Real";
  renderGrid();
  showToast(previewAllUnlocked ? "Vista previa activada (todos los días)" : "Modo real por fecha activado");
});

els.openEnvelopeBtn.addEventListener("click", revealLetter);

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-close");
    document.getElementById(targetId).classList.add("hidden");
    if (targetId === "letter-modal") {
      restoreChristmasMusicIfNeeded();
    }
  });
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      backdrop.classList.add("hidden");
      if (backdrop.id === "letter-modal") {
        restoreChristmasMusicIfNeeded();
      }
    }
  });
});

els.reminderBtn.addEventListener("click", downloadDailyReminderICS);
els.homescreenBtn.addEventListener("click", () => els.homescreenModal.classList.remove("hidden"));

els.customizeOpenBtn.addEventListener("click", () => {
  populateCustomizeModal();
  els.customizeModal.classList.remove("hidden");
});

els.selectDay.addEventListener("change", (e) => {
  loadDayEditor(Number(e.target.value));
});

els.customizeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const day = Number(els.selectDay.value);
  state.recipient = els.inputRecipient.value.trim() || DEFAULT_DATA.recipient;
  state.sender = els.inputSender.value.trim() || DEFAULT_DATA.sender;
  state.signoff = els.inputSignoff.value.trim() || DEFAULT_DATA.signoff;
  state.subtitle = els.inputSubtitle.value.trim() || DEFAULT_DATA.subtitle;
  state.messages[day] = {
    ...(state.messages[day] || {}),
    title: els.inputDayTitle.value.trim() || `Día ${day}`,
    body: els.inputDayMessage.value.trim() || ""
  };
  saveState();
  renderTexts();
  renderGrid();
  els.customizeModal.classList.add("hidden");
  showToast("Cambios guardados");
});

els.resetDefaultsBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_DATA);
  renderTexts();
  renderGrid();
  populateCustomizeModal();
  showToast("Valores originales restaurados");
});

createSnow();
updateMusicButton();
renderTexts();
renderGrid();