(function () {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const backToTop = document.querySelector(".back-to-top");

  try {
    const preloaderSeen = sessionStorage.getItem("globo-preloader-seen");
    if (!preloaderSeen) {
      const loader = document.createElement("div");
      loader.className = "brand-loader";
      loader.setAttribute("role", "status");
      loader.setAttribute("aria-label", "Loading Globo Paints");
      loader.innerHTML = '<div class="brand-loader-inner"><span class="brand-mark">G</span><span>Globo Paints</span></div>';
      document.body.prepend(loader);
      const removeLoader = () => {
        loader.classList.add("loaded");
        window.setTimeout(() => loader.remove(), 600);
      };
      window.addEventListener("load", () => window.setTimeout(removeLoader, 350), { once: true });
      window.setTimeout(removeLoader, 1800);
      sessionStorage.setItem("globo-preloader-seen", "true");
    }
  } catch (error) {
    // The website remains fully usable if session storage is unavailable.
  }

  const updateHeader = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.classList.toggle("active", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.prepend(progress);

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)) + ")";
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  document.querySelectorAll("main img").forEach((image) => {
    if (!image.closest(".hero-media") && !image.closest(".page-hero") && !image.hasAttribute("loading")) {
      image.setAttribute("loading", "lazy");
    }
    image.addEventListener("error", () => {
      image.classList.add("image-fallback");
      image.removeAttribute("src");
      image.setAttribute("alt", "Image unavailable");
    }, { once: true });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle && nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      menuToggle.focus();
    }
  });
})();
