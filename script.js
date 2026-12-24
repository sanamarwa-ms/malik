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


  // Gentle, lightweight snowfall. Disabled for reduced-motion users.
  const snowLayer = document.querySelector("#snowfall");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (snowLayer && !motionPreference.matches) {
    const mobile = window.matchMedia("(max-width: 600px)").matches;
    const flakeCount = mobile ? 13 : 24;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < flakeCount; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.setProperty("--x", `${Math.random() * 100}%`);
      flake.style.setProperty("--size", `${2 + Math.random() * (mobile ? 2 : 3)}px`);
      flake.style.setProperty("--opacity", `${0.28 + Math.random() * 0.48}`);
      flake.style.setProperty("--duration", `${13 + Math.random() * 17}s`);
      flake.style.setProperty("--delay", `${-Math.random() * 28}s`);
      flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
      fragment.appendChild(flake);
    }
    snowLayer.appendChild(fragment);
    const updateSnowMotion = event => {
      if (event.matches) snowLayer.replaceChildren();
    };
    if (motionPreference.addEventListener) motionPreference.addEventListener("change", updateSnowMotion);
    else if (motionPreference.addListener) motionPreference.addListener(updateSnowMotion);
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
