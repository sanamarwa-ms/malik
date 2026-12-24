
(() => {
  "use strict";

  const menu = document.querySelector(".menu");
  const links = document.querySelector(".links");

  const closeMenu = (returnFocus = false) => {
    if (!menu || !links) return;
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
    links.classList.remove("open");
    document.body.classList.remove("menu-open");
    if (returnFocus) menu.focus();
  };

  if (menu && links) {
    menu.addEventListener("click", () => {
      const isOpen = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!isOpen));
      menu.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      links.classList.toggle("open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
      if (!isOpen) {
        const firstLink = links.querySelector("a");
        if (firstLink) firstLink.focus({ preventScroll: true });
      }
    });

    links.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });

    document.addEventListener("click", event => {
      if (menu.getAttribute("aria-expanded") === "true" &&
        !links.contains(event.target) && !menu.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 601px)").matches) closeMenu();
    }, { passive: true });
  }

  // Expandable project cards work with touch, mouse, and keyboard.
  document.querySelectorAll(".project-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      button.querySelector("span").textContent = expanded ? "＋" : "−";
      button.firstChild.textContent = expanded ? "Explore approach " : "Hide approach ";
    });
  });

  // Copy email / phone with a graceful fallback for older mobile browsers.
  const status = document.querySelector(".copy-status");
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          copied = true;
        } else {
          const field = document.createElement("textarea");
          field.value = value;
          field.setAttribute("readonly", "");
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.appendChild(field);
          field.select();
          copied = document.execCommand("copy");
          field.remove();
        }
      } catch (_) {
        copied = false;
      }
      if (status) status.textContent = copied ? `Copied: ${value}` : `Copy unavailable. Use ${value}`;
      button.classList.toggle("copied", copied);
      button.setAttribute("aria-label", copied ? "Copied to clipboard" : `Copy ${value}`);
    });
  });

  // Scroll reveals: content remains visible if IntersectionObserver is unavailable.
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("has-reveal");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }


  /* =================================
     FALLING CANADIAN MAPLE LEAVES
  ================================= */

  document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".maple-leaves");

    if (!container) return;

    // Respect accessibility preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const isMobile = window.innerWidth <= 640;
    const leafCount = isMobile ? 7 : 12;

    // Muted autumn colours suited to a minimalist portfolio
    const colours = [
      "#a4351f", // muted red
      "#BD7657", // terracotta
      "#8C654C", // warm brown
      // "#78866B", // sage green
      "#B18B62"  // golden brown
    ];

    // Recognisable Canadian maple leaf silhouette


    const mapleSVG = `
  <svg viewBox="0 0 100 140"
       xmlns="http://www.w3.org/2000/svg"
       aria-hidden="true">

    <path
      fill="currentColor"
      d="
        M50 2
        L59 42

        L78 23
        L73 51

        L96 43
        L79 67

        L92 79
        L65 81

        L70 105
        L50 94

        L30 105
        L35 81

        L8 79
        L21 67

        L4 43
        L27 51

        L22 23
        L41 42

        Z
      "
    />

    <path
      d="M50 91 L50 137"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      opacity=".75"
    />
  </svg>
`;


    for (let i = 0; i < leafCount; i++) {
      const leaf = document.createElement("div");

      leaf.className = "maple-leaf";
      leaf.innerHTML = mapleSVG;
      leaf.setAttribute("aria-hidden", "true");

      const size = 18 + Math.random() * 20;
      const duration = 14 + Math.random() * 16;
      const delay = Math.random() * -duration;
      const opacity = 0.35 + Math.random() * 0.3;
      const colour =
        colours[Math.floor(Math.random() * colours.length)];

      leaf.style.setProperty("--left", `${Math.random() * 100}%`);
      leaf.style.setProperty("--size", `${size}px`);
      leaf.style.setProperty("--duration", `${duration}s`);
      leaf.style.setProperty("--delay", `${delay}s`);
      leaf.style.setProperty("--opacity", opacity);
      leaf.style.setProperty("--color", colour);

      container.appendChild(leaf);
    }
  });
})();