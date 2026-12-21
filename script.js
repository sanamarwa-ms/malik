const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
if (menu && links) {
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    menu.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    links.classList.toggle("open", !open);
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
    links.classList.remove("open");
  }));
}
document.querySelector("#year").textContent = new Date().getFullYear();
