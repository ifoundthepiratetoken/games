(() => {
  const key = "games-site-display-name";
  const clean = value => String(value || "").trim().replace(/\\s+/g, " ").slice(0, 32);
  const read = () => { try { return clean(localStorage.getItem(key)); } catch (_) { return ""; } };
  const nameInput = document.getElementById("display-name");
  const form = document.getElementById("display-name-form");
  const status = document.getElementById("display-name-status");
  const current = document.getElementById("current-display-name");
  const render = () => {
    const name = read();
    if (current) current.textContent = name || "No display name set";
    if (nameInput && document.activeElement !== nameInput) nameInput.value = name;
  };
  render();
  if (form && nameInput) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const name = clean(nameInput.value);
      if (!name) {
        if (status) status.textContent = "Enter a display name first.";
        return;
      }
      try {
        localStorage.setItem(key, name);
        if (status) status.textContent = "Display name saved on this device.";
        render();
      } catch (_) {
        if (status) status.textContent = "Your browser couldn't save this name. Check your storage settings.";
      }
    });
  }
  document.querySelectorAll("[data-display-name]").forEach(el => {
    el.textContent = read() || "Guest";
  });
})();