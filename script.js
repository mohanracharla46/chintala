/* ==========================================================================
   C. Ramachandra Reddy — Official Portfolio Interactions
   Subtle scroll reveals, header state, mobile menu, active nav, and lightbox.
   ========================================================================== */

(function () {
  "use strict";

  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const revealItems = document.querySelectorAll(".reveal");
  const yearEl = document.getElementById("currentYear");

  // Update footer copyright year dynamically
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Subtle sticky header transition on scroll
  function handleScrollHeader() {
    if (!header) return;
    if (window.scrollY > 36) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  handleScrollHeader();
  window.addEventListener("scroll", handleScrollHeader, { passive: true });

  // Mobile navigation dropdown
  if (menuToggle && siteNav) {
    function setMenuOpen(isOpen) {
      siteNav.classList.toggle("is-open", isOpen);
      if (header) header.classList.toggle("has-menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    }

    menuToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = !siteNav.classList.contains("is-open");
      setMenuOpen(isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (siteNav.classList.contains("is-open")) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (
        siteNav.classList.contains("is-open") &&
        !siteNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Gentle fade-in on scroll using IntersectionObserver
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.12
      }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });

    // Active navigation highlight
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            const matches = link.getAttribute("href") === "#" + id;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Gallery lightbox modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const galleryTriggers = document.querySelectorAll(".gallery-trigger");
  let lastFocusedTrigger = null;

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lastFocusedTrigger = trigger;
    const src = trigger.getAttribute("data-src") || "";
    const caption = trigger.getAttribute("data-caption") || "";
    lightboxImage.src = src;
    lightboxImage.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImage) {
      lightboxImage.src = "";
      lightboxImage.alt = "";
    }
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  galleryTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openLightbox(trigger);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
