(() => {
 const key="games-site-theme";
 const base=["default","toxic","bansai","ocean","sunset","midnight","neon","lava","forest","arctic","lavender","crimson","gold","rose","cyber","slime","candy","mono","galaxy","desert","aurora","retro","matrix","espresso","peach","royal","storm","mint"];
 const families=[["Ruby",350,78,58],["Coral",12,82,62],["Tangerine",28,88,59],["Amber",42,88,57],["Lemon",55,82,58],["Lime",82,65,55],["Emerald",145,58,48],["Jade",162,58,52],["Teal",178,68,52],["Aqua",190,78,58],["Cyan",195,82,58],["Azure",210,78,60],["Ocean",222,70,58],["Sapphire",232,68,60],["Indigo",250,65,64],["Violet",270,72,66],["Amethyst",282,68,66],["Magenta",315,78,62],["Rose",335,68,68],["Slate",215,12,62]];
 const moods=[["Glow",0,0,0],["Deep",-12,-8,-18],["Pastel",12,-25,17],["Dark",-5,5,-28],["Soft",8,-20,8],["Vivid",0,12,-4],["Dusk",-5,-12,-12],["Frost",8,-18,22],["Rich",-4,8,-12],["Light",0,-15,27]];
 const themes=[];
 families.forEach(([name,h,s,l],i)=>moods.forEach(([m,dh,ds,dl],j)=>themes.push({id:"palette-"+i+"-"+j,name:name+" "+m,h:(h+dh+360)%360,s:Math.max(8,Math.min(95,s+ds)),l:Math.max(18,Math.min(82,l+dl))})));
 const ids=[...base,...themes.map(t=>t.id)];
 const get=()=>{try{const v=localStorage.getItem(key);return ids.includes(v)?v:"default"}catch(_){return"default"}};
 const apply=t=>{const v=ids.includes(t)?t:"default";document.body.dataset.theme=v;try{localStorage.setItem(key,v)}catch(_){}document.querySelectorAll("[data-theme-choice]").forEach(b=>{const on=b.dataset.themeChoice===v;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on))})};
 const render=()=>{
  const host=document.querySelector("[data-theme-catalog]");if(!host)return;
  const old=[["default","Default","#111"],["toxic","Toxic","#a8ff32"],["bansai","Bansai","#e77ba8"],["ocean","Ocean","#258fca"],["sunset","Sunset","#ff9b55"],["midnight","Midnight","#8995ff"],["neon","Neon","#00f5d4"],["lava","Lava","#ff6a1a"],["forest","Forest","#8fd66b"],["arctic","Arctic","#4cbde5"],["lavender","Lavender","#c39aff"],["crimson","Crimson","#ff496d"],["gold","Gold","#f2c94c"],["rose","Rose","#ff8fb7"],["cyber","Cyber","#00d9ff"],["slime","Slime","#c4ff45"],["candy","Candy","#ff9ee8"],["mono","Mono","#ccc"],["galaxy","Galaxy","#b59aff"],["desert","Desert","#f2bd70"],["aurora","Aurora","#62f2c2"],["retro","Retro","#ffbd59"],["matrix","Matrix","#39ff72"],["espresso","Espresso","#d69a62"],["peach","Peach","#ffad91"],["royal","Royal","#e0bdff"],["storm","Storm","#9bd5ff"],["mint","Mint","#8fffd0"]];
  const all=[...old.map(([id,name,color])=>({id,name,color})),...themes.map(t=>({id:t.id,name:t.name,color:'hsl('+t.h+' '+t.s+'% '+t.l+'%)'}))];
  const search=document.querySelector("[data-theme-search]"),count=document.querySelector("[data-theme-count]");
  const draw=()=>{const q=(search?.value||"").toLowerCase().trim(),items=all.filter(t=>t.name.toLowerCase().includes(q));host.innerHTML=items.map(t=>'<button type="button" data-theme-choice="'+t.id+'" style="--swatch:'+t.color+'" aria-pressed="false"><span class="swatch"></span><span>'+t.name+'</span></button>').join("");count.textContent=items.length+" themes";host.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.themeChoice)));apply(get())};
  search?.addEventListener("input",draw);draw();
 };
 const atmosphere=document.createElement("div");atmosphere.className="theme-atmosphere";atmosphere.setAttribute("aria-hidden","true");
 const waves=document.createElement("div");waves.className="ocean-waves";const wind=document.createElement("div");wind.className="wind";atmosphere.append(waves,wind);
 for(let i=0;i<28;i++){const p=document.createElement("i");p.className="leaf";p.style.left=Math.random()*100+"%";p.style.animationDuration=8+Math.random()*12+"s";p.style.animationDelay=-Math.random()*20+"s";p.style.scale=(.55+Math.random()*.8).toFixed(2);atmosphere.append(p)}
 document.addEventListener("DOMContentLoaded",()=>{
  const css=document.createElement("style");css.textContent=themes.map(t=>'body[data-theme="'+t.id+'"]{--page-bg:hsl('+t.h+' '+Math.round(t.s*.42)+'% 7%);--surface:hsl('+t.h+' '+Math.round(t.s*.38)+'% 12%);--text:hsl('+t.h+' 35% 96%);--muted:hsl('+t.h+' 22% 70%);--line:hsl('+t.h+' '+Math.round(t.s*.62)+'% 37%);--accent:hsl('+t.h+' '+t.s+'% '+t.l+'%)}').join("\n");document.head.append(css);
  document.body.prepend(atmosphere);apply(get());render();
  document.querySelectorAll("[data-theme-choice]:not([data-theme-catalog] [data-theme-choice])").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.themeChoice)));
 });
 window.GameSiteTheme={get,set:apply,count:ids.length};
})();