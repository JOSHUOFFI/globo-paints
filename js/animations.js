(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const groups = [
    { selector: ".section-heading, .copy-block, .contact-details, .contact-form", type: "fade-up" },
    { selector: ".image-composition .main-image, .activity-strip img, .page-hero img", type: "image-reveal" },
    { selector: ".product-card, .service-card, .service-detail, .process-step, .value-card, .reason, .project-card, .gallery-item, .mission-card", type: "fade-up", stagger: true }
  ];

  const prepareAnimations = () => {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) return;

    const targets = [];
    groups.forEach((group) => {
      document.querySelectorAll(group.selector).forEach((element, index) => {
        element.dataset.animate = group.type;
        if (group.stagger) element.style.setProperty("--motion-delay", Math.min(index % 5, 4) * 70 + "ms");
        targets.push(element);
      });
    });

    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-visible");
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -36px 0px" });

    targets.forEach((element) => observer.observe(element));
  };

  const prepareHero = () => {
    const hero = document.querySelector(".hero");
    if (!hero || reduceMotion.matches) return;
    hero.classList.add("hero-motion-ready");

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const render = () => {
      hero.style.setProperty("--hero-pointer-x", pointerX.toFixed(2) + "px");
      hero.style.setProperty("--hero-pointer-y", pointerY.toFixed(2) + "px");
      frame = 0;
    };

    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * -10;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
      if (!frame) frame = window.requestAnimationFrame(render);
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
      if (!frame) frame = window.requestAnimationFrame(render);
    }, { passive: true });
  };

  const prepareMagneticButtons = () => {
    if (reduceMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;
    document.querySelectorAll(".btn-primary, .btn-outline").forEach((button) => {
      button.classList.add("magnetic");
      let frame = 0;
      let x = 0;
      let y = 0;

      const update = () => {
        button.style.setProperty("--mag-x", x.toFixed(1) + "px");
        button.style.setProperty("--mag-y", y.toFixed(1) + "px");
        frame = 0;
      };

      button.addEventListener("pointermove", (event) => {
        const bounds = button.getBoundingClientRect();
        x = (event.clientX - bounds.left - bounds.width / 2) * 0.08;
        y = (event.clientY - bounds.top - bounds.height / 2) * 0.08;
        if (!frame) frame = window.requestAnimationFrame(update);
      }, { passive: true });

      button.addEventListener("pointerleave", () => {
        x = 0;
        y = 0;
        if (!frame) frame = window.requestAnimationFrame(update);
      }, { passive: true });
    });
  };

  prepareAnimations();
  prepareHero();
  prepareMagneticButtons();
})();
