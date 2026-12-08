(function () {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".catalogue-card");
  const modal = document.getElementById("productModal");
  const modalClose = modal ? modal.querySelector(".modal-close") : null;
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalImage = document.getElementById("modalImage");
  const modalWhatsApp = document.getElementById("modalWhatsApp");
  let lastTrigger = null;
  let closeTimer = 0;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      cards.forEach((card) => {
        const categories = card.dataset.category || "";
        card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
      });
    });
  });

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add("closing");
    document.body.classList.remove("menu-open");
    if (lastTrigger) lastTrigger.focus();
    modal.setAttribute("aria-hidden", "true");
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      modal.classList.remove("open", "closing");
    }, 240);
  };

  document.querySelectorAll(".product-open").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".catalogue-card");
      window.clearTimeout(closeTimer);
      modal.classList.remove("closing");
      lastTrigger = button;
      const name = card.dataset.name;
      modalTitle.textContent = name;
      modalDescription.textContent = card.dataset.description;
      modalImage.src = card.dataset.image;
      modalImage.alt = name + " product concept";
      modalWhatsApp.href = "https://wa.me/2348066848435?text=" + encodeURIComponent("Hello Globo Paints, I would like to enquire about " + name + ".");
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("menu-open");
      modalClose.focus();
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) closeModal();
  });
})();
