/* Menu mobile */
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

/* Arte provisória para o card de programador sênior (usada se a foto não existir) */
window.DEV_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#2a0a5e"/>' +
  '<g font-family="monospace" font-size="38" fill="#e9d5ff"><text x="60" y="130">const objetivo = {</text>' +
  '<text x="110" y="200">cargo: "programador sênior",</text><text x="110" y="270">estudar: "todo dia",</text>' +
  '<text x="110" y="340">desistir: false</text><text x="60" y="410">};</text></g></svg>');

/* Imagem ampliada: abre com animação a partir do ponto clicado */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const box = document.createElement("div");
box.className = "lightbox";
box.setAttribute("role", "dialog");
box.setAttribute("aria-modal", "true");
box.setAttribute("aria-label", "Imagem ampliada");
box.innerHTML = '<button class="lightbox-close" aria-label="Fechar imagem">×</button><img alt="">';
document.body.appendChild(box);
const bigImg = box.querySelector("img");
let lastTrigger = null;

function openLightbox(img) {
  lastTrigger = img;
  const r = img.getBoundingClientRect();
  bigImg.src = img.currentSrc || img.src;
  bigImg.alt = img.alt;
  box.style.setProperty("--ox", (r.left + r.width / 2) + "px");
  box.style.setProperty("--oy", (r.top + r.height / 2) + "px");
  box.classList.add("show");
  document.body.classList.add("no-scroll");
  box.querySelector("button").focus();
}
function closeLightbox() {
  if (!box.classList.contains("show")) return;
  box.classList.remove("show");
  document.body.classList.remove("no-scroll");
  if (lastTrigger) lastTrigger.focus({ preventScroll: true });
}

document.querySelectorAll(".zoomable").forEach(img => {
  img.addEventListener("click", () => openLightbox(img));
  img.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(img); }
  });
});
box.addEventListener("click", closeLightbox);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
