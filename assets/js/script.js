const toggle = document.getElementById("navToggle");
const nav = document.getElementById("navLinks");


toggle.addEventListener("click" , ()=>{
    nav.classList.toggle("active");
    toggle.classList.toggle("open");
});

// Mobile accordion behavior (single-open like Starbucks-style)
    const items = document.querySelectorAll(".acc-item");

    items.forEach((item) => {
      const btn = item.querySelector(".acc-btn");
      const panel = item.querySelector(".acc-panel");

      btn.addEventListener("click", () => {
        const isOpen = item.getAttribute("aria-expanded") === "true";

        // close all
        items.forEach((it) => {
          it.setAttribute("aria-expanded", "false");
          const p = it.querySelector(".acc-panel");
          p.style.maxHeight = 0;
        });

        // open clicked if it was closed
        if (!isOpen) {
          item.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });

    // If someone rotates/resizes while open, keep height correct
    window.addEventListener("resize", () => {
      items.forEach((item) => {
        const panel = item.querySelector(".acc-panel");
        if (item.getAttribute("aria-expanded") === "true") {
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });