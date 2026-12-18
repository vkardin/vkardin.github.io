// The programs as colour: one band each on the hub, one tile each on product pages.
// Every band shows the program at work. The small demos are plain SVG and HTML, built here once per language.
export const colours={
  'video-glow':['#1a0d2e','#f6ecff'],leveler:['#06281c','#dcfff0'],snapt:['#3b2a8c','#f3f0ff'],'video-drift':['#0b3a3f','#dffbf8'],
  koly:['#121a33','#fff3d6'],porih:['#2463d8','#ffffff'],blackoutmode:['#f6c945','#1c1600'],tukk:['#c93f14','#fff3ec'],klokko:['#000000','#ffffff'],'uni-homebot':['#14264f','#e9f0ff']
};
// Product pages: the first screen, one bright band, a quieter band and the dark base.
export const schemes=Object.fromEntries(Object.entries({
  'video-glow':['#ff9a5a','#2a0c1c','#35164f','#0f0819'],leveler:['#2be59a','#03180f','#0c3d2b','#04150f'],snapt:['#cfc3ff','#1b1148','#241a5c','#100b26'],
  'video-drift':['#6fe6d8','#04211f','#12484e','#061a1d'],blackoutmode:['#2a2204','#f6c945','#3a3008','#120f04'],tukk:['#ffcf8c','#2a0d04','#4a1a0a','#170a06'],koly:['#ffc24a','#1d1400','#22305e','#0a0f20'],'uni-homebot':['#8ab4ff','#0a1733','#1d3670','#0a1328']
}).map(([id,[hi,hiF,alt,dark]])=>[id,{own:colours[id][0],'own-f':colours[id][1],hi,'hi-f':hiF,alt,dark}]));
export const full=new Set(['video-glow','video-drift','koly','uni-homebot']);
const copy={
  ru:{
    'video-glow':'Мягкий свет вокруг видео в цвет кадра',leveler:'Диалоги слышно, взрывы не оглушают',snapt:'Скриншот одной клавишей, стрелки сразу поверх','video-drift':'Видео в окошке поверх всего остального',
    koly:'Когда выключат и когда включат свет',porih:'Маршрут курьера до самой двери, с кодом домофона',blackoutmode:'Ноутбук доживает до конца отключения',tukk:'Встряхнул телефон, загорелся фонарик',klokko:'Спокойные часы, пока телефон заряжается','uni-homebot':'Домашний сервер отвечает в Telegram',
    soon:'Первая версия для Android на подходе',code:'Код на GitHub',before:'было',after:'стало',until:'до включения света',h:'ч',m:'мин',left:'3 ч 40 мин',leftSub:'хватит ноутбуку',door:'подъезд 2, этаж 5',lightOn:'свет будет',stop:'Вы на месте',
    q1:'как там сервер?',a1:'Всё работает. Диск занят на 61%, температура 47°',q2:'поставь Jellyfin',noteGlow:'цвет берётся из кадра',noteTukk:'нажмите на телефон',noteKlokko:'сейчас у вас столько',torch:'Включить или выключить фонарик'},
  uk:{
    'video-glow':'М’яке світло навколо відео в колір кадру',leveler:'Діалоги чути, вибухи не глушать',snapt:'Скриншот однією клавішею, стрілки одразу поверх','video-drift':'Відео у віконці поверх усього іншого',
    koly:'Коли вимкнуть і коли ввімкнуть світло',porih:'Маршрут кур’єра до самих дверей, з кодом домофона',blackoutmode:'Ноутбук доживає до кінця відключення',tukk:'Струснув телефон, засвітився ліхтарик',klokko:'Спокійний годинник, поки телефон заряджається','uni-homebot':'Домашній сервер відповідає в Telegram',
    soon:'Перша версія для Android на підході',code:'Код на GitHub',before:'було',after:'стало',until:'до ввімкнення світла',h:'год',m:'хв',left:'3 год 40 хв',leftSub:'вистачить ноутбуку',door:'під’їзд 2, поверх 5',lightOn:'світло буде',stop:'Ви на місці',
    q1:'як там сервер?',a1:'Усе працює. Диск зайнято на 61%, температура 47°',q2:'постав Jellyfin',noteGlow:'колір береться з кадру',noteTukk:'натисніть на телефон',noteKlokko:'зараз у вас стільки',torch:'Увімкнути або вимкнути ліхтарик'},
  en:{
    'video-glow':'Soft light around the video, in the colours of the picture',leveler:'You hear the dialogue, explosions don’t blast',snapt:'A screenshot in one key, arrows right on top','video-drift':'Video in a small window above everything else',
    koly:'When the power goes off, and when it is back',porih:'A courier’s route right to the door, with the intercom code',blackoutmode:'Your laptop lasts until the power is back',tukk:'Shake the phone, the flashlight is on',klokko:'A calm clock while your phone charges','uni-homebot':'Your home server answers in Telegram',
    soon:'The first Android version is on its way',code:'Code on GitHub',before:'before',after:'after',until:'until the power is back',h:'h',m:'min',left:'3 h 40 min',leftSub:'left on the laptop',door:'entrance 2, floor 5',lightOn:'power on',stop:'You are here',
    q1:'how is the server?',a1:'All good. The disk is 61% full, 47° inside',q2:'install Jellyfin',noteGlow:'the colour comes from the frame',noteTukk:'tap the phone',noteKlokko:'your time right now',torch:'Turn the flashlight on or off'}
};
let n=0;
const scene=()=>{const id='sky'+(++n);return `<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1e5c"/><stop offset=".55" stop-color="#c2487a"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/><circle cx="222" cy="84" r="22" fill="#ffe3a8"/><path d="M0 138 58 84l34 30 46-54 62 66 40-26 80 52v48H0Z" fill="#3a1c52"/><path d="M0 158 70 128l60 24 70-30 120 38v20H0Z" fill="#1d0f33"/></svg>`;};
const rnd=i=>Math.abs(Math.sin(i*12.9898)*43758.5453)%1;
const wave=(f,cls)=>`<svg class="wave ${cls}" viewBox="0 0 320 80">${Array.from({length:46},(_,i)=>{const h=Math.round(f(i));return `<rect x="${i*7}" y="${40-h/2}" width="4" height="${h}" rx="2"/>`;}).join('')}</svg>`;
const ticks=Array.from({length:60},(_,i)=>`<rect x="99" y="${i%5?10:8}" width="2" height="${i%5?6:13}" rx="1" opacity="${i%5?.4:1}" transform="rotate(${i*6} 100 100)"/>`).join('');
const demos={
  'video-glow':t=>`<div class="d-glow"><div class="halo">${scene()}</div><div class="vid">${scene()}<i class="play"></i></div></div><span class="scribble">${t.noteGlow}</span>`,
  leveler:t=>`<div class="d-lev"><small>${t.before}</small>${wave(i=>(i>28&&i<36)?58+rnd(i)*18:4+rnd(i)*10,'raw')}<small>${t.after}</small>${wave(i=>24+rnd(i)*16,'even')}</div>`,
  snapt:()=>`<div class="d-snap">${scene()}<div class="sel"><b>640 × 360</b><svg viewBox="0 0 160 90" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M24 72C60 66 92 50 122 24M104 22l20 2-4 20"/></svg></div></div>`,
  'video-drift':()=>`<div class="d-drift"><div class="doc">${'<i></i>'.repeat(6)}</div><div class="pip">${scene()}<span></span></div></div>`,
  koly:t=>`<div class="d-koly"><small>${t.until}</small><strong>2<em>${t.h}</em> 14<em>${t.m}</em></strong><div class="strip"><i style="left:25%;width:29%"><b>7 ${t.h}</b></i><i style="left:63%;width:16%"><b>4 ${t.h}</b></i><u></u></div><div class="hrs"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>`,
  porih:t=>`<div class="d-porih"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><g class="blocks"><path d="M-10 20h74v48h-74zM92 8h66v60H92zM186 -6h58v46h-58zM272 14h70v54h-70zM14 98h50v42H14zM92 98h66v62H92zM-10 168h74v50h-74zM186 152h60v60h-60zM272 98h60v50h-60z"/></g><path class="way" d="M78 -10V80h94h86v62"/><circle cx="78" cy="80" r="8"/><circle cx="258" cy="142" r="11"/></svg><div class="door"><small>${t.stop}</small><strong>47К2580</strong><span>${t.door}, ${t.lightOn}</span></div></div>`,
  blackoutmode:t=>`<div class="d-bat"><div class="bat"><i></i></div><p><strong>${t.left}</strong><small>${t.leftSub}</small></p></div>`,
  tukk:t=>`<button type="button" class="d-tukk" aria-pressed="true" aria-label="${t.torch}"><svg viewBox="0 0 260 180"><path class="beam" d="M112 66 252 4v172L112 106Z"/><g class="ph" transform="rotate(-14 80 92)"><rect x="46" y="24" width="72" height="138" rx="13"/><circle class="bulb" cx="100" cy="42" r="7"/><circle class="lens" cx="66" cy="42" r="9"/></g><path class="shake" d="M22 60c-8 18-8 42 0 62M9 50c-11 26-11 56 0 82"/></svg></button><span class="scribble">${t.noteTukk}</span>`,
  klokko:t=>`<div class="d-clk"><svg viewBox="0 0 200 200" fill="currentColor">${ticks}<g stroke="currentColor" stroke-linecap="round"><path data-hand="h" d="M100 100V52" stroke-width="7" transform="rotate(1 100 100)"/><path data-hand="m" d="M100 100V28" stroke-width="4.5" transform="rotate(54 100 100)"/></g><path data-hand="s" d="M100 116V24" stroke="#ff7a4d" stroke-width="2.5" stroke-linecap="round" transform="rotate(212 100 100)"/><circle cx="100" cy="100" r="5" fill="#ff7a4d"/></svg></div><span class="scribble" data-live hidden>${t.noteKlokko}</span>`,
  'uni-homebot':t=>`<div class="d-uni"><p class="me">${t.q1}</p><p>${t.a1}</p><p class="me">${t.q2}</p></div>`
};
const site=(id,lang)=>id==='porih'?'https://github.com/vkardin/porih':`https://vkardin.github.io/${id}/`;
export function bands(names,gets,lang){
  const t=copy[lang];let side=0;
  const one=id=>{
    const [bg,fg]=colours[id],wide=full.has(id),flip=wide&&side++%2;
    const links=id==='porih'?`<a href="https://github.com/vkardin/porih" rel="noopener">${t.code}</a>`:gets[id].map(([label,href])=>`<a href="${href}" rel="noopener">${label}</a>`).join('');
    return `<article class="band${wide?' wide':''}${flip?' flip':''}" id="${id}" style="--bg:${bg};--fg:${fg}"><div class="band-text"><h2><a href="${site(id,lang)}">${names[id]}</a></h2><p>${t[id]}</p>${id==='porih'?`<p class="soon-note">${t.soon}</p>`:''}<div class="band-links">${links}</div></div><div class="band-demo demo-${id}">${demos[id](t)}</div></article>`;
  };
  return Object.keys(names).map(one).join('\n');
}
export function tiles(names,lang,self){
  return Object.keys(names).filter(id=>id!==self).map(id=>`<a class="tile-link" href="${site(id,lang)}" style="--bg:${colours[id][0]};--fg:${colours[id][1]}"><b>${names[id]}</b><span>${copy[lang][id]}</span></a>`).join('');
}
