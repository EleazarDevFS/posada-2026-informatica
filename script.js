"use strict";

const EVENT = {
  start: "2026-12-18T21:00:00",
  title: "Posada Informática 2026 · UNSIS",
  description:
    "Posada de la Licenciatura en Informática, después de la calenda por las calles de Miahuatlán.",
  location: "Miahuatlán de Porfirio Díaz, Oaxaca",
  icsName: "posada-informatica-2026.ics"
};

const PINATA_MESSAGES = [
  "Piñata rota. Nos vemos el 18 de diciembre.",
  "Cayó más dulce que bugs en producción.",
  "Siete picos, siete capas del modelo OSI.",
  "Ese golpe merece mención honorífica.",
  "Esto no venía en el temario de Informática.",
  "Licenciatura en Informática: 1, piñata: 0.",
  "La piñata hizo merge sin conflictos.",
  "Compiló a la primera. Milagro de diciembre.",
  "El bug era un punto y coma. Otra vez.",
  "while (!piñata.rota) { golpe(); }",
  "Error 404: piñata not found.",
  "La base de datos quedó llena de caramelos.",
  "Ese golpe fue un push directo a main.",
  "La cola del ponche es FIFO."
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/* --------------------------------------------------------------------------
   Iconos (Lucide)
   -------------------------------------------------------------------------- */

if (window.lucide && typeof window.lucide.createIcons === "function") {
  window.lucide.createIcons({
    attrs: {
      "stroke-width": 1.8,
      "aria-hidden": "true",
      focusable: "false"
    }
  });
}

/* --------------------------------------------------------------------------
   Avisos emergentes
   -------------------------------------------------------------------------- */

const toastEl = $("#toast");
let toastTimer = 0;

function toast(message) {
  if (!toastEl) return;
  window.clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 3800);
}

/* --------------------------------------------------------------------------
   Cuenta regresiva
   -------------------------------------------------------------------------- */

function setupCountdown() {
  const units = {
    days: $('[data-unit="days"]'),
    hours: $('[data-unit="hours"]'),
    minutes: $('[data-unit="minutes"]'),
    seconds: $('[data-unit="seconds"]')
  };
  const note = $("#countdown-note");

  if (!units.days || !units.hours || !units.minutes || !units.seconds) return;

  const target = new Date(EVENT.start).getTime();
  const pad = (value) => String(value).padStart(2, "0");

  function tick() {
    const diff = target - Date.now();

    if (diff <= 0) {
      units.days.textContent = "00";
      units.hours.textContent = "00";
      units.minutes.textContent = "00";
      units.seconds.textContent = "00";
      if (note) note.textContent = "La posada ya comenzó. ¡A celebrar!";
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    units.days.textContent = pad(days);
    units.hours.textContent = pad(hours);
    units.minutes.textContent = pad(minutes);
    units.seconds.textContent = pad(seconds);
  }

  tick();
  window.setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   Estrellas del cielo
   -------------------------------------------------------------------------- */

function setupStars() {
  const sky = $("#stars");
  if (!sky) return;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 85; i += 1) {
    const star = document.createElement("span");
    const size = 1 + Math.random() * 1.8;

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.setProperty("--dur", `${2.5 + Math.random() * 4}s`);
    star.style.setProperty("--delay", `${Math.random() * -6}s`);
    fragment.appendChild(star);
  }

  sky.appendChild(fragment);
}

/* --------------------------------------------------------------------------
   Confeti
   -------------------------------------------------------------------------- */

const confettiCanvas = $("#confetti");
const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;

const CONFETTI_COLORS = ["#f3b13c", "#ffd98a", "#d93a4a", "#187a52", "#ef7f90", "#fdf5e6", "#379c96"];

let confetti = [];
let confettiFrame = 0;

function sizeConfettiCanvas() {
  if (!confettiCanvas || !confettiCtx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = Math.floor(window.innerWidth * dpr);
  confettiCanvas.height = Math.floor(window.innerHeight * dpr);
  confettiCanvas.style.width = `${window.innerWidth}px`;
  confettiCanvas.style.height = `${window.innerHeight}px`;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createParticle(x, y, angle, speed) {
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 4,
    width: 5 + Math.random() * 6,
    height: 8 + Math.random() * 10,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.28,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    life: 110 + Math.random() * 70,
    shape: Math.random() < 0.2 ? "circle" : "rect"
  };
}

function burst(x, y, amount = 100) {
  if (!confettiCtx || prefersReducedMotion.matches) return;

  for (let i = 0; i < amount; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 10;
    confetti.push(createParticle(x, y, angle, speed));
  }

  if (confetti.length > 650) {
    confetti.splice(0, confetti.length - 650);
  }

  if (!confettiFrame) {
    confettiFrame = window.requestAnimationFrame(drawConfetti);
  }
}

function drawConfetti() {
  if (!confettiCtx) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  confettiCtx.clearRect(0, 0, width, height);

  for (let i = confetti.length - 1; i >= 0; i -= 1) {
    const p = confetti[i];

    p.vy += 0.18;
    p.vx *= 0.994;
    p.vy *= 0.994;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;
    p.life -= 1;

    if (p.life <= 0 || p.y > height + 60) {
      confetti.splice(i, 1);
      continue;
    }

    confettiCtx.save();
    confettiCtx.globalAlpha = Math.min(1, p.life / 35);
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rotation);
    confettiCtx.fillStyle = p.color;

    if (p.shape === "circle") {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.width / 2, 0, Math.PI * 2);
      confettiCtx.fill();
    } else {
      confettiCtx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
    }

    confettiCtx.restore();
  }

  if (confetti.length > 0) {
    confettiFrame = window.requestAnimationFrame(drawConfetti);
  } else {
    confettiCtx.clearRect(0, 0, width, height);
    confettiFrame = 0;
  }
}

function setupPinata() {
  let lastMessageIndex = -1;

  $$("[data-pinata]").forEach((button) => {
    button.addEventListener("click", () => {
      const rect = button.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 90);
      burst(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * 0.18, 45);

      let index = Math.floor(Math.random() * PINATA_MESSAGES.length);
      if (PINATA_MESSAGES.length > 1 && index === lastMessageIndex) {
        index = (index + 1) % PINATA_MESSAGES.length;
      }
      lastMessageIndex = index;

      toast(PINATA_MESSAGES[index]);
    });
  });
}

/* --------------------------------------------------------------------------
   Guardar la fecha (archivo .ics)
   -------------------------------------------------------------------------- */

function foldLine(line) {
  if (line.length <= 73) return line;

  /* Pliega por octetos UTF-8 para no exceder 75 por línea (RFC 5545). */
  const encoder = new TextEncoder();
  const chunks = [];
  let current = "";
  let currentBytes = 0;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;

    if (currentBytes + charBytes > 73) {
      chunks.push(current);
      current = "";
      currentBytes = 0;
    }

    current += char;
    currentBytes += charBytes;
  }

  if (current) chunks.push(current);

  return chunks.join("\r\n ");
}

function escapeIcsText(text) {
  return String(text)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function buildIcs() {
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Licenciatura en Informatica UNSIS//Posada 2026//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:posada-informatica-2026@unsis.edu.mx",
    `DTSTAMP:${stamp}`,
    "DTSTART;VALUE=DATE:20261218",
    "DTEND;VALUE=DATE:20261219",
    `SUMMARY:${escapeIcsText(EVENT.title)}`,
    `DESCRIPTION:${escapeIcsText(EVENT.description)}`,
    `LOCATION:${escapeIcsText(EVENT.location)}`,
    "STATUS:CONFIRMED",
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
    "END:VCALENDAR"
  ];

  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}

function downloadIcs() {
  const blob = new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = EVENT.icsName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  toast("Fecha guardada. Aparta el viernes 18 de diciembre.");
}

/* --------------------------------------------------------------------------
   Compartir
   -------------------------------------------------------------------------- */

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      /* Continúa con el método alternativo. */
    }
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.top = "-9999px";
  document.body.appendChild(field);
  field.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  }

  field.remove();
  return copied;
}

async function shareInvitation() {
  const url = window.location.href;
  const data = {
    title: EVENT.title,
    text: "Posada de Informática 2026: viernes 18 de diciembre, después de la calenda. ¡Nos vemos!",
    url
  };

  if (navigator.share) {
    try {
      await navigator.share(data);
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  const copied = await copyText(url);
  toast(copied ? "Enlace copiado. Invita a tus compañeros." : "Copia el enlace de esta página para compartirla.");
}

/* --------------------------------------------------------------------------
   Barra superior al hacer scroll
   -------------------------------------------------------------------------- */

function setupTopbar() {
  const topbar = $("#topbar");
  if (!topbar) return;

  function update() {
    topbar.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.65);
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   Aparición de bloques al hacer scroll
   -------------------------------------------------------------------------- */

function setupReveal() {
  if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) return;

  const targets = $$(".section__head, .split > *, .timeline li, .card, .chips-title, .chips");

  if (targets.length === 0) return;

  const groups = $$(".timeline, .cards, .chips");

  groups.forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      child.style.transitionDelay = `${Math.min(index, 5) * 55}ms`;
    });
  });

  targets.forEach((element) => element.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
        window.setTimeout(() => {
          entry.target.style.transitionDelay = "0ms";
        }, 900);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.12 }
  );

  targets.forEach((element) => observer.observe(element));
}

/* --------------------------------------------------------------------------
   Arranque
   -------------------------------------------------------------------------- */

function init() {
  sizeConfettiCanvas();
  setupCountdown();
  setupStars();
  setupPinata();
  setupTopbar();
  setupReveal();

  window.addEventListener("resize", sizeConfettiCanvas);

  const saveButton = $("#save-date");
  if (saveButton) saveButton.addEventListener("click", downloadIcs);

  $$("[data-share]").forEach((button) => {
    button.addEventListener("click", shareInvitation);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
