// ---- Booking config ----
// Reselling this template to a lash artist? This is the only line to change per client:
// their Cal.com username + event type slug (create a free account at cal.com).
const CAL_LINK = "isiah2007/lash-appointment";
const CAL_BRAND_COLOR = "#d4af7a";
const CAL_NAMESPACE = "lash-appointment";

// Cal.com embed loader (official snippet)
(function (C, A, L) {
  let p = function (a, ar) { a.q.push(ar); };
  let d = C.document;
  C.Cal = C.Cal || function () {
    let cal = C.Cal;
    let ar = arguments;
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      d.head.appendChild(d.createElement("script")).src = A;
      cal.loaded = true;
    }
    if (ar[0] === L) {
      const api = function () { p(api, arguments); };
      const namespace = ar[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        cal.ns[namespace] = cal.ns[namespace] || api;
        p(cal.ns[namespace], ar);
        p(cal, ["initNamespace", namespace]);
      } else {
        p(cal, ar);
      }
      return;
    }
    p(cal, ar);
  };
})(window, "https://app.cal.com/embed/embed.js", "init");

Cal("init", CAL_NAMESPACE, { origin: "https://cal.com" });

// Inline calendar embedded in the "Book Now" section
Cal.ns[CAL_NAMESPACE]("inline", {
  elementOrSelector: "#cal-booking-embed",
  config: { layout: "month_view" },
  calLink: CAL_LINK,
});

Cal.ns[CAL_NAMESPACE]("ui", {
  theme: "dark",
  styles: { branding: { brandColor: CAL_BRAND_COLOR } },
  hideEventTypeDetails: false,
  layout: "month_view",
  cssVarsPerTheme: {
    dark: {
      "cal-brand": CAL_BRAND_COLOR,
      "cal-brand-emphasis": "#e0879f",
      "cal-brand-text": "#0c0a0b",
      "cal-border": "#1e1819",
      "cal-bg": "#161213",
      "cal-bg-emphasis": "#1e1819",
      "cal-radius": "2px",
    },
  },
});

// Hero background spotlight (follows mouse on desktop)
const hero = document.querySelector(".hero");
if (hero) {
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty("--mx", `${x}%`);
    hero.style.setProperty("--my", `${y}%`);
  });
}

// Subtle parallax on the hero watermark — drifts slower than scroll for depth
const heroWatermark = document.querySelector(".hero-watermark");
if (heroWatermark) {
  window.addEventListener("scroll", () => {
    const offset = Math.min(window.scrollY * 0.08, 60);
    heroWatermark.style.transform = `translate(-50%, calc(-50% + ${offset}px))`;
  }, { passive: true });
}

// Magnetic buttons — nudges toward the cursor on hover, desktop only
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.3}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  });
}

// Count-up animation for hero stats
const countEls = document.querySelectorAll(".count-num");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
countEls.forEach((el) => countObserver.observe(el));

// Mobile nav toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Sticky header shadow on scroll (subtle)
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = "0 8px 24px rgba(0,0,0,0.35)";
  } else {
    header.style.boxShadow = "none";
  }
});

// Scroll reveal animation — staggered within each group (grid/list) for a less mechanical feel
const staggerGroups = document.querySelectorAll(
  ".services-list, .process-grid, .pricing-grid, .gallery-grid, .policies-grid, .testimonials-grid, .trust-strip-grid, .faq-list"
);
staggerGroups.forEach((group) => {
  Array.from(group.children)
    .filter((child) => child.classList.contains("reveal"))
    .forEach((child, i) => {
      child.style.transitionDelay = `${Math.min(i * 70, 350)}ms`;
    });
});

const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
