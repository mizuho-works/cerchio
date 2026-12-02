{
  const switcher = document.querySelector(".design-switch");
  const buttons = [...switcher.querySelectorAll("button[data-design]")];
  const image = document.querySelector(".hero-image");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const designs = {
    goal: { src: "goal.webp", width: 1440, height: 960, color: "#181d20" },
    pitch: { src: "../pitch/pitch-daylight.png", width: 1536, height: 1024, color: "#eaf6f8" },
  };
  const storageKey = "cerchio-comparison-design";
  const pageUrl = new URL(location.href);
  const requestedDesign = pageUrl.searchParams.get("design");
  let savedDesign;

  try {
    savedDesign = localStorage.getItem(storageKey);
  } catch {
    // The switch still works when the browser blocks local storage.
  }

  function applyDesign(name) {
    const design = designs[name];
    document.body.classList.toggle("design-goal", name === "goal");
    document.body.classList.toggle("design-teal", name === "pitch");
    image.width = design.width;
    image.height = design.height;
    image.src = design.src;
    themeColor.content = design.color;

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.design === name));
    }

    try {
      localStorage.setItem(storageKey, name);
    } catch {
      // A storage failure should not prevent an in-page change.
    }
  }

  const initialDesign = [requestedDesign, savedDesign].find(name => Object.hasOwn(designs, name)) || "goal";
  applyDesign(initialDesign);
  if (Object.hasOwn(designs, requestedDesign)) {
    pageUrl.searchParams.delete("design");
    history.replaceState(history.state, "", pageUrl);
  }

  for (const button of buttons) {
    button.addEventListener("click", () => applyDesign(button.dataset.design));
  }
  switcher.hidden = false;
}
