(() => {
  const key = "games-site-theme";
  const allowed = ["default","toxic","bansai","ocean","sunset","midnight","neon","lava","forest","arctic","lavender","crimson","gold","rose","cyber","slime","candy","mono","galaxy","desert","aurora","retro","matrix","espresso","peach","royal","storm","mint"];
  const getTheme = () => { try { const saved=localStorage.getItem(key); return allowed.includes(saved)?saved:"default"; } catch (_) { return "default"; } };
  const applyTheme = theme => {
    const safe=allowed.includes(theme)?theme:"default";
    document.body.dataset.theme=safe;
    try { localStorage.setItem(key,safe); } catch (_) {}
    document.querySelectorAll("[data-theme-choice]").forEach(button=>{
      const active=button.dataset.themeChoice===safe;
      button.classList.toggle("selected",active);
      button.setAttribute("aria-pressed",String(active));
    });
  };
  const atmosphere=document.createElement("div"); atmosphere.className="theme-atmosphere"; atmosphere.setAttribute("aria-hidden","true");
  const waves=document.createElement("div"); waves.className="ocean-waves";
  const wind=document.createElement("div"); wind.className="wind";
  atmosphere.append(waves,wind);
  for(let i=0;i<28;i++){
    const particle=document.createElement("i"); particle.className="leaf";
    particle.style.left=(Math.random()*100)+"%";
    particle.style.animationDuration=(8+Math.random()*12)+"s";
    particle.style.animationDelay=(-Math.random()*20)+"s";
    particle.style.scale=(.55+Math.random()*.8).toFixed(2);
    atmosphere.append(particle);
  }
  document.addEventListener("DOMContentLoaded",()=>{
    document.body.prepend(atmosphere); applyTheme(getTheme());
    document.querySelectorAll("[data-theme-choice]").forEach(button=>button.addEventListener("click",()=>applyTheme(button.dataset.themeChoice)));
  });
  window.GameSiteTheme={get:getTheme,set:applyTheme};
})();