(() => {
 const key="games-site-theme";
 const old=[["default","Default","#111"],["toxic","Toxic","#a8ff32"],["bansai","Bansai","#e77ba8"],["ocean","Ocean","#258fca"],["sunset","Sunset","#ff9b55"],["midnight","Midnight","#8995ff"],["neon","Neon","#00f5d4"],["lava","Lava","#ff6a1a"],["forest","Forest","#8fd66b"],["arctic","Arctic","#4cbde5"],["lavender","Lavender","#c39aff"],["crimson","Crimson","#ff496d"],["gold","Gold","#f2c94c"],["rose","Rose","#ff8fb7"],["cyber","Cyber","#00d9ff"],["slime","Slime","#c4ff45"],["candy","Candy","#ff9ee8"],["mono","Mono","#ccc"],["galaxy","Galaxy","#b59aff"],["desert","Desert","#f2bd70"],["aurora","Aurora","#62f2c2"],["retro","Retro","#ffbd59"],["matrix","Matrix","#39ff72"],["espresso","Espresso","#d69a62"],["peach","Peach","#ffad91"],["royal","Royal","#e0bdff"],["storm","Storm","#9bd5ff"],["mint","Mint","#8fffd0"]];
 const worlds=[
 {id:"skyport",name:"Cloudline Harbor",a:"#8ee8ff",b:"#ffc6a8",c:"#fff0b7",d:"#315c80",e:"#1b3656",kind:"airship"},
 {id:"mushroom",name:"Mushroom Borough",a:"#ffb6a6",b:"#ffe1a0",c:"#fff2c7",d:"#b75e75",e:"#563b62",kind:"mushroom"},
 {id:"clockwork",name:"Clockwork Quarter",a:"#f6c77b",b:"#bd8b72",c:"#ffe2a0",d:"#9c6445",e:"#3e3545",kind:"clock"},
 {id:"moonmarket",name:"Moonlight Market",a:"#777ed6",b:"#242b68",c:"#ffd68a",d:"#4a4d91",e:"#151b43",kind:"market"},
 {id:"sakura",name:"Sakura Skyline",a:"#f9b6d0",b:"#f4d6e6",c:"#fff1cc",d:"#a95c8c",e:"#493a67",kind:"pagoda"},
 {id:"tideline",name:"Tideglass Bay",a:"#9be9e1",b:"#4fabc5",c:"#fff1c3",d:"#287b91",e:"#17465d",kind:"lighthouse"},
 {id:"starfall",name:"Starfall Carnival",a:"#fd9ac8",b:"#7455a9",c:"#ffe59b",d:"#814a9c",e:"#302752",kind:"wheel"},
 {id:"emberpeak",name:"Emberpeak Village",a:"#ff9b65",b:"#743e54",c:"#ffd17e",d:"#8b463c",e:"#321f36",kind:"volcano"},
 {id:"evergreen",name:"Evergreen Canopy",a:"#9bd8a4",b:"#4e987d",c:"#f6e7a8",d:"#477e58",e:"#1f493d",kind:"treehouse"},
 {id:"frostholm",name:"Frostholm Express",a:"#c4edff",b:"#789fcb",c:"#fff8df",d:"#668cae",e:"#304d70",kind:"train"},
 {id:"opal",name:"Opal Observatory",a:"#b7a8ff",b:"#5366b6",c:"#fff1b9",d:"#6665a8",e:"#292e60",kind:"observatory"},
 {id:"sunspire",name:"Sunspire Kingdom",a:"#ffd17d",b:"#ed986f",c:"#fff0b4",d:"#bd7952",e:"#67415a",kind:"castle"},
 {id:"neonreef",name:"Neon Reef City",a:"#39d9d0",b:"#145b83",c:"#ff85ca",d:"#167e91",e:"#102d54",kind:"aquarium"},
 {id:"mirage",name:"Mirage Dunes",a:"#f6c27a",b:"#d98564",c:"#fff0b2",d:"#b9774e",e:"#70465a",kind:"windmill"},
 {id:"pixelplaza",name:"Pixel Plaza",a:"#ffb0a0",b:"#8d80c9",c:"#fff0a6",d:"#8b6cb5",e:"#3d376b",kind:"arcade"},
 {id:"cloudgarden",name:"Cloudgarden Isles",a:"#b7e7ff",b:"#a9a2f1",c:"#fff4c9",d:"#7899c5",e:"#435b87",kind:"floating"},
 {id:"wildwest",name:"Copper Canyon",a:"#e9ae75",b:"#bd7057",c:"#ffe0a0",d:"#a45e42",e:"#5d3a3d",kind:"bridge"},
 {id:"spellbound",name:"Spellbound Hollow",a:"#a88ad8",b:"#423c79",c:"#ffdc9a",d:"#68528e",e:"#292747",kind:"wizard"},
 {id:"stormwatch",name:"Stormwatch Point",a:"#91b8d1",b:"#425b83",c:"#f6d59c",d:"#536e87",e:"#273c59",kind:"lighthouse"},
 {id:"jellycity",name:"Jellybean Junction",a:"#ffb6d7",b:"#b5a3ed",c:"#fff3a8",d:"#a96db8",e:"#5b477d",kind:"candy"}
 ];
 const shapes={
 airship:'<path d="M360 205 Q450 115 575 155 Q660 185 620 225 Q520 268 390 230Z" fill="#f5d6a5" stroke="#8b6b75" stroke-width="7"/><path d="M385 205Q500 155 620 188" fill="none" stroke="#fff1cc" stroke-width="8"/><path d="M480 237v48m-55 0h110l-12 28h-86z" fill="#9b6c67" stroke="#513f58" stroke-width="6"/><path d="M455 284v-22m50 22v-22" stroke="#513f58" stroke-width="5"/>',
 mushroom:'<path d="M410 270v-85q0-35 45-35t45 35v85z" fill="#f4d6a8" stroke="#754c6a" stroke-width="7"/><path d="M365 180Q375 85 500 90Q625 85 645 180Q530 220 365 180Z" fill="#e86f82" stroke="#754c6a" stroke-width="8"/><g fill="#ffe9bd"><circle cx="440" cy="142" r="17"/><circle cx="530" cy="120" r="20"/><circle cx="585" cy="160" r="13"/></g>',
 clock:'<path d="M445 310V105h110v205z" fill="#d8a66c" stroke="#654b4c" stroke-width="8"/><path d="M425 112l75-65 75 65z" fill="#8f5d54" stroke="#654b4c" stroke-width="8"/><circle cx="500" cy="165" r="39" fill="#f8e5b7" stroke="#654b4c" stroke-width="7"/><path d="M500 135v32l22 12" stroke="#654b4c" stroke-width="7" fill="none"/>',
 market:'<path d="M365 305V185l135-85 135 85v120z" fill="#b87b77" stroke="#453c70" stroke-width="8"/><path d="M345 190l155-110 155 110" fill="none" stroke="#f5c77e" stroke-width="17"/><path d="M390 205h220v35H390z" fill="#f2b65f"/><path d="M415 240v65m85-65v65m85-65v65" stroke="#f8d48d" stroke-width="8"/>',
 pagoda:'<path d="M445 310V175h110v135z" fill="#c87984" stroke="#694b71" stroke-width="7"/><path d="M405 180h190l-24-22H429zM420 125h160l-22-22H442zM440 78h120l-60-42z" fill="#8f527b" stroke="#694b71" stroke-width="7"/><path d="M500 36V18" stroke="#f8d6a0" stroke-width="8"/>',
 lighthouse:'<path d="M455 310l18-190h54l18 190z" fill="#f6e6c4" stroke="#426a7d" stroke-width="8"/><path d="M460 205h80l-7 35h-66z" fill="#df7f76"/><path d="M465 120h70l-18-34h-34z" fill="#f8d58c" stroke="#426a7d" stroke-width="7"/><path d="M535 105l125-45M465 105L340 60" stroke="#fff2b4" stroke-width="10" opacity=".6"/>',
 wheel:'<circle cx="500" cy="190" r="105" fill="none" stroke="#f6c5d9" stroke-width="9"/><circle cx="500" cy="190" r="16" fill="#ffe59b"/><g stroke="#f6c5d9" stroke-width="6"><path d="M500 85v210M395 190h210M426 116l148 148M574 116L426 264"/></g><g fill="#ffe59b" stroke="#714e90" stroke-width="4"><circle cx="500" cy="85" r="15"/><circle cx="605" cy="190" r="15"/><circle cx="500" cy="295" r="15"/><circle cx="395" cy="190" r="15"/></g><path d="M500 206v104m-65 0h130" stroke="#714e90" stroke-width="8"/>',
 volcano:'<path d="M330 310l115-180 55 60 55-75 120 195z" fill="#6e4853" stroke="#402d43" stroke-width="8"/><path d="M425 165l75 25 72-40-25 45-47 12-60-20z" fill="#ff9a62"/><path d="M468 118q-20-40 20-60t-5-40q70 25 42 75" fill="#e6a08b" opacity=".8"/>',
 treehouse:'<path d="M500 310V85m0 110L390 95m110 100l105-115" stroke="#785b49" stroke-width="24" stroke-linecap="round"/><path d="M405 165q-35-65 25-80 10-70 85-40 70-40 90 35 65 5 50 85-110 55-250 0z" fill="#6fae78" stroke="#3c755b" stroke-width="8"/><path d="M445 170h110v90H445z" fill="#d6a875" stroke="#604d4c" stroke-width="7"/><path d="M430 172l70-55 70 55z" fill="#c77b65" stroke="#604d4c" stroke-width="7"/>',
 train:'<path d="M350 220h300v78H350z" fill="#e9f4ef" stroke="#567c9a" stroke-width="8"/><path d="M390 175h180l65 45H350z" fill="#668cb0" stroke="#567c9a" stroke-width="8"/><rect x="385" y="235" width="62" height="35" fill="#8cc9df"/><rect x="470" y="235" width="62" height="35" fill="#8cc9df"/><circle cx="410" cy="302" r="18" fill="#344b6b"/><circle cx="585" cy="302" r="18" fill="#344b6b"/>',
 observatory:'<path d="M405 305V190q0-90 95-90t95 90v115z" fill="#777bb5" stroke="#353f77" stroke-width="8"/><path d="M375 190q125-125 250 0" fill="#b7a8ff" stroke="#353f77" stroke-width="8"/><path d="M500 100l70-65 30 28-70 65z" fill="#d8d2ff" stroke="#353f77" stroke-width="7"/><circle cx="500" cy="205" r="48" fill="#343f77"/><circle cx="500" cy="205" r="34" fill="#f2dca0"/>',
 castle:'<path d="M365 310V165h270v145z" fill="#e8b77e" stroke="#805b59" stroke-width="8"/><path d="M365 165V95h65v70m70 0V65h65v100m70 0V95h65v70" fill="#d88e72" stroke="#805b59" stroke-width="8"/><path d="M355 95l42-40 42 40m26-30l42-40 42 40m26 30l42-40 42 40" fill="#f5d18b" stroke="#805b59" stroke-width="7"/>',
 aquarium:'<path d="M370 310V160q130-125 260 0v150z" fill="#49b8c5" stroke="#145b83" stroke-width="9"/><path d="M390 180q110-95 220 0" fill="none" stroke="#b8fff0" stroke-width="8"/><g fill="#ff9bd2"><path d="M420 225q30-30 60 0-30 28-60 0m60 0l20-18v36z"/><path d="M520 265q25-25 50 0-25 25-50 0m50 0l18-16v32z"/></g>',
 windmill:'<path d="M465 310l18-145h34l18 145z" fill="#e9c18a" stroke="#805d51" stroke-width="7"/><circle cx="500" cy="145" r="14" fill="#805d51"/><g fill="#f7e0b2" stroke="#805d51" stroke-width="6"><path d="M492 135l8-120 18 118z"/><path d="M510 145l120 8-118 18z"/><path d="M500 155l-8 120-18-118z"/><path d="M490 145l-120-8 118-18z"/></g>',
 arcade:'<path d="M390 310V120h220v190z" fill="#4b3f86" stroke="#282d65" stroke-width="9"/><path d="M415 150h170v95H415z" fill="#18284d" stroke="#ffb0a0" stroke-width="8"/><path d="M440 220l30-40 28 28 35-48 30 60" fill="none" stroke="#6af4dc" stroke-width="9"/><path d="M445 270h110" stroke="#ffd76c" stroke-width="8"/>',
 floating:'<path d="M350 190q70-100 140 0 70-100 140 0l-45 80H395z" fill="#87b9d2" stroke="#567ca5" stroke-width="7"/><path d="M420 250l-25 60m110-60l15 60m90-60l-5 60" stroke="#64c9d5" stroke-width="8" stroke-linecap="round"/><path d="M420 170h160v65H420z" fill="#9b8ed0"/><path d="M400 170l100-65 100 65z" fill="#f4d7a0"/>',
 bridge:'<path d="M330 245q170-210 340 0" fill="none" stroke="#f1c58a" stroke-width="17"/><path d="M330 245h340M385 220v90m230-90v90" stroke="#805449" stroke-width="9"/><path d="M350 255h300v45H350z" fill="#bd7952" stroke="#805449" stroke-width="7"/>',
 wizard:'<path d="M425 310V150l75-95 75 95v160z" fill="#69578f" stroke="#332e59" stroke-width="8"/><path d="M405 155l95-125 95 125z" fill="#b18bd2" stroke="#332e59" stroke-width="8"/><path d="M465 210h70v100h-70z" fill="#332e59"/><circle cx="500" cy="185" r="18" fill="#ffdc9a"/><path d="M620 130l10-25 10 25 25 10-25 10-10 25-10-25-25-10z" fill="#ffdc9a"/>',
 candy:'<path d="M420 310V165h160v145z" fill="#f6c2d8" stroke="#825b91" stroke-width="8"/><path d="M400 165q100-120 200 0z" fill="#ff8fc4" stroke="#825b91" stroke-width="8"/><path d="M455 220h90v90h-90z" fill="#a98ce0"/><path d="M470 220v90m30-90v90m30-90v90" stroke="#fff0a8" stroke-width="8"/><circle cx="500" cy="90" r="30" fill="#fff0a8" stroke="#825b91" stroke-width="7"/>'
 };
 const sceneSvg=t=>{
  let buildings="";for(let i=0;i<15;i++){const x=i*88-20,h=85+((i*47+t.name.length*13)%125),w=58+(i%3)*9,y=360-h;buildings+='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+(i%2?t.d:t.e)+'" stroke="'+t.c+'" stroke-opacity=".45" stroke-width="3"/><path d="M'+(x+12)+' '+(y+18)+'h9v13h-9zm22 0h9v13h-9zm-22 29h9v13h-9zm22 0h9v13h-9z" fill="'+t.c+'" opacity=".8"/></g>'}
  let stars="";for(let i=0;i<34;i++){const x=(i*173+47)%1200,y=(i*71+23)%270;stars+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%4===0?3:1.7)+'" fill="#fff8db" opacity=".6"/>'}
  let trees="";for(let i=0;i<12;i++){let x=i*108+8;trees+='<g transform="translate('+x+' 0)"><path d="M0 390v-45" stroke="'+t.e+'" stroke-width="9"/><circle cx="0" cy="340" r="'+(18+i%3*4)+'" fill="'+(i%2?t.d:t.a)+'" stroke="'+t.e+'" stroke-width="3"/></g>'}
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+t.b+'"/><stop offset="1" stop-color="'+t.a+'"/></linearGradient><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#101b36" stop-opacity="0"/><stop offset="1" stop-color="#101b36" stop-opacity=".42"/></linearGradient></defs><rect width="1200" height="700" fill="url(#sky)"/><circle cx="940" cy="125" r="68" fill="'+t.c+'" opacity=".88"/><circle cx="940" cy="125" r="91" fill="'+t.c+'" opacity=".12"/><g fill="#fff5dc" opacity=".45"><path d="M100 150q30-40 65 0 35-30 62 4H95z"/><path d="M760 220q25-34 55 0 35-28 58 4H745z"/></g>'+stars+'<path d="M0 355q150-95 310 0t300-4q180-105 330 0t260-2v150H0z" fill="'+t.d+'" opacity=".62"/><path d="M0 400q190-95 390 0t390-2q210-95 420 0v150H0z" fill="'+t.e+'" opacity=".52"/>'+buildings+'<g>'+shapes[t.kind]+'</g>'+trees+'<path d="M0 405q230-20 420 0t390 0q190-22 390 0v295H0z" fill="'+t.e+'"/><path d="M0 450q250-40 500 0t700 0" fill="none" stroke="'+t.c+'" stroke-opacity=".28" stroke-width="5"/><path d="M0 580q260-65 520 0t680 0" fill="none" stroke="'+t.a+'" stroke-opacity=".25" stroke-width="8"/><rect width="1200" height="700" fill="url(#fade)"/></svg>';
 };
 const all=old.map(x=>({id:x[0],name:x[1],color:x[2]})).concat(worlds.map(t=>({id:t.id,name:t.name,color:t.a})));
 const ids=all.map(t=>t.id);
 const get=()=>{try{const v=localStorage.getItem(key);return ids.includes(v)?v:"default"}catch(_){return"default"}};
 const apply=id=>{
  const v=ids.includes(id)?id:"default";document.body.dataset.theme=v;try{localStorage.setItem(key,v)}catch(_){}
  const w=worlds.find(x=>x.id===v),art=document.querySelector(".theme-atmosphere");
  if(art){art.style.backgroundImage=w?'url("data:image/svg+xml,'+encodeURIComponent(sceneSvg(w))+'")':"none";art.classList.toggle("world-active",!!w)}
  document.querySelectorAll("[data-theme-choice]").forEach(b=>{const on=b.dataset.themeChoice===v;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on))});
 };
 const render=()=>{
  const host=document.querySelector("[data-theme-catalog]");if(!host)return;
  const search=document.querySelector("[data-theme-search]"),count=document.querySelector("[data-theme-count]");
  const draw=()=>{const q=(search?.value||"").toLowerCase().trim(),items=all.filter(t=>t.name.toLowerCase().includes(q));host.innerHTML=items.map(t=>'<button type="button" data-theme-choice="'+t.id+'" style="--swatch:'+t.color+'" aria-pressed="false"><span class="swatch"></span><span>'+t.name+'</span></button>').join("");if(count)count.textContent=items.length+" themes";host.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.themeChoice)));apply(get())};
  search?.addEventListener("input",draw);draw();
 };
 document.addEventListener("DOMContentLoaded",()=>{
  const art=document.createElement("div");art.className="theme-atmosphere";art.setAttribute("aria-hidden","true");document.body.prepend(art);
  const css=document.createElement("style");css.textContent=worlds.map(t=>'body[data-theme="'+t.id+'"]{--page-bg:'+t.e+';--surface:'+t.e+';--text:#fff8e8;--muted:'+t.c+';--line:'+t.d+';--accent:'+t.a+'}').join("\n");document.head.append(css);
  apply(get());render();document.querySelectorAll("[data-theme-choice]:not([data-theme-catalog] [data-theme-choice])").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.themeChoice)));
 });
 window.GameSiteTheme={get,set:apply,count:ids.length};
})();