import { profile } from "./profile.js";
import { photoArchive } from "./gallery.js";

document.documentElement.classList.add("js");

const e = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));
const person = profile.person;
const contact = person.contact;
const heroSources = ["arsene (69).jpeg", "arsene (71).jpeg", "arsene (93).jpeg", "arsene (82).jpeg", "arsene (132).jpeg"];
const heroLabels = ["Founder", "In motion", "Personal style", "Everyday", "M.A.R.J.E.N.E"];
const heroPhotos = heroSources.map((source) => photoArchive.find((photo) => photo.source === source)).filter(Boolean);
const aboutPhoto = photoArchive.find((photo) => photo.source === "arsene (101).jpeg") || photoArchive[4];

const logoSlugs = {
  C: "c", "C++": "cplusplus", Dart: "dart", Flutter: "flutter", PHP: "php", Laravel: "laravel",
  JavaScript: "javascript", TypeScript: "typescript", React: "react", "Next.js": "nextdotjs",
  HTML: "html5", CSS: "css", Rust: "rust", Python: "python", PostgreSQL: "postgresql",
  MySQL: "mysql", SQLite: "sqlite", Git: "git", GitHub: "github",
};
const technologies = Object.keys(logoSlugs);

const arrowIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const icons = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3H4.8C3.8 3 3 3.8 3 4.8 3 13.7 10.3 21 19.2 21c1 0 1.8-.8 1.8-1.8v-2.4l-4.3-1.5-1.5 2a15.7 15.7 0 0 1-6.5-6.5l2-1.5L9.2 5 7.2 3Z"/></svg>',
  contact: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2.5"/><path d="M5.5 17c.8-2 2-3 3.5-3s2.7 1 3.5 3M15 9h3m-3 4h3"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="wa-bubble" d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20l1-4.7a8.5 8.5 0 1 1 16.5-3.6Z"/><path class="wa-phone" d="M8.1 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.4.8 1.1 1.5 1.9 2 .3.2.5.2.7-.1l.7-.8c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .3-.1 1-.6 1.4-.5.5-1.2.8-2 .7-1.1-.1-2.6-.8-4.1-2.2-1.4-1.3-2.3-2.8-2.5-4-.2-.9.1-1.7.6-2.1.2-.2.5-.3.7-.3Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
  web: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="7" width="38" height="34" rx="4"/><path d="M5 16h38M12 11.5h.01M17 11.5h.01M22 11.5h.01M18 25l-5 5 5 5m12-10 5 5-5 5m-4-12-3 14"/></svg>',
  mobile: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="13" y="4" width="22" height="40" rx="4"/><path d="M20 10h8m-7 27h6"/></svg>',
  systems: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="8" width="32" height="32" rx="4"/><path d="M17 17h14v14H17zM18 4v4m12-4v4M18 40v4m12-4v4M4 18h4m-4 12h4m32-12h4m-4 12h4"/></svg>',
  product: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 5 18 10v18L24 43 6 33V15L24 5Z"/><path d="m6 15 18 10 18-10M24 25v18m-9-23 18 10"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  previous: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause-mark" d="M9 6v12M15 6v12"/><path class="play-mark" d="m8 5 11 7-11 7z"/></svg>',
};

function renderHeader() {
  return `<header class="site-header"><a class="brand" href="#intro" aria-label="KNOW ME home"><img src="assets/know-me-mark.png" alt=""/><span>KNOW ME</span></a><nav class="main-nav" aria-label="Main navigation"><a href="#photos">Photos</a><a href="#profile">Profile</a><a href="#work">Work</a></nav><a class="header-cta" href="#contact">Let’s talk ${arrowIcon}</a></header>`;
}

function renderHero() {
  const slides = heroPhotos.map((photo, index) => `<img class="hero-slide${index === 0 ? " is-active" : ""}" data-hero-slide="${index}" src="${e(photo.src)}" alt="${e(photo.alt)}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async"${index === 0 ? "" : ' aria-hidden="true"'}/>`).join("");
  return `<section class="hero" id="intro" aria-labelledby="hero-title"><div class="hero-copy"><p class="hero-kicker">Founder <span>·</span> Software developer</p><h1 id="hero-title">Arsene<br/><em>Kahunga</em></h1><p class="hero-rotator"><span>Always</span><strong id="hero-word" aria-live="polite">building</strong></p><p class="hero-location">Kampala, Uganda</p><a class="hero-cta" href="#work">Explore my work ${arrowIcon}</a></div><figure class="hero-visual" aria-roledescription="carousel" aria-label="Portraits of Arsene Kahunga"><div class="hero-slides">${slides}</div><div class="hero-shade"></div><div class="hero-controls"><span id="hero-caption">${heroLabels[0]}</span><div class="hero-control-buttons"><button type="button" data-hero-prev aria-label="Previous portrait">${icons.previous}</button><button type="button" data-hero-next aria-label="Next portrait">${icons.next}</button><button type="button" data-hero-toggle aria-label="Pause image rotation" aria-pressed="false">${icons.pause}</button></div></div></figure><a class="hero-scroll" href="#photos" aria-label="Scroll to photographs"><span></span></a></section>`;
}

function renderPhotoGallery() {
  const tiles = photoArchive.map((photo, index) => `<button class="photo-tile reveal" type="button" data-photo-index="${index}" style="--tile-order:${index % 12}" aria-label="Open photograph of Arsene Kahunga"><img src="${e(photo.src)}" alt="${e(photo.alt)}" loading="lazy" decoding="async"/><span class="tile-open" aria-hidden="true">↗</span></button>`).join("");
  return `<section class="photo-section" id="photos" aria-labelledby="photos-title"><div class="section-heading reveal"><p class="section-eyebrow">A life in pictures</p><h2 id="photos-title">Every frame.<br/><em>All of it.</em></h2></div><div class="photo-grid">${tiles}</div></section>`;
}

function renderProfile() {
  return `<section class="profile-section" id="profile" aria-labelledby="profile-title"><div class="profile-photo reveal"><img src="${e(aboutPhoto.src)}" alt="${e(aboutPhoto.alt)}" loading="lazy" decoding="async"/></div><div class="profile-copy reveal"><p class="section-eyebrow">The person behind the work</p><h2 id="profile-title">Making ideas<br/><em>useful.</em></h2><p class="profile-role">${e(person.title)} · ${e(person.location)}</p><p class="profile-summary">I build practical software and digital products for everyday problems.</p><a class="inline-link" href="${e(contact.companyUrl)}" target="_blank" rel="noopener">M.A.R.J.E.N.E Software Development ${arrowIcon}</a></div></section>`;
}

function renderWork() {
  const services = [
    ["web", "Websites"], ["mobile", "Mobile apps"], ["systems", "Business systems"], ["product", "Digital products"],
  ].map(([icon, name]) => `<article class="service-tile reveal"><span class="service-art">${icons[icon]}</span><h3>${name}</h3></article>`).join("");
  const marks = technologies.map((name) => `<div class="tool-mark" title="${e(name)}"><img src="https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/${logoSlugs[name]}.svg" alt="" loading="lazy" decoding="async"/><span>${e(name)}</span></div>`).join("");
  return `<section class="work-section" id="work" aria-labelledby="work-title"><div class="work-top reveal"><p class="section-eyebrow">M.A.R.J.E.N.E Software Development</p><h2 id="work-title">Build something<br/><em>real.</em></h2></div><div class="service-grid">${services}</div><div class="tools-row reveal"><h3>Tools I use</h3><div class="tool-grid">${marks}</div></div></section>`;
}

function renderContact() {
  return `<section class="contact-section" id="contact" aria-labelledby="contact-title"><div class="contact-copy reveal"><p class="section-eyebrow">Your next idea starts here</p><h2 id="contact-title">Let’s make<br/><em>it real.</em></h2><a class="contact-email" href="mailto:${e(contact.email)}">${e(contact.email)} ${arrowIcon}</a></div><div class="contact-side reveal"><img class="contact-logo" src="assets/know-me-logo.png" alt="KNOW ME"/><a href="${e(contact.companyUrl)}" target="_blank" rel="noopener">Visit M.A.R.J.E.N.E ${arrowIcon}</a><a href="${e(contact.tiktokUrl)}" target="_blank" rel="noopener">Follow on TikTok ${arrowIcon}</a><button type="button" class="share-button" id="share-profile">Share this profile ${arrowIcon}</button></div><footer class="site-footer"><a href="#intro">KNOW ME</a><span>Arsene Kahunga · Kampala, Uganda</span><small>© ${new Date().getFullYear()}</small></footer></section>`;
}

function renderContactDock() {
  return `<nav class="contact-dock" aria-label="Quick contact"><a class="dock-action" href="assets/arsene-kahunga.vcf" download aria-label="Save Arsene’s contact to your phone" title="Save contact">${icons.contact}</a><a class="dock-action dock-whatsapp" href="https://wa.me/${e(contact.whatsapp)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp">${icons.whatsapp}</a><a class="dock-action" href="tel:${e(contact.phoneHref)}" aria-label="Call Arsene" title="Call">${icons.phone}</a><a class="dock-action" href="mailto:${e(contact.email)}" aria-label="Email Arsene" title="Email">${icons.email}</a></nav>`;
}

function renderLightbox() {
  return `<dialog class="lightbox" id="lightbox" aria-label="Photo viewer"><button class="lightbox-close" type="button" aria-label="Close photo viewer">${icons.close}</button><button class="lightbox-arrow lightbox-previous" type="button" aria-label="Previous photo">${icons.previous}</button><img id="lightbox-image" src="" alt=""/><button class="lightbox-arrow lightbox-next" type="button" aria-label="Next photo">${icons.next}</button><p id="lightbox-caption" class="visually-hidden"></p></dialog><div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

const app = document.querySelector("#app");
app.innerHTML = `${renderHeader()}<main id="main">${renderHero()}${renderPhotoGallery()}${renderProfile()}${renderWork()}${renderContact()}</main>${renderContactDock()}${renderLightbox()}`;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroWord = document.querySelector("#hero-word");
const rotatingWords = ["building", "learning", "creating", "solving", "growing"];
let wordIndex = 0;
if (!reducedMotion) {
  window.setInterval(() => {
    heroWord.classList.add("is-changing");
    window.setTimeout(() => {
      wordIndex = (wordIndex + 1) % rotatingWords.length;
      heroWord.textContent = rotatingWords[wordIndex];
      heroWord.classList.remove("is-changing");
    }, 380);
  }, 2800);
}
const heroSlides = [...document.querySelectorAll("[data-hero-slide]")];
const heroCaption = document.querySelector("#hero-caption");
const heroToggle = document.querySelector("[data-hero-toggle]");
let heroIndex = 0;
let heroTimer;
let heroPlaying = !reducedMotion;
let heroFocusIn = false;
function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  const current = heroSlides[heroIndex];
  current.classList.add("is-active");
  current.removeAttribute("aria-hidden");
  heroSlides.forEach((slide, slideIndex) => {
    if (slideIndex !== heroIndex) {
      slide.classList.remove("is-active");
      slide.setAttribute("aria-hidden", "true");
    }
  });
  heroCaption.textContent = heroLabels[heroIndex] || "Portrait";
}
function updateHeroRotation() {
  window.clearInterval(heroTimer);
  if (heroPlaying && !heroFocusIn && document.visibilityState === "visible") {
    heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 5600);
  }
  document.querySelector(".hero-visual").classList.toggle("is-paused", !heroPlaying);
  heroToggle.setAttribute("aria-label", heroPlaying ? "Pause image rotation" : "Play image rotation");
  heroToggle.setAttribute("aria-pressed", String(!heroPlaying));
}
document.querySelector("[data-hero-prev]").addEventListener("click", () => { showHeroSlide(heroIndex - 1); updateHeroRotation(); });
document.querySelector("[data-hero-next]").addEventListener("click", () => { showHeroSlide(heroIndex + 1); updateHeroRotation(); });
heroToggle.addEventListener("click", () => { heroPlaying = !heroPlaying; updateHeroRotation(); });
const heroVisual = document.querySelector(".hero-visual");
heroVisual.addEventListener("focusin", (event) => { heroFocusIn = event.target.matches(":focus-visible"); updateHeroRotation(); });
heroVisual.addEventListener("focusout", (event) => {
  heroFocusIn = Boolean(event.relatedTarget && heroVisual.contains(event.relatedTarget) && event.relatedTarget.matches(":focus-visible"));
  updateHeroRotation();
});
heroVisual.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showHeroSlide(heroIndex - 1);
  if (event.key === "ArrowRight") showHeroSlide(heroIndex + 1);
});
document.addEventListener("visibilitychange", updateHeroRotation);
updateHeroRotation();

const photoTiles = [...document.querySelectorAll(".photo-tile")];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
let activePhotoIndex = 0;
function openPhoto(index) {
  activePhotoIndex = (index + photoArchive.length) % photoArchive.length;
  const photo = photoArchive[activePhotoIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.alt;
  if (!lightbox.open) lightbox.showModal();
}
photoTiles.forEach((tile) => tile.addEventListener("click", () => openPhoto(Number(tile.dataset.photoIndex))));
document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-previous").addEventListener("click", () => openPhoto(activePhotoIndex - 1));
document.querySelector(".lightbox-next").addEventListener("click", () => openPhoto(activePhotoIndex + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") openPhoto(activePhotoIndex - 1);
  if (event.key === "ArrowRight") openPhoto(activePhotoIndex + 1);
});
let touchStartX = 0;
lightbox.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
lightbox.addEventListener("touchend", (event) => {
  const difference = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(difference) > 55) openPhoto(activePhotoIndex + (difference < 0 ? 1 : -1));
}, { passive: true });

if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08, rootMargin: "0px 0px 8% 0px" });
  document.querySelectorAll(".reveal").forEach((element) => reveal.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2500);
}
document.querySelector("#share-profile").addEventListener("click", async () => {
  const share = { title: `${person.name} — KNOW ME`, text: "Meet Arsene Kahunga", url: contact.profileUrl };
  if (navigator.share) {
    try { await navigator.share(share); } catch (error) { if (error.name !== "AbortError") showToast("Sharing is unavailable here"); }
  } else {
    try { await navigator.clipboard.writeText(contact.profileUrl); showToast("Profile link copied"); }
    catch { showToast(contact.profileUrl); }
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", (event) => {
  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
  history.replaceState(null, "", link.getAttribute("href"));
}));
