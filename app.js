/**
 * ═══════════════════════════════════════════════════
 *  MITTI CAFÉ v3  ·  app.js
 *  Premium Vanilla JavaScript
 *
 *  Modules:
 *  1. Page Loader
 *  2. Custom Cursor
 *  3. Navbar (scroll + mobile)
 *  4. Scroll Reveal
 *  5. Active Nav Link
 *  6. Menu Tabs
 *  7. Counter Animation
 *  8. Hero Parallax
 *  9. Card Tilt (desktop)
 * 10. Contact Form
 * 11. Back to Top
 * 12. Smooth Scroll
 * ═══════════════════════════════════════════════════
 */

"use strict";

/* ═══════════════════════════════════════════════════
   UTILS
═══════════════════════════════════════════════════ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function on(el, ev, fn, opts) {
  if (el) el.addEventListener(ev, fn, opts);
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/* ═══════════════════════════════════════════════════
   1. PAGE LOADER
═══════════════════════════════════════════════════ */
(function PageLoader() {
  const loader = $("#pageLoader");
  const fill = $("#loaderFill");
  if (!loader || !fill) return;

  let progress = 0;
  const target = 100;

  // Animate fill bar
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= target) {
      progress = 100;
      clearInterval(interval);
    }
    fill.style.width = progress + "%";
  }, 80);

  // Dismiss after fonts + images loaded (or 2.2s max)
  function dismiss() {
    clearInterval(interval);
    fill.style.width = "100%";
    setTimeout(() => {
      loader.classList.add("loaded");
      document.body.style.overflow = "";
    }, 300);
  }

  document.body.style.overflow = "hidden";
  const timer = setTimeout(dismiss, 2200);

  on(window, "load", () => {
    clearTimeout(timer);
    setTimeout(dismiss, 400);
  });
})();

/* ═══════════════════════════════════════════════════
   2. CUSTOM CURSOR
═══════════════════════════════════════════════════ */
(function CustomCursor() {
  const dot = $("#cursorDot");
  const ring = $("#cursorRing");
  const trail = $("#cursorTrail");
  if (!dot || !ring || !trail) return;

  // Skip on touch devices
  if (window.matchMedia("(hover: none)").matches) {
    dot.style.display = ring.style.display = trail.style.display = "none";
    return;
  }

  let mx = 0,
    my = 0;
  let rx = 0,
    ry = 0;
  let tx = 0,
    ty = 0;

  on(document, "mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px";
  });

  function animateCursor() {
    // Ring follows with lag
    rx = lerp(rx, mx, 0.14);
    ry = lerp(ry, my, 0.14);
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";

    // Trail follows with more lag
    tx = lerp(tx, mx, 0.08);
    ty = lerp(ty, my, 0.08);
    trail.style.left = tx + "px";
    trail.style.top = ty + "px";

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Interactive hover expand
  const HOVER_SELECTORS =
    "a, button, .mcard, .tcard, .fcard, .pillar, .gitem, input, textarea, select, .mtab, .filter-btn";
  on(document, "mouseover", (e) => {
    if (e.target.closest(HOVER_SELECTORS))
      document.body.classList.add("cursor-expand");
  });
  on(document, "mouseout", (e) => {
    if (e.target.closest(HOVER_SELECTORS))
      document.body.classList.remove("cursor-expand");
  });

  // Hide on leave
  on(document, "mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
    trail.style.opacity = "0";
  });
  on(document, "mouseenter", () => {
    dot.style.opacity = "1";
    ring.style.opacity = "0.55";
    trail.style.opacity = "1";
  });
})();

/* ═══════════════════════════════════════════════════
   3. NAVBAR
═══════════════════════════════════════════════════ */
(function Navbar() {
  const navbar = $("#navbar");
  if (!navbar) return;

  // Scroll state
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 50);
    lastY = y;
  }
  on(window, "scroll", onScroll, { passive: true });
  onScroll();

  // Mobile hamburger
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");

  on(hamburger, "click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close on link click
  $$(".nav-link, .nav-reserve").forEach((link) => {
    on(link, "click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // Close on outside click
  on(document, "click", (e) => {
    if (navLinks && navLinks.classList.contains("open")) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove("open");
        hamburger.classList.remove("open");
        document.body.style.overflow = "";
      }
    }
  });
})();

/* ═══════════════════════════════════════════════════
   4. SCROLL REVEAL
═══════════════════════════════════════════════════ */
(function ScrollReveal() {
  const items = $$("[data-reveal]");
  if (!items.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || "0", 10);
        setTimeout(() => el.classList.add("revealed"), delay);
        io.unobserve(el);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  items.forEach((el) => io.observe(el));
})();

/* ═══════════════════════════════════════════════════
   5. ACTIVE NAV LINK ON SCROLL
═══════════════════════════════════════════════════ */
(function ActiveNav() {
  const sections = $$("section[id]");
  const links = $$(".nav-link");
  if (!sections.length || !links.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id,
            );
          });
        }
      });
    },
    { threshold: 0.45 },
  );

  sections.forEach((sec) => io.observe(sec));
})();

/* ═══════════════════════════════════════════════════
   6. MENU TABS
═══════════════════════════════════════════════════ */
(function MenuTabs() {
  const tabs = $$(".mtab");
  const grids = $$(".menu-grid");
  if (!tabs.length) return;

  function switchTab(targetId) {
    // Update tab buttons
    tabs.forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === targetId);
      t.setAttribute("aria-selected", t.dataset.tab === targetId);
    });

    // Show correct grid
    grids.forEach((grid) => {
      const isActive = grid.id === `tab-${targetId}`;
      grid.classList.toggle("active", isActive);

      if (isActive) {
        // Staggered card entrance
        const cards = grid.querySelectorAll(".mcard");
        cards.forEach((card, i) => {
          card.style.opacity = "0";
          card.style.transform = "translateY(28px)";
          card.style.transition = "none";
          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.transition =
                "opacity 0.55s cubic-bezier(0.16,1,0.3,1), transform 0.55s cubic-bezier(0.16,1,0.3,1)";
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, i * 75);
          });
        });
      }
    });
  }

  tabs.forEach((tab) => {
    on(tab, "click", () => switchTab(tab.dataset.tab));
  });

  // Keyboard support
  tabs.forEach((tab, i) => {
    on(tab, "keydown", (e) => {
      if (e.key === "ArrowRight") {
        tabs[(i + 1) % tabs.length].click();
        tabs[(i + 1) % tabs.length].focus();
      }
      if (e.key === "ArrowLeft") {
        tabs[(i - 1 + tabs.length) % tabs.length].click();
        tabs[(i - 1 + tabs.length) % tabs.length].focus();
      }
    });
  });
})();

/* ═══════════════════════════════════════════════════
   7. COUNTER ANIMATION
═══════════════════════════════════════════════════ */
(function Counters() {
  const counters = $$("[data-count]");
  if (!counters.length) return;

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = clamp(elapsed / duration, 0, 1);
      const eased = easeOutExpo(progress);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );

  counters.forEach((el) => io.observe(el));
})();

/* ═══════════════════════════════════════════════════
   8. HERO PARALLAX
═══════════════════════════════════════════════════ */
(function HeroParallax() {
  const hero = $(".hero");
  const blobs = $$(".hero-blob");
  const content = $(".hero-content");
  if (!hero || !blobs.length) return;

  let ticking = false;

  on(
    window,
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          const heroH = hero.offsetHeight;

          blobs.forEach((blob, i) => {
            const speed = (i + 1) * 0.12;
            blob.style.transform = `translateY(${y * speed}px)`;
          });

          if (content) {
            const fade = clamp(1 - y / (heroH * 0.5), 0, 1);
            content.style.opacity = fade;
            content.style.transform = `translateY(${y * 0.18}px)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true },
  );
})();

/* ═══════════════════════════════════════════════════
   9. CARD TILT (desktop only)
═══════════════════════════════════════════════════ */
(function CardTilt() {
  if (window.matchMedia("(hover: none)").matches) return;
  if (window.innerWidth < 1024) return;

  const cards = $$(".mcard, .tcard, .fcard, .gitem");

  cards.forEach((card) => {
    on(card, "mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const rx = -dy * 5;
      const ry = dx * 5;

      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
      card.style.transition = "transform 0.08s ease";
    });

    on(card, "mouseleave", () => {
      card.style.transform = "";
      card.style.transition = "all 0.45s cubic-bezier(0.16,1,0.3,1)";
    });
  });
})();

/* ═══════════════════════════════════════════════════
   10. CONTACT FORM
═══════════════════════════════════════════════════ */
(function ContactForm() {
  const form = $("#contactForm");
  const success = $("#formSuccess");
  if (!form) return;

  // Floating label effect
  $$(".fgroup input, .fgroup textarea").forEach((field) => {
    on(field, "focus", () => field.parentElement.classList.add("focused"));
    on(field, "blur", () => {
      if (!field.value) field.parentElement.classList.remove("focused");
    });
    if (field.value) field.parentElement.classList.add("focused");
  });

  // Validation helper
  function setValidity(field, valid) {
    field.style.borderColor = valid ? "" : "#c84040";
    if (valid) field.style.boxShadow = "";
    else field.style.boxShadow = "0 0 0 3px rgba(200,64,64,0.12)";
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  on(form, "submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#cf-name");
    const email = form.querySelector("#cf-email");
    const message = form.querySelector("#cf-message");
    let valid = true;

    // Reset
    [name, email, message].forEach((f) => setValidity(f, true));

    if (!name.value.trim()) {
      setValidity(name, false);
      valid = false;
    }
    if (!validateEmail(email.value)) {
      setValidity(email, false);
      valid = false;
    }
    if (!message.value.trim()) {
      setValidity(message, false);
      valid = false;
    }

    if (!valid) {
      // Shake the form
      form.style.animation = "none";
      void form.offsetWidth;
      form.style.animation = "formShake 0.4s ease";
      return;
    }

    // Simulate submission
    const submitBtn = form.querySelector(".form-submit-btn");
    const origText = submitBtn.innerHTML;
    submitBtn.innerHTML = "<span>Sending…</span>";
    submitBtn.style.opacity = "0.7";
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.innerHTML = origText;
      submitBtn.style.opacity = "1";
      submitBtn.disabled = false;
      success.hidden = false;

      setTimeout(() => {
        success.hidden = true;
      }, 5500);
    }, 1600);
  });

  // Inject shake keyframe
  if (!document.getElementById("dynStyles")) {
    const s = document.createElement("style");
    s.id = "dynStyles";
    s.textContent = `
      @keyframes formShake {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-8px)}
        40%{transform:translateX(8px)}
        60%{transform:translateX(-5px)}
        80%{transform:translateX(5px)}
      }
    `;
    document.head.appendChild(s);
  }
})();

/* ═══════════════════════════════════════════════════
   11. BACK TO TOP
═══════════════════════════════════════════════════ */
(function BackToTop() {
  const btn = $("#backTop");
  if (!btn) return;

  on(
    window,
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > 600);
    },
    { passive: true },
  );

  on(btn, "click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* ═══════════════════════════════════════════════════
   12. SMOOTH SCROLL
═══════════════════════════════════════════════════ */
(function SmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    on(anchor, "click", (e) => {
      const href = anchor.getAttribute("href");
      const target = href === "#" ? document.body : $(href);
      if (!target) return;
      e.preventDefault();

      const navH = ($("#navbar") || { offsetHeight: 70 }).offsetHeight;
      const top =
        href === "#"
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   13. HERO REVEAL (immediate, on load)
═══════════════════════════════════════════════════ */
on(window, "load", () => {
  $$(".hero [data-reveal]").forEach((el, i) => {
    const base = parseInt(el.dataset.delay || "0", 10);
    const delay = Math.max(base, 200 + i * 120);
    setTimeout(() => el.classList.add("revealed"), delay);
  });
});

/* ═══════════════════════════════════════════════════
   14. IMAGE LAZY LOAD ENHANCEMENT
═══════════════════════════════════════════════════ */
(function LazyImages() {
  if (!("IntersectionObserver" in window)) return;

  const imgs = $$('img[loading="lazy"]');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.style.transition = "opacity 0.6s ease";
          img.style.opacity = "0";
          img.addEventListener(
            "load",
            () => {
              img.style.opacity = "1";
            },
            { once: true },
          );
          if (img.complete) img.style.opacity = "1";
          io.unobserve(img);
        }
      });
    },
    { rootMargin: "0px 0px 100px 0px" },
  );

  imgs.forEach((img) => io.observe(img));
})();

/* ═══════════════════════════════════════════════════
   15. GALLERY HOVER TEXT POSITIONING
═══════════════════════════════════════════════════ */
(function GalleryEnhance() {
  $$(".gitem").forEach((item) => {
    const overlay = item.querySelector(".gitem-overlay");
    if (!overlay) return;

    on(item, "mouseenter", () => {
      overlay.style.opacity = "1";
    });
    on(item, "mouseleave", () => {
      overlay.style.opacity = "0";
    });
  });
})();

/* ═══════════════════════════════════════════════════
   16. DYNAMIC YEAR IN FOOTER
═══════════════════════════════════════════════════ */
(function FooterYear() {
  const spans = $$(".footer-bottom p");
  spans.forEach((span) => {
    span.innerHTML = span.innerHTML.replace("2025", new Date().getFullYear());
  });
})();
