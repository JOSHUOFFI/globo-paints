(function () {
  const palette = document.querySelector(".palette-row");
  if (!palette) return;

  const swatches = Array.from(palette.querySelectorAll(".palette"));
  const preview = document.querySelector(".palette-preview");
  const selectedName = document.querySelector("#selectedPaletteName");
  if (!preview || !selectedName || !swatches.length) return;

  let selected = swatches.find((swatch) => swatch.getAttribute("aria-pressed") === "true") || swatches[0];

  const showColour = (swatch) => {
    preview.style.setProperty("--preview-colour", swatch.dataset.color);
    selectedName.textContent = swatch.dataset.name;
  };

  const selectColour = (swatch) => {
    selected = swatch;
    swatches.forEach((item) => item.setAttribute("aria-pressed", String(item === selected)));
    showColour(selected);
  };

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => selectColour(swatch));
    swatch.addEventListener("pointerenter", () => showColour(swatch));
    swatch.addEventListener("pointerleave", () => showColour(selected));
    swatch.addEventListener("focus", () => showColour(swatch));
    swatch.addEventListener("blur", () => showColour(selected));
  });

  selectColour(selected);
})();
