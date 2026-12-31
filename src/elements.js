export const EL={
 br:{n:'Braise',c:['#d8432b','#6e1a1e','#ffc27a','#3a2226','#ff8a2b'],f:['se','gi']},
 ma:{n:'Marée',c:['#2a8fc9','#144a86','#c9f1ec','#e6dcc2','#5ff0ff'],f:['br','ro']},
 se:{n:'Sève',c:['#5fa83a','#2c6134','#e8e6a0','#7a5232','#c6ff5a'],f:['ma','au']},
 or:{n:'Orage',c:['#f2b51d','#5b3a8c','#fff1b8','#2e2a4a','#fff34d'],f:['ma','ve']},
 gi:{n:'Givre',c:['#8fd0ec','#4a86c4','#f7fdff','#b9e6ff','#b8f6ff'],f:['se','ve']},
 ro:{n:'Roc',c:['#a67a52','#5c4334','#dcc29a','#4b403c','#ffb14a'],f:['or','br']},
 nu:{n:'Nuit',c:['#4b3a78','#211a3d','#8d79b8','#17142a','#c04dff'],f:['ar','au']},
 au:{n:'Aube',c:['#f6dc94','#d99a3a','#fffaf0','#fff3d0','#ffe98a'],f:['nu','gi']},
 ar:{n:'Arcane',c:['#c84fb4','#5b2a8f','#f8c8e8','#f0d8ff','#ff7af0'],f:['or','ro']},
 ve:{n:'Vent',c:['#7fd8c0','#3a8f93','#f3fff4','#e9f3e0','#c9fff0'],f:['ar','nu']},
};
export const ELS=Object.keys(EL);
export const mult=(a,defs)=>{let m=1;for(const d of defs){if(EL[a].f.includes(d))m*=1.5;else if(EL[d].f.includes(a)||a===d)m*=.75}return Math.max(.6,Math.min(2,m))};
