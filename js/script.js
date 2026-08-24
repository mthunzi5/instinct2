/* =========================================================
   INSTINCT 2 — Site interactivity
   Nav, theme toggle, filters, slider, forms, reveal-on-scroll
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  applyBookingLinks();
  initHeaderScroll();
  initMobileNav();
  initThemeToggle();
  initAccentToggle();
  initRevealOnScroll();
  initSuitFilters();
  initTestimonialSlider();
  initContactForm();
  initNewsletterForm();
  initFooterYear();
  initMap();
});

/* ---------- Booking / CTA links ---------- */
function applyBookingLinks() {
  const url = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.bookingUrl) || "";
  document.querySelectorAll("[data-booking-link]").forEach((el) => {
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.setAttribute("href", "contact.html#enquiry");
      el.removeAttribute("target");
    }
  });

  if (typeof SITE_CONFIG === "undefined") return;
  document.querySelectorAll("[data-store-phone]").forEach((el) => {
    el.textContent = SITE_CONFIG.phone;
    if (el.tagName === "A") el.href = `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`;
  });
  document.querySelectorAll("[data-store-email]").forEach((el) => {
    el.textContent = SITE_CONFIG.email;
    if (el.tagName === "A") el.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll("[data-store-address]").forEach((el) => {
    el.textContent = SITE_CONFIG.addressLine2
      ? `${SITE_CONFIG.addressLine1}, ${SITE_CONFIG.addressLine2}`
      : SITE_CONFIG.addressLine1;
  });
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.whatsapp);
  });
  document.querySelectorAll("[data-social]").forEach((el) => {
    const url = SITE_CONFIG.social && SITE_CONFIG.social[el.dataset.social];
    if (url) el.setAttribute("href", url);
  });
}

/* ---------- Sticky header ---------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const toggle = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
}

/* ---------- Mobile nav ---------- */
function initMobileNav() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    btn.classList.toggle("is-active");
    nav.classList.toggle("is-open");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      btn.classList.remove("is-active");
      nav.classList.remove("is-open");
    })
  );
}

/* ---------- Theme toggle (dark / light) ---------- */
function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.querySelector(".theme-toggle");
  const saved = localStorage.getItem("instinct2-theme");
  if (saved) root.setAttribute("data-theme", saved);

  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("instinct2-theme", next);
  });
}

/* ---------- Accent colour toggle (green default / gold) ----------
   Independent of the light/dark background toggle above. */
function initAccentToggle() {
  const root = document.documentElement;
  const btn = document.querySelector(".accent-toggle");
  const saved = localStorage.getItem("instinct2-accent");
  if (saved === "gold") root.setAttribute("data-accent", "gold");

  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = root.getAttribute("data-accent") === "gold" ? "gold" : "green";
    const next = current === "gold" ? "green" : "gold";
    if (next === "green") {
      root.removeAttribute("data-accent");
    } else {
      root.setAttribute("data-accent", next);
    }
    localStorage.setItem("instinct2-accent", next);
  });
}

/* ---------- Reveal on scroll ---------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Suit collection filters ---------- */
function initSuitFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".suit-item");
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;
      items.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ---------- Testimonial slider ---------- */
function initTestimonialSlider() {
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".testimonial-nav button");
  if (!slides.length) return;
  let index = 0;
  let timer;

  function show(i) {
    slides.forEach((s, n) => s.classList.toggle("is-active", n === i));
    dots.forEach((d, n) => d.classList.toggle("is-active", n === i));
    index = i;
  }
  function next() {
    show((index + 1) % slides.length);
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(next, 6000);
  }

  dots.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      show(i);
      restart();
    })
  );

  show(0);
  restart();
}

/* ---------- Contact / enquiry form (front-end demo) ---------- */
function initContactForm() {
  const form = document.querySelector("#enquiry-form");
  if (!form) return;
  const success = document.querySelector("#enquiry-success");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.reset();
    if (success) success.classList.add("is-visible");
  });
}

/* ---------- Newsletter form (front-end demo) ---------- */
function initNewsletterForm() {
  document.querySelectorAll(".footer-newsletter form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const btn = form.querySelector("button");
      const original = btn.textContent;
      btn.textContent = "Subscribed";
      form.reset();
      setTimeout(() => (btn.textContent = original), 2500);
    });
  });
}

/* ---------- Map embed (contact.html) ---------- */
function initMap() {
  const frame = document.querySelector(".js-map");
  if (!frame || typeof SITE_CONFIG === "undefined") return;
  const query = encodeURIComponent(SITE_CONFIG.mapQuery || SITE_CONFIG.addressLine1);
  frame.src = `https://maps.google.com/maps?q=${query}&output=embed`;
}

/* ---------- Footer year ---------- */
function initFooterYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Suit image fallback ----------
   If a suit photo hasn't been uploaded yet, show a styled
   placeholder tile instead of a broken image icon. */
document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && img.closest(".suit-item")) {
      img.closest(".suit-item").classList.add("img-missing");
    }
  },
  true
);
