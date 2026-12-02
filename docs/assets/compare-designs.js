{
  const frame = document.querySelector("#design-preview");
  const choices = [...document.querySelectorAll('input[name="design"]')];
  const variants = { goal: "goal/", pitch: "goal/", wave: "navy/", mint: "navy/" };
  const storageKey = "cerchio-comparison-variant";
  const address = new URL(location.href);
  let saved;
  let loadedRoute;

  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    // A blocked storage setting only disables remembering the choice.
  }

  function syncHash(hash) {
    const current = new URL(location.href);
    current.hash = hash === "#top" ? "" : hash;
    if (current.href !== location.href) history.replaceState(history.state, "", current);
  }

  function select(name, hash = "") {
    const route = variants[name];
    const url = new URL(route, document.baseURI);
    url.searchParams.set("preview", name);
    url.hash = hash;
    const selected = choices.find(choice => choice.value === name);
    selected.checked = true;
    frame.title = "Cerchio プレビュー：" + selected.nextElementSibling.textContent;

    try {
      localStorage.setItem(storageKey, name);
    } catch {
      // Switching remains available without storage.
    }

    if (loadedRoute === url.pathname && !hash) {
      const child = frame.contentWindow;
      child.dispatchEvent(new child.CustomEvent("cerchio-preview-change", { detail: name }));
    } else {
      loadedRoute = undefined;
      frame.contentWindow.location.replace(url.href);
    }
  }

  frame.addEventListener("load", () => {
    const child = frame.contentWindow;
    const url = new URL(child.location.href);
    if (!url.searchParams.has("preview")) return;
    loadedRoute = url.pathname;
    child.addEventListener("hashchange", () => syncHash(child.location.hash));
  });

  for (const choice of choices) {
    choice.addEventListener("change", () => {
      syncHash("");
      select(choice.value);
    });
  }

  const requested = address.searchParams.get("design");
  const initial = [requested, saved].find(name => Object.hasOwn(variants, name)) || "goal";
  if (Object.hasOwn(variants, requested)) {
    address.searchParams.delete("design");
    history.replaceState(history.state, "", address);
  }
  select(initial, address.hash);
}
