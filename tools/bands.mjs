// The programs as colour: one band each on the hub, one tile each on product pages.
// Every band shows the program at work. The small demos are plain SVG and HTML, built here once per language.
export const colours={
  'video-glow':['#1a0d2e','#f6ecff'],leveler:['#06281c','#dcfff0'],snapt:['#3b2a8c','#f3f0ff'],'video-drift':['#0b3a3f','#dffbf8'],
  koly:['#121a33','#fff3d6'],porih:['#2463d8','#ffffff'],blackoutmode:['#f6c945','#1c1600'],tukk:['#c93f14','#fff3ec'],klokko:['#000000','#ffffff'],'uni-homebot':['#14264f','#e9f0ff']
};
// Product pages: the first screen, one bright band, a quieter band and the dark base.
export const schemes=Object.fromEntries(Object.entries({
  'video-glow':['#ff9a5a','#2a0c1c','#35164f','#0f0819'],leveler:['#2be59a','#03180f','#0c3d2b','#04150f'],snapt:['#cfc3ff','#1b1148','#241a5c','#100b26'],
  'video-drift':['#6fe6d8','#04211f','#12484e','#061a1d'],blackoutmode:['#2a2204','#f6c945','#3a3008','#120f04'],porih:['#ffffff','#0d2f70','#163a80','#081630'],tukk:['#ffcf8c','#2a0d04','#4a1a0a','#170a06'],koly:['#ffc24a','#1d1400','#22305e','#0a0f20'],'uni-homebot':['#8ab4ff','#0a1733','#1d3670','#0a1328']
}).map(([id,[hi,hiF,alt,dark]])=>[id,{own:colours[id][0],'own-f':colours[id][1],hi,'hi-f':hiF,alt,dark}]));
export const full=new Set(['video-glow','video-drift','koly','uni-homebot']);
export const copy={
  ru:{
    levelName:'Выровнять звук',now:'время',untilOff:'до отключения',on:'Свет есть',off:'Света нет',sample:'пример графика',noteKoly:'подвиньте время',noteSnapt:'выделите что-нибудь мышкой',noteDrift:'окошко можно двигать',play:'Запустить видео',save:'Режим «Без света»',back:'Свет дадут 19:00',jump:'Все программы',
    'video-glow':'Мягкий свет вокруг видео в цвет кадра',leveler:'Диалоги слышно, взрывы не оглушают',snapt:'Скриншот одной клавишей, стрелки сразу поверх','video-drift':'Видео в окошке поверх всего остального',
    koly:'Когда выключат и когда включат свет',porih:'Маршрут курьера до самой двери, с кодом домофона',blackoutmode:'Ноутбук доживает до конца отключения',tukk:'Встряхнул телефон, загорелся фонарик',klokko:'Спокойные часы, пока телефон заряжается','uni-homebot':'Домашний сервер отвечает в Telegram',
    before:'было',after:'стало',until:'до включения света',h:'ч',m:'мин',leftSub:'хватит ноутбуку',door:'подъезд 2, этаж 5',lightOn:'свет будет',stop:'Вы на месте',
    q1:'как там сервер?',a1:'Всё работает. Диск занят на 61%, температура 47°',q2:'поставь Jellyfin',noteGlow:'цвет берётся из кадра',noteTukk:'нажмите на телефон',noteKlokko:'сейчас у вас столько',torch:'Включить или выключить фонарик'},
  uk:{
    levelName:'Вирівняти звук',now:'час',untilOff:'до відключення',on:'Світло є',off:'Світла немає',sample:'приклад графіка',noteKoly:'посуньте час',noteSnapt:'виділіть щось мишкою',noteDrift:'віконце можна рухати',play:'Запустити відео',save:'Режим «Без світла»',back:'Світло дадуть о 19:00',jump:'Усі програми',
    'video-glow':'М’яке світло навколо відео в колір кадру',leveler:'Діалоги чути, вибухи не глушать',snapt:'Скриншот однією клавішею, стрілки одразу поверх','video-drift':'Відео у віконці поверх усього іншого',
    koly:'Коли вимкнуть і коли ввімкнуть світло',porih:'Маршрут кур’єра до самих дверей, з кодом домофона',blackoutmode:'Ноутбук доживає до кінця відключення',tukk:'Струснув телефон, засвітився ліхтарик',klokko:'Спокійний годинник, поки телефон заряджається','uni-homebot':'Домашній сервер відповідає в Telegram',
    before:'було',after:'стало',until:'до ввімкнення світла',h:'год',m:'хв',leftSub:'вистачить ноутбуку',door:'під’їзд 2, поверх 5',lightOn:'світло буде',stop:'Ви на місці',
    q1:'як там сервер?',a1:'Усе працює. Диск зайнято на 61%, температура 47°',q2:'постав Jellyfin',noteGlow:'колір береться з кадру',noteTukk:'натисніть на телефон',noteKlokko:'зараз у вас стільки',torch:'Увімкнути або вимкнути ліхтарик'},
  en:{
    levelName:'Even out the sound',now:'time',untilOff:'until it goes off',on:'Power is on',off:'Power is off',sample:'a sample schedule',noteKoly:'drag the time',noteSnapt:'select something with the mouse',noteDrift:'you can drag the window',play:'Play the video',save:'No-power mode',back:'Power back at 19:00',jump:'All programs',
    'video-glow':'Soft light around the video, in the colours of the picture',leveler:'You hear the dialogue, explosions don’t blast',snapt:'A screenshot in one key, arrows right on top','video-drift':'Video in a small window above everything else',
    koly:'When the power goes off, and when it is back',porih:'A courier’s route right to the door, with the intercom code',blackoutmode:'Your laptop lasts until the power is back',tukk:'Shake the phone, the flashlight is on',klokko:'A calm clock while your phone charges','uni-homebot':'Your home server answers in Telegram',
    before:'before',after:'after',until:'until the power is back',h:'h',m:'min',leftSub:'left on the laptop',door:'entrance 2, floor 5',lightOn:'power on',stop:'You are here',
    q1:'how is the server?',a1:'All good. The disk is 61% full, 47° inside',q2:'install Jellyfin',noteGlow:'the colour comes from the frame',noteTukk:'tap the phone',noteKlokko:'your time right now',torch:'Turn the flashlight on or off'}
};
let n=0;
const scene=()=>{const id='sky'+(++n);return `<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1e5c"/><stop offset=".55" stop-color="#c2487a"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/><circle cx="222" cy="84" r="22" fill="#ffe3a8"/><path d="M0 138 58 84l34 30 46-54 62 66 40-26 80 52v48H0Z" fill="#3a1c52"/><path d="M0 158 70 128l60 24 70-30 120 38v20H0Z" fill="#1d0f33"/></svg>`;};
// A night city for Snapt and a sea for Video Drift, so the three video programs don't share one picture.
const city=()=>{const w=[[0,34,70],[36,26,104],[64,40,62],[106,24,126],[132,44,84],[178,28,112],[208,38,72],[248,26,132],[276,44,90]];
  return `<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#241a6b"/><path d="M0 96h320v84H0Z" fill="#4b2f9e"/><circle cx="44" cy="46" r="17" fill="#ffe3a8"/>${w.map(([x,b,h],i)=>`<path d="M${x} ${180-h}h${b}v${h}h-${b}Z" fill="${i%2?'#140d3d':'#1c1350'}"/>`+Array.from({length:Math.floor((h-12)/13)*3},(_,k)=>rnd(i*31+k)>.52?`<path d="M${x+5+(k%3)*(b-10)/3} ${188-h+Math.floor(k/3)*13}h${((b-10)/3-3).toFixed(1)}v6h-${((b-10)/3-3).toFixed(1)}Z" fill="${rnd(k+i)>.4?'#ffc76b':'#ff7fa8'}"/>`:'').join('')).join('')}</svg>`;};
const sea=()=>`<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#8fd8e8"/><circle cx="236" cy="52" r="20" fill="#fff4c9"/><path d="M0 96h320v84H0Z" fill="#1c7f9c"/><path d="M0 122q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v58H0Z" fill="#14637f"/><path d="M0 150q26-10 52 0t52 0 52 0 52 0 52 0 60 0v30H0Z" fill="#0d4a63"/><path d="M96 110h64l-12 18h-42Z" fill="#fff"/><path d="M126 104V46l-30 58ZM132 104V58l26 46Z" fill="#ff7a4d"/></svg>`;
const rnd=i=>Math.abs(Math.sin(i*12.9898)*43758.5453)%1;
// Quiet talk with one blast in the middle: pale bars are the original, bright ones are what Leveler lets through.
const loud=Array.from({length:60},(_,i)=>(i>33&&i<44)?.72+rnd(i)*.28:i%9===8?.03:.08+rnd(i)*.16);
const levels=()=>`<svg class="wave" viewBox="0 0 480 120" preserveAspectRatio="none" aria-hidden="true">${['raw','even'].map(c=>`<g class="${c}">${loud.map((v,i)=>`<rect x="${i*8+1.5}" y="0" width="5" height="120" data-v="${v.toFixed(3)}" style="transform:scaleY(${(c==='raw'?v:v*.35+.65*(v<.05?v:.4+(v-.25)*.22)).toFixed(3)})"/>`).join('')}</g>`).join('')}</svg>`;
const ticks=Array.from({length:60},(_,i)=>`<rect x="99" y="${i%5?10:8}" width="2" height="${i%5?6:13}" rx="1" opacity="${i%5?.4:1}" transform="rotate(${i*6} 100 100)"/>`).join('');
export const demos={
  'video-glow':t=>`<div class="d-glow"><div class="halo">${scene()}</div><div class="vid">${scene()}<button type="button" class="play" aria-pressed="false" aria-label="${t.play}"></button></div></div><span class="scribble">${t.noteGlow}</span>`,
  leveler:t=>`<div class="d-lev"><p><label for="even">${t.levelName}</label><output for="even">65%</output></p>${levels()}<input id="even" type="range" min="0" max="100" value="65"></div>`,
  snapt:t=>`<div class="d-snap">${city()}<div class="sel"><b>640 × 360</b><svg viewBox="0 0 160 90" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M24 72C60 66 92 50 122 24M104 22l20 2-4 20"/></svg></div></div><span class="scribble mouse">${t.noteSnapt}</span>`,
  'video-drift':t=>`<div class="d-drift"><div class="doc">${'<i></i>'.repeat(9)}</div><div class="pip">${sea()}<span></span></div></div><span class="scribble">${t.noteDrift}</span>`,
  koly:t=>`<div class="d-koly" data-until-on="${t.until}" data-until-off="${t.untilOff}" data-on="${t.on}" data-off="${t.off}"><div class="lamp"><svg viewBox="0 0 110 96" aria-hidden="true"><ellipse class="halo" cx="55" cy="48" rx="46" ry="34"/><path class="arc" d="M81.7 19.2A36 36 0 1 0 81.7 76.8"/><path class="wire" d="M37 48H74"/><path class="hot" d="M37 48H74"/></svg><div><b class="st">${t.off}</b><strong><span class="hh">2</span><em>${t.h}</em> <span class="mm">14</span><em>${t.m}</em></strong><small>${t.until}</small></div></div><div class="day"><i style="left:25%;width:29.17%"></i><i style="left:62.5%;width:16.67%"></i><input type="range" min="0" max="1439" value="646" aria-label="${t.now}"></div><div class="hrs"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div><span class="scribble">${t.noteKoly}</span><small class="sample">${t.sample}</small>`,
  porih:t=>`<div class="d-porih"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><g class="blocks"><path d="M-10 20h74v48h-74zM92 8h66v60H92zM186 -6h58v46h-58zM272 14h70v54h-70zM14 98h50v42H14zM92 98h66v62H92zM-10 168h74v50h-74zM186 152h60v60h-60zM272 98h60v50h-60z"/></g><path class="way" d="M78 -10V80h94h86v62"/><circle cx="78" cy="80" r="8"/><circle cx="258" cy="142" r="11"/></svg><div class="door"><small>${t.stop}</small><strong>47К2580</strong><span>${t.door}, ${t.lightOn}</span></div></div>`,
  blackoutmode:t=>{const face=c=>`<div class="face ${c}"${c==='lit'?'':' aria-hidden="true"'}><strong><span data-on>3 ${t.h} 21 ${t.m}</span><span data-off>1 ${t.h} 14 ${t.m}</span></strong><small>${t.leftSub}</small><u style="left:25.7%">18:00</u><u style="left:71%">20:00</u><em>${t.back}</em></div>`;return `<div class="d-bat" data-saving="on">${face('gone')}${face('lit')}<button type="button" role="switch" aria-checked="true"><i></i>${t.save}</button></div>`;},
  tukk:t=>`<button type="button" class="d-tukk" aria-pressed="true" aria-label="${t.torch}"><svg viewBox="0 0 260 180"><path class="beam" d="M112 66 252 4v172L112 106Z"/><g class="ph" transform="rotate(-14 80 92)"><rect x="46" y="24" width="72" height="138" rx="13"/><circle class="bulb" cx="100" cy="42" r="7"/><circle class="lens" cx="66" cy="42" r="9"/></g><path class="shake" d="M22 60c-8 18-8 42 0 62M9 50c-11 26-11 56 0 82"/></svg></button><span class="scribble">${t.noteTukk}</span>`,
  klokko:t=>`<div class="d-clk"><svg viewBox="0 0 200 200" fill="currentColor">${ticks}<g stroke="currentColor" stroke-linecap="round"><path data-hand="h" d="M100 100V52" stroke-width="7" transform="rotate(1 100 100)"/><path data-hand="m" d="M100 100V28" stroke-width="4.5" transform="rotate(54 100 100)"/></g><path data-hand="s" d="M100 116V24" stroke="#ff7a4d" stroke-width="2.5" stroke-linecap="round" transform="rotate(212 100 100)"/><circle cx="100" cy="100" r="5" fill="#ff7a4d"/></svg></div><span class="scribble" data-live hidden>${t.noteKlokko}</span>`,
  'uni-homebot':t=>`<div class="d-uni"><p class="me">${t.q1}</p><p>${t.a1}</p><p class="me">${t.q2}</p></div>`
};
// One sign per program for the row of colours on the first screen.
const signs={
  'video-glow':'<path d="M14 16h20v16H14z" fill="currentColor"/><path d="M24 5v4M24 39v4M5 24h4M39 24h4M10 10l3 3M38 10l-3 3M10 38l3-3M38 38l-3-3"/>',
  leveler:'<path d="M7 21v6M14 17v14M21 8v32M28 17v14M35 14v20M42 21v6"/>',
  snapt:'<path d="M6 15V6h9M33 6h9v9M42 33v9h-9M15 42H6v-9M16 32l15-15M20 16h12v12"/>',
  'video-drift':'<path d="M42 20V8H6v28h12"/><path d="M24 26h18v14H24z" fill="currentColor"/>',
  koly:'<path d="M35 10.5A17 17 0 1 0 35 37.5M15 24h16"/>',
  porih:'<path d="M14 38V18a10 10 0 0 1 20 0v20M6 39h36"/>',
  blackoutmode:'<path d="M5 14h32v20H5zM42 21v6"/><path d="M10 19h15v10H10z" fill="currentColor"/>',
  tukk:'<path d="M6 17h13v14H6zM19 17l8-6v26l-8-6M34 24h9M33 13l7-5M33 35l7 5"/>',
  klokko:'<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5"/>',
  'uni-homebot':'<path d="M6 8h36v24H22l-9 8v-8H6zM15 20h.01M24 20h.01M33 20h.01"/>'
};
export const shelf=(names,lang)=>`<nav class="shelf" aria-label="${copy[lang].jump}">${Object.keys(names).map(id=>`<a href="#${id}" style="--bg:${colours[id][0]};--fg:${colours[id][1]}"><svg viewBox="0 0 48 48" aria-hidden="true">${signs[id]}</svg><span>${names[id]}</span></a>`).join('')}</nav>`;
const site=(id,lang)=>`https://vkardin.github.io/${id}/`;
export function bands(names,gets,lang){
  const t=copy[lang];let side=0;
  const one=id=>{
    const [bg,fg]=colours[id],wide=full.has(id),flip=wide&&side++%2;
    const links=gets[id].map(([label,href])=>`<a href="${href}" rel="noopener">${label}</a>`).join('');
    return `<article class="band${wide?' wide':''}${flip?' flip':''}" id="${id}" style="--bg:${bg};--fg:${fg}"><div class="band-text"><h2><a href="${site(id,lang)}">${names[id]}</a></h2><p>${t[id]}</p><div class="band-links">${links}</div></div><div class="band-demo demo-${id}">${demos[id](t)}</div></article>`;
  };
  return Object.keys(names).map(one).join('\n');
}
export function tiles(names,lang,self){
  return Object.keys(names).filter(id=>id!==self).map(id=>`<a class="tile-link" href="${site(id,lang)}" style="--bg:${colours[id][0]};--fg:${colours[id][1]}"><b>${names[id]}</b><span>${copy[lang][id]}</span></a>`).join('');
}
