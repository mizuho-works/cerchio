{
  const photo = document.currentScript.dataset.family === "photo";
  const variants = photo ? ["goal", "pitch"] : ["wave", "mint"];
  const address = new URL(location.href);
  const requested = address.searchParams.get("preview");
  const initial = variants.includes(requested) ? requested : variants[0];

  if (window.self === window.top && !variants.includes(requested)) {
    const comparison = new URL("../", address);
    comparison.searchParams.set("design", photo && address.searchParams.get("design") === "pitch" ? "pitch" : initial);
    comparison.hash = address.hash;
    location.replace(comparison);
  } else {
    const topLink = document.querySelector(".back-to-top");
    let activeDesign = initial;

    function applyDesign(name) {
      activeDesign = name;
      if (photo) {
        const pitch = name === "pitch";
        document.body.classList.toggle("design-goal", pitch);
        document.body.classList.toggle("design-teal", !pitch);
        const image = document.querySelector(".hero-image");
        image.width = pitch ? 1536 : 1440;
        image.height = pitch ? 1024 : 960;
        image.src = pitch ? "../pitch/pitch-daylight.png" : "goal.webp";
        document.querySelector('meta[name="theme-color"]').content = pitch ? "#12203f" : "#eef2fd";
      } else {
        document.body.classList.toggle("navy-mint", name === "mint");
      }
    }

    function reportHash() {
      window.parent.postMessage({
        type: "cerchio-preview-hash",
        design: activeDesign,
        hash: location.hash,
      }, location.origin);
    }

    function revealOnScroll() {
      if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const blocks = new Map();
      const addBlock = (items, stagger = false) => {
        const anchor = items[0];
        // Keep anything already on screen readable when the page opens.
        if (anchor && anchor.getBoundingClientRect().top > innerHeight + 16) {
          blocks.set(anchor, { items, stagger });
        }
      };

      // These already contain a heading and its copy, or one complete card.
      const units = document.querySelectorAll([
        ".service-entrances h2",
        "main section:not(.hero) :is(.section-head, .head)",
        ".cta-band > .wrap",
        ".service-cards > .service-card",
        "#about :is(.prof-top, .flow-profile)",
        "#company .company-details",
        "#contact .contact-band",
      ].join(", "));
      for (const unit of units) addBlock([unit]);

      // Keep related copy together without animating each line or table row.
      for (const selector of [
        "#events :is(.rs-bubble, .rs-big, .rs-note)",
        "#services :is(.more-svc-title, .more-svc)",
        "#about :is(.rep-name, .flow-role)",
        "#about .prof :is(.career-title, .career)",
      ]) {
        addBlock([...document.querySelectorAll(selector)]);
      }

      const compactCards = document.querySelectorAll(".service-entrances li, #events :is(.rs-list > li, .stat)");
      for (const card of compactCards) addBlock([card], true);

      function showBlock(anchor, delay = 0) {
        const block = blocks.get(anchor);
        observer.unobserve(anchor);
        blocks.delete(anchor);
        for (const item of block.items) {
          if (delay) item.style.setProperty("--reveal-delay", `${delay}ms`);
          item.dataset.scrollReveal = "visible";
        }
      }

      const observer = new IntersectionObserver(entries => {
        const entering = entries.filter(entry => entry.isIntersecting && blocks.has(entry.target));
        entering.sort((a, b) =>
          a.boundingClientRect.top - b.boundingClientRect.top ||
          a.boundingClientRect.left - b.boundingClientRect.left);

        const rows = new Map();
        for (const entry of entering) {
          const anchor = entry.target;
          let delay = 0;
          if (blocks.get(anchor).stagger) {
            const grid = anchor.parentElement;
            const top = entry.boundingClientRect.top;
            const previous = rows.get(grid);
            const index = previous && Math.abs(top - previous.top) < 4 ? previous.index + 1 : 0;
            rows.set(grid, { top, index });
            delay = Math.min(index, 2) * 45;
          }
          showBlock(anchor, delay);
        }
      }, { rootMargin: "0px 0px -10px" });

      for (const [anchor, block] of blocks) {
        for (const item of block.items) item.dataset.scrollReveal = "pending";
        observer.observe(anchor);
      }

      document.addEventListener("focusin", event => {
        const item = event.target.closest('[data-scroll-reveal="pending"]');
        if (!item) return;
        for (const [anchor, block] of blocks) {
          if (!block.items.includes(item)) continue;
          showBlock(anchor);
          break;
        }
      });
    }

    applyDesign(initial);
    revealOnScroll();
    window.addEventListener("hashchange", reportHash);
    reportHash();
    window.addEventListener("cerchio-preview-change", event => {
      if (!variants.includes(event.detail)) return;
      applyDesign(event.detail);
      const current = new URL(location.href);
      current.searchParams.set("preview", event.detail);
      current.hash = "";
      history.replaceState(history.state, "", current);
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    const updateTopLink = () => { topLink.hidden = window.scrollY < 320; };
    window.addEventListener("scroll", updateTopLink, { passive: true });
    updateTopLink();
    topLink.addEventListener("click", event => {
      event.preventDefault();
      const current = new URL(location.href);
      current.hash = "";
      history.replaceState(history.state, "", current);
      reportHash();
      window.scrollTo({ top: 0, behavior: "instant" });
      document.querySelector("#top a").focus({ preventScroll: true });
    });
  }
}
