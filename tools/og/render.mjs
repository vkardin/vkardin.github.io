// Pictures drawn from the living scenes of the site, so they never drift apart from it:
//   node tools/og/render.mjs                 link previews, media/og/<program>-<lang>.png, 1200×630
//   node tools/og/render.mjs banners ../     README banners, ../<repo>/.github/assets/banner-<lang>.png, 2560×800
// Needs Playwright with Chromium (not part of npm ci); CHROMIUM_PATH picks another browser.
import {readFileSync,existsSync,mkdirSync} from 'node:fs';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {colours,copy,demos,shelf} from '../bands.mjs';
const {chromium}=createRequire(path.join(process.cwd(),'x.js'))('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const read=f=>JSON.parse(readFileSync(path.join(root,f),'utf8'));
const programs=read('tools/readme/programs.json').programs,titles=read('tools/seo-copy.json');
const [mode='og',base]=process.argv.slice(2),banner=mode==='banners';
const [W,H]=banner?[1280,400]:[1200,630];
const ids=Object.keys(colours),names=Object.fromEntries(ids.map(id=>[id,programs[id].name]));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const css=`body.colour{font-family:Onest,sans-serif}.pic.band{display:grid;grid-template-columns:47% 53%;width:${W}px;height:${H}px;overflow:hidden}
.pic .words{display:flex;flex-direction:column;justify-content:center;padding:0 24px 0 64px;min-width:0}
.pic h1{margin:0;font:750 ${banner?84:88}px/1 var(--family-display);letter-spacing:-.045em;white-space:nowrap}
.pic h1.long{font-size:${banner?72:74}px}.pic .words p{margin:20px 0 0;font-size:${banner?28:32}px;line-height:1.3;max-width:15em}
.pic .band-demo{position:relative;width:auto;height:${H}px;max-height:none!important;min-height:0;aspect-ratio:auto!important;min-width:0;overflow:hidden}
.pic :is(.scribble,.sample,.day input,.d-bat button){display:none!important}
.pic .day::after{content:"";position:absolute;left:44.9%;top:-9px;width:6px;height:64px;border-radius:3px;background:#fff}
.pic [data-hand=h]{transform:rotate(-55deg);transform-origin:100px 100px}
.hubpic{display:flex;flex-direction:column;justify-content:space-between;width:1200px;height:630px;background:#09090b;color:#f3f2ef}
.hubpic h1{margin:70px 64px 0!important;font:750 80px/1.04 var(--family-display);letter-spacing:-.045em}
.hubpic .shelf{grid-template-columns:repeat(5,1fr)!important;margin:0}
.hubpic .shelf a{height:112px;padding:0 20px;flex-direction:row;align-items:center;justify-content:flex-start;gap:14px;font-size:21px}.hubpic .shelf svg{width:38px;flex:none}`;
const picture=(id,l)=>{const [bg,fg]=colours[id],p=programs[id];
  return `<div class="bands"><div class="band pic" style="--bg:${bg};--fg:${fg}"><div class="words"><h1 class="${p.name.length>11?'long':''}">${esc(p.name)}</h1><p>${esc(p.tag[l])}</p></div><div class="band-demo demo-${id}">${demos[id](copy[l])}</div></div></div>`;};
let body='';
const types={css:'text/css',woff2:'font/woff2',svg:'image/svg+xml'};
const server=createServer((q,r)=>{
  const u=decodeURIComponent(q.url.split('?')[0]);
  if(u==='/'){r.setHeader('Content-Type','text/html; charset=utf-8');r.end(body);return;}
  const f=path.join(root,u);
  if(!f.startsWith(root+path.sep)||!existsSync(f)){r.writeHead(404).end();return;}
  r.setHeader('Content-Type',types[f.split('.').pop()]||'application/octet-stream');r.end(readFileSync(f));
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:W,height:H},deviceScaleFactor:banner?2:1,colorScheme:'dark'});
let count=0;
const shoot=async(html,file)=>{
  body=`<!doctype html><html data-theme="dark"><head><meta charset="utf-8"><link rel="stylesheet" href="/family.css"><link rel="stylesheet" href="/bands.css"><style>${css}</style></head><body class="colour">${html}</body></html>`;
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(150);
  mkdirSync(path.dirname(file),{recursive:true});await page.screenshot({path:file});count++;
};
for(const l of ['en','ru','uk']){
  for(const id of ids){
    if(!banner)await shoot(picture(id,l),path.join(root,`media/og/${id}-${l}.png`));
    else if(existsSync(path.resolve(base,id)))await shoot(picture(id,l),path.resolve(base,id,`.github/assets/banner-${l}.png`));
  }
  if(!banner)await shoot(`<div class="hubpic"><h1>${esc(titles.hub[l][1]).replace('. ','. <br>')}</h1>${shelf(names,l)}</div>`,path.join(root,`media/og/hub-${l}.png`));
}
await browser.close();server.close();console.log('rendered',count);
