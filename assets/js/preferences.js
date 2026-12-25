// Run before stylesheets so navigation never flashes the other theme or language.
const preferences = (() => {
  const root = document.documentElement;
  const url = new URL(location.href);
  const keys = { theme: "scz-theme", lang: "scz-lang" };
  const supported = { theme: ["modern", "classic"], lang: ["ru", "en"] };
  function set(key, value) {
    if (!supported[key].includes(value)) return;
    root.dataset[key] = value;
    if (key === "lang") root.lang = value;
    try {
      localStorage.setItem(keys[key], value);
    } catch { /* The current page still works when storage is disabled. */ }
  }
  for (const [key, choices] of Object.entries(supported)) {
    let saved;
    try { saved = localStorage.getItem(keys[key]); } catch { saved = null; }
    set(key, [url.searchParams.get(key), saved].find(v => choices.includes(v)) || choices[0]);
  }
  return { set };
})();
