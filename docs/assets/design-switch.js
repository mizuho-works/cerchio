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
        document.body.classList.toggle("design-goal", !pitch);
        document.body.classList.toggle("design-teal", pitch);
        const image = document.querySelector(".hero-image");
        image.width = pitch ? 1536 : 1440;
        image.height = pitch ? 1024 : 960;
        image.src = pitch ? "../pitch/pitch-daylight.png" : "goal.webp";
        document.querySelector('meta[name="theme-color"]').content = pitch ? "#eaf6f8" : "#181d20";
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

    applyDesign(initial);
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
      location.hash = "top";
      window.scrollTo({ top: 0 });
      document.querySelector("#top a").focus({ preventScroll: true });
    });
  }
}
