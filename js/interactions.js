(function () {
  const palette = document.querySelector(".palette-row");
  if (palette) {
    const preview = palette.querySelector(".palette-preview");
    const previewLabel = palette.querySelector(".palette-current");
    const liveLabel = palette.querySelector(".palette-current-label");
    const swatches = Array.from(palette.querySelectorAll(".palette-swatch"));

    const selectSwatch = (swatch) => {
      if (!swatch || !preview || !previewLabel || !liveLabel) return;
      const color = swatch.dataset.color;
      const name = swatch.dataset.name;
      if (!color || !name) return;
      preview.style.setProperty("--palette-preview-color", color);
      previewLabel.textContent = name;
      liveLabel.textContent = name;
      swatches.forEach((item) => {
        const selected = item === swatch;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
    };

    swatches.forEach((swatch) => {
      swatch.addEventListener("click", () => selectSwatch(swatch));
      swatch.addEventListener("focus", () => selectSwatch(swatch));
      swatch.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") selectSwatch(swatch);
      });
    });

    selectSwatch(swatches.find((swatch) => swatch.getAttribute("aria-pressed") === "true") || swatches[0]);
  }

  const canMagnetize = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (canMagnetize.matches && !reducedMotion.matches) {
    document.querySelectorAll("[data-magnetic]").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const bounds = button.getBoundingClientRect();
        const x = (event.clientX - bounds.left - bounds.width / 2) * 0.1;
        const y = (event.clientY - bounds.top - bounds.height / 2) * 0.1;
        button.style.setProperty("--magnetic-x", Math.max(-5, Math.min(5, x)) + "px");
        button.style.setProperty("--magnetic-y", Math.max(-5, Math.min(5, y)) + "px");
      });
      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--magnetic-x", "0px");
        button.style.setProperty("--magnetic-y", "0px");
      });
    });
  }
})();