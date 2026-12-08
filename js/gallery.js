(function () {
  const filterButtons = document.querySelectorAll("[data-gallery-filter]");
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightboxImage");
  const counter = document.getElementById("lightboxCounter");
  const closeButton = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  const prevButton = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
  const nextButton = lightbox ? lightbox.querySelector(".lightbox-next") : null;
  let visibleItems = items.slice();
  let currentIndex = 0;
  let closeTimer = 0;
  let lastTrigger = null;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.galleryFilter;
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      items.forEach((item) => {
        const categories = item.dataset.category || "";
        item.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
      });
      visibleItems = items.filter((item) => !item.classList.contains("hidden"));
    });
  });

  const openLightbox = (item) => {
    lastTrigger = item;
    visibleItems = items.filter((galleryItem) => !galleryItem.classList.contains("hidden"));
    currentIndex = Math.max(0, visibleItems.indexOf(item));
    render();
  };

  const render = () => {
    if (!visibleItems.length) return;
    window.clearTimeout(closeTimer);
    lightbox.classList.remove("closing");
    const wasOpen = lightbox.classList.contains("open");
    const item = visibleItems[currentIndex];
    const source = item.querySelector("img");
    image.src = source.src;
    image.alt = source.alt;
    counter.textContent = (currentIndex + 1) + " / " + visibleItems.length;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    if (!wasOpen && closeButton) closeButton.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.add("closing");
    if (lastTrigger) lastTrigger.focus();
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      lightbox.classList.remove("open", "closing");
    }, 300);
  };

  const move = (direction) => {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length;
    render();
  };

  items.forEach((item) => item.addEventListener("click", () => openLightbox(item)));
  if (closeButton) closeButton.addEventListener("click", closeLightbox);
  if (prevButton) prevButton.addEventListener("click", () => move(-1));
  if (nextButton) nextButton.addEventListener("click", () => move(1));
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
})();
