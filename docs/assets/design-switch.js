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
        document.querySelector('meta[name="theme-color"]').content = pitch ? "#181d20" : "#eaf6f8";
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

      const targets = document.querySelectorAll([
        "main .service-entrances h2",
        "main .service-entrances li",
        "main section:not(.hero) :is(.section-head, .head)",
        "#events :is(.rs-big, .rs-list > li, .stat)",
        ".cta-band :is(h2, .cta-card)",
        ".service-cards > .service-card",
        "#services :is(.more-svc-title, .more-svc)",
        "#about :is(.rep-name, .flow-role, .prof-top, .career-ttl, .career-title, .career > li)",
        "#company .company-details > div",
        "#contact :is(.contact-band, form)",
      ].join(", "));
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.add("scroll-revealed");
        }
      }, { rootMargin: "0px 0px -12px" });

      for (const target of targets) observer.observe(target);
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
