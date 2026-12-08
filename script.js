/* ==========================================
   ARCHBUILD — FAIZ & ASSOCIATES
   Interactive Experience
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // 1. HEADER SCROLL EFFECT
  const header = document.querySelector(".header");

  if (header) {
    const updateHeader = () => {
      if (window.scrollY > 70) {
        header.style.background = "rgba(11, 20, 32, 0.94)";
        header.style.backdropFilter = "blur(14px)";
        header.style.webkitBackdropFilter = "blur(14px)";
        header.style.borderBottomColor = "rgba(197, 163, 106, 0.25)";
      } else {
        header.style.background = "";
        header.style.backdropFilter = "";
        header.style.webkitBackdropFilter = "";
        header.style.borderBottomColor = "";
      }
    };

    window.addEventListener("scroll", updateHeader, {
      passive: true
    });

    updateHeader();
  }

  // 2. SCROLL PROGRESS INDICATOR
  const progressBar = document.createElement("div");

  progressBar.setAttribute("aria-hidden", "true");

  Object.assign(progressBar.style, {
    position: "fixed",
    top: "0",
    left: "0",
    height: "2px",
    width: "0%",
    background: "#c5a36a",
    zIndex: "9999",
    pointerEvents: "none",
    transition: "width 80ms linear"
  });

  document.body.appendChild(progressBar);

  const updateProgress = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    progressBar.style.width = `${Math.min(progress, 100)}%`;
  };

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  // 3. ACTIVE NAVIGATION LINK
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  // 4. IMAGE LOADING FEEDBACK
  document.querySelectorAll("img").forEach(img => {
    if (img.complete) {
      img.classList.add("image-loaded");
    } else {
      img.addEventListener("load", () => {
        img.classList.add("image-loaded");
      }, { once: true });
    }

    img.addEventListener("error", () => {
      img.classList.add("image-error");
      console.warn("ARCHBUILD: An image could not be loaded:", img.src);
    }, { once: true });
  });

  // 5. STAGGERED REVEAL FOR CARDS
  const cards = document.querySelectorAll(
    ".service-card, .project-card"
  );

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach((card, index) => {
      card.style.transitionDelay = `${(index % 3) * 100}ms`;
    });
  }

  // 6. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
  const nav = document.getElementById("mainNav");
  const menuButton = document.getElementById("menuToggle");

  document.addEventListener("click", event => {
    if (
      nav &&
      menuButton &&
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    }
  });

  // 7. ESCAPE KEY CLOSES MOBILE MENU
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav && menuButton) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
      menuButton.focus();
    }
  });

  // 8. FOOTER YEAR FALLBACK
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
