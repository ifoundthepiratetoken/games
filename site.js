(() => {
  const update = {
    version: "2026-12-05-profile-toast-1",
    title: "New on the site",
    message: "You can now choose a display name. It saves privately in this browser."
  };
  const storageKey = "games-site-seen-update";
  try {
    if (localStorage.getItem(storageKey) === update.version) return;
    localStorage.setItem(storageKey, update.version);
  } catch (_) {
    // Still show the notification when browser storage is unavailable.
  }

  const show = () => {
    if (document.getElementById("site-update-toast")) return;
    const style = document.createElement("style");
    style.textContent = `
      #site-update-toast{position:fixed;z-index:99999;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));width:min(360px,calc(100vw - 32px));padding:16px 18px;border:1px solid color-mix(in srgb,var(--accent,#fff) 45%,#777);border-radius:12px;background:color-mix(in srgb,var(--surface,#111) 88%,#000);color:var(--text,#fff);box-shadow:0 14px 45px #0008;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);font:13px/1.5 Arial,sans-serif;opacity:0;transform:translate3d(24px,18px,0);transition:opacity .35s ease,transform .35s cubic-bezier(.2,.8,.2,1);pointer-events:none}
      #site-update-toast.visible{opacity:1;transform:translate3d(0,0,0)}
      #site-update-toast strong{display:block;margin-bottom:4px;font-size:13px;letter-spacing:.04em}
      #site-update-toast span{display:block;color:var(--muted,#aaa)}
      @media(prefers-reduced-motion:reduce){#site-update-toast{transition:none}}
    `;
    document.head.appendChild(style);
    const toast = document.createElement("div");
    toast.id = "site-update-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = "<strong></strong><span></span>";
    toast.querySelector("strong").textContent = update.title;
    toast.querySelector("span").textContent = update.message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("visible"));
    window.setTimeout(() => {
      toast.classList.remove("visible");
      window.setTimeout(() => toast.remove(), 400);
    }, 5200);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, {once:true});
  else show();
})();