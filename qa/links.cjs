const { chromium } = require('playwright')
const B='https://itrapidsupport.github.io/alphaco-preview/'
;(async()=>{const b=await chromium.launch();const p=await b.newPage();const seen=new Set(),hrefs=new Set();const routes=require('../dist/routes.json');const bad=[]
for(const r of routes){const u=B+(r==='/'?'':r.slice(1)+'/');const resp=await p.goto(u,{waitUntil:'networkidle'});
 const ls=await p.$$eval('a[href]',as=>as.map(a=>a.href)); ls.forEach(h=>hrefs.add(h))
 const broken=await p.$$eval('img',is=>is.filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.currentSrc||i.src)); if(broken.length) bad.push([r,'img',broken])}
for(const h of hrefs){ if(h.startsWith('tel:')||h.startsWith('mailto:')){console.log('contact',h);continue}
 const clean=h.split('#')[0]; if(seen.has(clean))continue; seen.add(clean)
 try{const res=await p.request.get(clean,{maxRedirects:5}); if(res.status()>=400) bad.push([clean,res.status()]); else console.log(res.status(),clean)}catch(e){bad.push([clean,String(e).slice(0,80)])}}
console.log('BAD',JSON.stringify(bad));await b.close()})()
