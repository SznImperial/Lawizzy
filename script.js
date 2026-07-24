/* ============================================
   Lawizzy Watches — Interactions & Motion
   ============================================ */

(() => {
  "use strict";

  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Header scroll state ----------
  const header = document.getElementById("header");
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  // ---------- Mobile menu ----------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("active", open);
      document.body.style.overflow = open ? "hidden" : "";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }

  // ---------- Cursor glow ----------
  const glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    let mx = 0;
    let my = 0;
    let gx = 0;
    let gy = 0;

    document.addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
      },
      { passive: true }
    );

    const animateGlow = () => {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      glow.style.left = `${gx}px`;
      glow.style.top = `${gy}px`;
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  }

  // ---------- Scroll reveal ----------
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add("visible"), delay);
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Stagger hero on load
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero .reveal").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), 150 + i * 120);
    });
  });

  // ---------- Stats counter ----------
  const statNums = document.querySelectorAll(".stat-num[data-count]");

  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (statNums.length && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          statsObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((el) => statsObserver.observe(el));
  }

  // ---------- Testimonial slider ----------
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("tPrev");
  const nextBtn = document.getElementById("tNext");
  const dotsWrap = document.getElementById("tDots");

  if (track && prevBtn && nextBtn && dotsWrap) {
    const cards = track.querySelectorAll(".testimonial-card");
    let index = 0;
    let autoTimer;

    cards.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = `t-dot${i === 0 ? " active" : ""}`;
      dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const dots = () => dotsWrap.querySelectorAll(".t-dot");

    const goTo = (i) => {
      index = (i + cards.length) % cards.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots().forEach((d, di) => d.classList.toggle("active", di === index));
      resetAuto();
    };

    const resetAuto = () => {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(index + 1), 6000);
    };

    prevBtn.addEventListener("click", () => goTo(index - 1));
    nextBtn.addEventListener("click", () => goTo(index + 1));
    resetAuto();
  }

  // ---------- Contact form ----------
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.reset();
      if (formNote) {
        formNote.hidden = false;
        setTimeout(() => {
          formNote.hidden = true;
        }, 4000);
      }
    });
  }

  // ---------- Parallax on hero image ----------
  const heroImage = document.querySelector(".hero-image");
  if (heroImage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroImage.style.transform = `scale(${1.08 - y * 0.00008}) translateY(${y * 0.25}px)`;
        }
      },
      { passive: true }
    );
  }

  // ---------- Smooth magnetic-ish buttons ----------
  document.querySelectorAll(".btn-primary").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08 - 2}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
})();
