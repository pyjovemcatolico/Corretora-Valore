/* =============================================
   VALORE IMÓVEIS — script.js
   Features: Nav scroll, Reveal, FAQ,
             Count-up, Mobile menu, Form
   ============================================= */

(function () {
  "use strict";

  /* ===== NAV SCROLL EFFECT ===== */
  const nav = document.getElementById("mainNav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.classList.toggle("scrolled", window.scrollY > 50);
    }, { passive: true });
    // Init on load
    nav.classList.toggle("scrolled", window.scrollY > 50);
  }

  /* ===== MOBILE MENU ===== */
  const hamburger = document.getElementById("hamburger");
  const navMobile = document.getElementById("navMobile");
  let menuOpen = false;

  if (hamburger && navMobile) {
    hamburger.addEventListener("click", () => {
      menuOpen = !menuOpen;
      navMobile.classList.toggle("open", menuOpen);
      // Animate hamburger lines
      const spans = hamburger.querySelectorAll("span");
      if (menuOpen) {
        spans[0].style.transform = "translateY(6.5px) rotate(45deg)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "translateY(-6.5px) rotate(-45deg)";
      } else {
        spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
      }
    });
    // Close on link click
    navMobile.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        menuOpen = false;
        navMobile.classList.remove("open");
        const spans = hamburger.querySelectorAll("span");
        spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
      });
    });
  }

  /* ===== SMOOTH SCROLL ===== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* ===== SCROLL REVEAL ===== */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length || typeof IntersectionObserver === "undefined") {
      els.forEach(el => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Staggered delay for cards in the same parent
          const parent = entry.target.parentElement;
          const siblings = parent
            ? Array.from(parent.querySelectorAll(".reveal:not(.visible)"))
            : [];
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 90, 500);
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    els.forEach(el => obs.observe(el));
  }
  initReveal();

  // Force hero reveals immediately
  setTimeout(() => {
    document.querySelectorAll(".hero .reveal").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 130 + 80);
    });
  }, 60);

  /* ===== COUNT-UP ANIMATION ===== */
  function countUp(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start).toLocaleString("pt-BR");
      if (start >= target) {
        el.textContent = target.toLocaleString("pt-BR");
        clearInterval(timer);
      }
    }, 16);
  }

  function initCountUp() {
    const els = document.querySelectorAll(".count-up");
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.target, 10);
          countUp(entry.target, target, target > 100 ? 2200 : 1400);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    els.forEach(el => obs.observe(el));
  }
  initCountUp();

  /* ===== FAQ ACCORDION ===== */
  function initFAQ() {
    document.querySelectorAll(".faq-item").forEach(item => {
      const btn = item.querySelector(".faq-q");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        // Close all
        document.querySelectorAll(".faq-item.open").forEach(i => {
          i.classList.remove("open");
          i.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }
  initFAQ();

  /* ===== CONTACT FORM ===== */
  function initForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    // Phone mask
    const phoneInput = document.getElementById("phone");
    if (phoneInput) {
      phoneInput.addEventListener("input", e => {
        let v = e.target.value.replace(/\D/g, "").slice(0, 11);
        if (v.length > 6) {
          v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
        } else if (v.length > 2) {
          v = `(${v.slice(0,2)}) ${v.slice(2)}`;
        }
        e.target.value = v;
      });
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();

      if (!name || !phone) {
        // Shake invalid fields
        [document.getElementById("name"), document.getElementById("phone")].forEach(f => {
          if (!f.value.trim()) {
            f.style.borderColor = "#e05050";
            f.style.animation = "shake 0.4s ease";
            setTimeout(() => {
              f.style.animation = "";
              f.style.borderColor = "";
            }, 500);
          }
        });
        return;
      }

      const btn = form.querySelector(".btn-form");
      const btnText = document.getElementById("btnText");
      btnText.textContent = "Enviando...";
      btn.disabled = true;
      btn.style.opacity = "0.7";

      // Simulate form submission (replace with real API)
      setTimeout(() => {
        const interest = document.getElementById("interest").value;
        const msg = document.getElementById("message").value;
        const wa = `https://wa.me/5511999999999?text=Olá!%20Me%20chamo%20${encodeURIComponent(name)}%20e%20tenho%20interesse%20em%3A%20${encodeURIComponent(interest || "Informações")}${msg ? "%0A" + encodeURIComponent(msg) : ""}`;

        // Show success
        const wrap = document.querySelector(".contact-form-wrap");
        wrap.innerHTML = `
          <div class="contact-form" style="min-height:400px;display:flex;align-items:center;justify-content:center">
            <div class="form-success">
              <span class="success-icon">✅</span>
              <h3>Mensagem recebida!</h3>
              <p>Nossa equipe entrará em contato em até 2 horas.</p>
              <a href="${wa}" target="_blank" style="margin-top:16px;display:inline-flex;align-items:center;gap:8px;background:#25d366;color:white;font-weight:600;padding:12px 24px;border-radius:6px;font-family:var(--font-body);">
                💬 Continuar pelo WhatsApp
              </a>
            </div>
          </div>`;
      }, 1400);
    });
  }
  initForm();

  /* ===== ADD SHAKE KEYFRAME ===== */
  const styleShake = document.createElement("style");
  styleShake.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-6px)}
      40%{transform:translateX(6px)}
      60%{transform:translateX(-4px)}
      80%{transform:translateX(4px)}
    }`;
  document.head.appendChild(styleShake);

  /* ===== PROPERTY CARD HOVER PARALLAX ===== */
  document.querySelectorAll(".prop-card, .service-card, .team-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      card.style.transform = `translateY(-5px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* ===== ACTIVE NAV LINK based on scroll ===== */
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    if (!sections.length || !navLinks.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => {
            a.style.color = "";
            if (a.getAttribute("href") === `#${entry.target.id}`) {
              a.style.color = "var(--copper-light)";
            }
          });
        }
      });
    }, { threshold: 0.45 });
    sections.forEach(s => obs.observe(s));
  }
  initActiveNav();

  console.log("%cValore Imóveis 🏡", "color:#b8966a;font-size:18px;font-weight:bold;");
  console.log("%cLanding carregada com sucesso ✓", "color:#3d5a77;");
})();
