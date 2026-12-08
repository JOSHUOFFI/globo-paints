(function () {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealSelector = [
    ".section-heading",
    ".copy-block",
    ".image-composition",
    ".product-card",
    ".service-card",
    ".reason",
    ".project-card",
    ".value-card",
    ".mission-card",
    ".activity-strip img",
    ".service-detail",
    ".process-step",
    ".contact-details",
    ".contact-form",
    ".gallery-item",
    "[data-reveal]"
  ].join(", ");
  const revealTargets = Array.from(document.querySelectorAll(revealSelector));
  const imageRevealTargets = new Set(document.querySelectorAll(
    ".image-composition img.main-image, .activity-strip img, .service-detail img, .gallery-item img"
  ));
  const uniqueTargets = Array.from(new Set(revealTargets.concat(Array.from(imageRevealTargets))));

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -36px" });

    uniqueTargets.forEach((element) => {
      if (imageRevealTargets.has(element)) {
        element.classList.add("motion-image");
      } else {
        const animation = element.dataset.reveal || "fade-up";
        element.classList.add("motion-reveal", "motion-" + animation);
      }
      observer.observe(element);
    });

    document.documentElement.classList.add("motion-ready");
  } else {
    uniqueTargets.forEach((element) => element.classList.add("is-visible"));
  }

  [".product-grid", ".catalogue-grid", ".project-grid", ".gallery-grid", ".service-grid", ".process-grid", ".reasons-grid", ".values-grid", ".activity-strip"].forEach((selector) => {
    document.querySelectorAll(selector).forEach((group) => {
      Array.from(group.children).forEach((child, index) => {
        child.style.setProperty("--motion-delay", Math.min(index, 5) * 70 + "ms");
      });
    });
  });

  const parallaxElements = Array.from(document.querySelectorAll("[data-parallax]"));
  if (parallaxElements.length && !reducedMotion.matches && window.matchMedia("(min-width: 768px)").matches) {
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;
      parallaxElements.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > viewportHeight) return;
        const strength = Number(element.dataset.parallax) || 0.04;
        const offset = (bounds.top + bounds.height / 2 - viewportHeight / 2) * strength;
        element.style.setProperty("--parallax-y", Math.max(-28, Math.min(28, offset)) + "px");
      });
    };
    const requestParallaxUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };
    window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
    window.addEventListener("resize", requestParallaxUpdate, { passive: true });
    updateParallax();
  }
})();