(() => {
 const key="games-site-theme";
 const themes=[
 ["default","Default","#ffffff","#080808","#111111"],
 ["toxic","Toxic","#a8ff32","#071006","#4b8e31"],["bansai","Bansai","#e77ba8","#fff0f6","#e7a9c4"],
 ["ocean","Ocean","#258fca","#eaf8ff","#8ac9e8"],["sunset","Sunset","#ff9b55","#24101c","#b95d67"],
 ["midnight","Midnight","#8995ff","#080b20","#414d8d"],["neon","Neon","#00f5d4","#090713","#8a32c9"],
 ["lava","Lava","#ff6a1a","#1c0805","#a83d1c"],["forest","Forest","#8fd66b","#09170f","#467452"],
 ["arctic","Arctic","#4cbde5","#eafaff","#9bd7eb"],["lavender","Lavender","#c39aff","#171022","#8061a7"],
 ["crimson","Crimson","#ff496d","#1a080d","#91364d"],["gold","Gold","#f2c94c","#171307","#8d7735"],
 ["rose","Rose","#ff8fb7","#241019","#a95677"],["cyber","Cyber","#00d9ff","#06131d","#16799a"],
 ["slime","Slime","#c4ff45","#111807","#6d9230"],["candy","Candy","#ff9ee8","#21142a","#a76cb8"],
 ["mono","Mono","#cccccc","#171717","#777777"],["galaxy","Galaxy","#b59aff","#08051b","#6553a5"],
 ["desert","Desert","#f2bd70","#24170d","#a77a48"],["aurora","Aurora","#62f2c2","#061b20","#398b83"],
 ["retro","Retro","#ffbd59","#17102b","#c05c91"],["matrix","Matrix","#39ff72","#020b05","#237a42"],
 ["espresso","Espresso","#d69a62","#170d09","#76513a"],["peach","Peach","#ffad91","#2a1716","#b96f68"],
 ["royal","Royal","#e0bdff","#100b27","#7259bb"],["storm","Storm","#9bd5ff","#101923","#526d86"],
 ["mint","Mint","#8fffd0","#09201b","#4c9b7d"],
 ["skyport","Cloudline Harbor","#8ee8ff","#1b3656","#315c80"],
 ["mushroom","Mushroom Borough","#ffb6a6","#563b62","#b75e75"],
 ["clockwork","Clockwork Quarter","#f6c77b","#3e3545","#9c6445"],
 ["moonmarket","Moonlight Market","#777ed6","#151b43","#4a4d91"],
 ["sakura","Sakura Skyline","#f9b6d0","#493a67","#a95c8c"],
 ["tideline","Tideglass Bay","#9be9e1","#17465d","#287b91"],
 ["starfall","Starfall Carnival","#fd9ac8","#302752","#814a9c"],
 ["emberpeak","Emberpeak Village","#ff9b65","#321f36","#8b463c"],
 ["evergreen","Evergreen Canopy","#9bd8a4","#1f493d","#477e58"],
 ["frostholm","Frostholm Express","#c4edff","#304d70","#668cae"],
 ["opal","Opal Observatory","#b7a8ff","#292e60","#6665a8"],
 ["sunspire","Sunspire Kingdom","#ffd17d","#67415a","#bd7952"],
 ["neonreef","Neon Reef","#39d9d0","#102d54","#167e91"],
 ["mirage","Mirage Dunes","#f6c27a","#70465a","#b9774e"],
 ["pixelplaza","Pixel Plaza","#ffb0a0","#3d376b","#8b6cb5"],
 ["cloudgarden","Cloudgarden Isles","#b7e7ff","#435b87","#7899c5"],
 ["wildwest","Copper Canyon","#e9ae75","#5d3a3d","#a45e42"],
 ["spellbound","Spellbound Hollow","#a88ad8","#292747","#68528e"],
 ["stormwatch","Stormwatch Point","#91b8d1","#273c59","#536e87"],
 ["ruku","Ruku","#7de7ff","#101b3a","#5367bd"]
 ];
 const ids=themes.map(t=>t[0]);
 const get=()=>{try{const v=localStorage.getItem(key);return ids.includes(v)?v:"default"}catch(_){return"default"}};
 const rukuCity=()=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#121b49"/><stop offset=".55" stop-color="#315a91"/><stop offset="1" stop-color="#f28b9b"/></linearGradient><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#83f3ff"/><stop offset="1" stop-color="#5367bd"/></linearGradient><linearGradient id="road" x2="0" y2="1"><stop stop-color="#28315e"/><stop offset="1" stop-color="#0b1028"/></linearGradient></defs><rect width="1600" height="900" fill="url(#sky)"/><circle cx="1250" cy="180" r="100" fill="#ffe3a8" opacity=".9"/><circle cx="1250" cy="180" r="150" fill="#ffe3a8" opacity=".12"/><g fill="#fff" opacity=".35"><path d="M140 190q30-50 85-15 50-50 100 10H130z"/><path d="M850 120q35-45 80-10 45-40 85 12H835z"/></g><path d="M0 560l130-110 100 75 130-160 140 155 125-90 130 90 150-170 120 130 125-110 120 90 100-120 130 130v330H0z" fill="#283b72" opacity=".65"/><g stroke="#172447" stroke-width="10"><path d="M70 620V380h180v240z" fill="#263a69"/><path d="M280 620V290h200v330z" fill="#354c82"/><path d="M515 620V390h155v230z" fill="#253763"/><path d="M700 620V245h230v375z" fill="#344d85"/><path d="M960 620V350h170v270z" fill="#253763"/><path d="M1160 620V280h210v340z" fill="#354c82"/><path d="M1400 620V410h140v210z" fill="#253763"/></g><g fill="#9cf5ff" opacity=".85"><path d="M100 420h24v40h-24zm55 0h24v40h-24zm55 0h24v40h-24zM320 340h28v44h-28zm65 0h28v44h-28zm-65 75h28v44h-28zm65 0h28v44h-28zM740 300h32v50h-32zm70 0h32v50h-32zm-70 85h32v50h-32zm70 0h32v50h-32zm-70 85h32v50h-32zm70 0h32v50h-32zM1200 330h30v46h-30zm65 0h30v46h-30zm-65 80h30v46h-30zm65 0h30v46h-30z"/></g><g fill="#ffca91"><rect x="535" y="435" width="18" height="32"/><rect x="590" y="435" width="18" height="32"/><rect x="990" y="400" width="20" height="34"/><rect x="1050" y="400" width="20" height="34"/></g><path d="M0 620h1600v280H0z" fill="url(#road)"/><path d="M0 700q350-80 800 0t800 0" fill="none" stroke="#ff9eaa" stroke-width="8" opacity=".5"/><path d="M0 760q400-80 800 0t800 0" fill="none" stroke="#71edff" stroke-width="5" opacity=".35"/><path d="M720 900l90-280h80l90 280" fill="#171d3e" stroke="#6879bc" stroke-width="5"/><path d="M790 900l34-280m84 0l34 280" stroke="#ffe19e" stroke-width="6" stroke-dasharray="28 24"/><g fill="#ff9dba"><circle cx="205" cy="660" r="9"/><circle cx="1350" cy="690" r="10"/><circle cx="1120" cy="650" r="7"/></g><g fill="none" stroke="#9cf5ff" stroke-width="5" opacity=".7"><path d="M0 540h1600"/><path d="M0 555h1600" opacity=".35"/></g><g fill="#f8d59a"><path d="M500 245l40-75 40 75z"/><path d="M1080 245l35-65 35 65z"/></g></svg>';
 const setAtmosphere=(id)=>{
  const art=document.querySelector(".theme-atmosphere");if(!art)return;
  art.classList.toggle("ruku-city",id==="ruku");
  art.innerHTML=id==="ruku"?"":'<i class="abstract-orb orb-one"></i><i class="abstract-orb orb-two"></i><i class="abstract-orb orb-three"></i><i class="abstract-grid"></i>';
  art.style.backgroundImage=id==="ruku"?'url("data:image/svg+xml,'+encodeURIComponent(rukuCity())+'")':"";
 };
 const apply=id=>{
  const v=ids.includes(id)?id:"default",t=themes.find(x=>x[0]===v)||themes[0];
  document.body.dataset.theme=v;
  document.documentElement.style.setProperty("--accent",t[2]);
  document.documentElement.style.setProperty("--page-bg",t[3]);
  document.documentElement.style.setProperty("--line",t[4]);
  try{localStorage.setItem(key,v)}catch(_){}
  setAtmosphere(v);
  document.querySelectorAll("[data-theme-choice]").forEach(b=>{const on=b.dataset.themeChoice===v;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on))});
 };
 const render=()=>{
  const host=document.querySelector("[data-theme-catalog]");if(!host)return;
  const search=document.querySelector("[data-theme-search]"),count=document.querySelector("[data-theme-count]");
  const draw=()=>{const q=(search?.value||"").toLowerCase().trim(),items=themes.filter(t=>(t[1]+" "+t[0]).toLowerCase().includes(q));host.innerHTML=items.map(t=>'<button type="button" data-theme-choice="'+t[0]+'" style="--swatch:'+t[2]+'" aria-pressed="false"><span class="swatch"></span><span>'+t[1]+'</span></button>').join("");if(count)count.textContent=items.length+" themes";host.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.themeChoice)));apply(get())};
  search?.addEventListener("input",draw);draw();
 };
 document.addEventListener("DOMContentLoaded",()=>{
  const art=document.createElement("div");art.className="theme-atmosphere";art.setAttribute("aria-hidden","true");document.body.prepend(art);
  const style=document.createElement("style");style.textContent=themes.map(t=>'body[data-theme="'+t[0]+'"]{--page-bg:'+t[3]+';--surface:'+t[3]+';--text:'+(["bansai","ocean","arctic"].includes(t[0])?"#172536":"#f7f7fb")+';--muted:'+t[2]+';--line:'+t[4]+';--accent:'+t[2]+'}').join("\\n");document.head.append(style);
  apply(get());render();
 });
 window.GameSiteTheme={get,set:apply,count:themes.length};
})();