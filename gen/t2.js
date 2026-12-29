/* photo and text helper for page building */
window.TRI=async function(max){
var H=location.hostname.replace('www.','');
var pg=[location.href.split('#')[0]].concat([...document.querySelectorAll('a[href]')].map(a=>a.href.split('#')[0]).filter(u=>{try{return new URL(u).hostname.replace('www.','')==H&&!/\.(pdf|jpe?g|png|webp)$/i.test(u)}catch(e){return false}})).filter((v,i,a)=>a.indexOf(v)==i).slice(0,max||16);
var bt=document.body.innerText,q=s=>document.querySelector(s);
var meta={gen:(q('meta[name=generator]')||{}).content,desc:!!q('meta[name=description]'),vp:!!q('meta[name=viewport]'),h1:document.querySelectorAll('h1').length,tel:document.querySelectorAll('a[href^=tel]').length,forms:document.forms.length,yr:(bt.match(/(©|copyright)[^\n]{0,60}/i)||[''])[0],cred:(document.body.innerHTML.match(/(web ?site|web design|designed|powered|developed|marketing)[^<]{0,15}by[^<]{0,40}/i)||[''])[0],sc:[...document.scripts].map(s=>s.src).filter(Boolean).map(s=>new URL(s).hostname).filter((v,i,a)=>a.indexOf(v)==i).join(',')};
var imgs=new Map(),ph=new Set(),em=new Set();window.TX={};
await Promise.all(pg.map(async p=>{try{var t=await(await fetch(p)).text();
(t.match(/\(?\d{3}\)?[\s.-]{1,2}\d{3}[\s.-]\d{4}/g)||[]).forEach(x=>ph.add(x));(t.match(/[\w.+-]+@[\w-]+\.[a-z]{2,4}\b/gi)||[]).forEach(x=>em.add(x));
var d=new DOMParser().parseFromString(t,'text/html');d.querySelectorAll('script,style,noscript').forEach(e=>e.remove());TX[p.replace(location.origin,'')]=d.body.textContent.replace(/\s+/g,' ');
(t.replace(/\\u002F/g,'/').replace(/\\\//g,'/').match(/(?:https?:)?[^"'\s(),=]+?\.(?:jpe?g|png|webp|gif)/gi)||[]).concat(t.match(/https?:\/\/(?:images|static1)\.squarespace-cdn\.com\/content\/v1\/[^"'\s?]+/g)||[]).forEach(u=>{try{u=new URL(u,p).href}catch(e){return}var k=u.replace(/\/v1\/(fill|fit|crop).*$/,'').replace(/\/:\/.*$/,'').replace(/-\d+x\d+(?=\.\w+$)/,'');if(!/logo|icon|favicon|badge|bbb|angi|google|star|gravatar|blank|spacer|pixel|\/thumbs\//i.test(u)&&!imgs.has(k))imgs.set(k,k)})}catch(e){}}));
window.LL=[...imgs.values()];
return JSON.stringify({meta,pg:Object.keys(TX).join(' '),ph:[...ph].slice(0,5),em:[...em].slice(0,5),n:LL.length,s:LL.slice(0,25).map(u=>u.split('/').slice(-2).join('/').slice(0,32)).join(' '),home:bt.replace(/\s+/g,' ').slice(0,350)})};
window.GRID=async function(sfx,min,cols){sfx=sfx||'';min=min||400;cols=cols||9;
var r=await Promise.all(LL.map(x=>new Promise(res=>{var i=new Image();i.onload=()=>res([i.naturalWidth,i.naturalHeight]);i.onerror=()=>res([0,0]);setTimeout(()=>res([0,0]),15000);i.src=x+sfx})));
window.GG=LL.map((u,i)=>({u,w:r[i][0],h:r[i][1]})).filter(o=>o.w>=min&&o.h>=250);
var o=document.getElementById('gg');o&&o.remove();var g=document.createElement('div');g.id='gg';g.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#fff;display:grid;grid-template-columns:repeat('+cols+',1fr);gap:2px;align-content:start;overflow:auto';
GG.forEach((x,i)=>{g.innerHTML+='<div style="position:relative;height:'+(cols>6?120:220)+'px"><img src="'+x.u+sfx+'" style="width:100%;height:100%;object-fit:cover;position:static;opacity:1;max-width:none"><b style="position:absolute;top:0;left:0;background:#ff0;color:#000;font:11px sans-serif">'+i+' '+x.w+'x'+x.h+'</b></div>'});
document.body.append(g);await new Promise(r=>setTimeout(r,1200));return GG.map((x,i)=>i+':'+x.u).join('\n')};
window.TXT=function(n){var ks=Object.keys(TX),base=TX[ks[0]]||'';return ks.map(k=>k+' >> '+TX[k].slice(0,n||1200)).join('\n')};

window.TRI2=async(per=1300,mw=300,cols=8)=>{const m=JSON.parse(await TRI());const s=new Set(),seen=new Set();let o='';
for(const p of Object.keys(TX).slice(0,14)){let t='';try{t=await(await fetch(p)).text()}catch(e){continue}
for(const x of t.matchAll(/[0-9a-f]{6}_[0-9a-f]{32}~mv2(?:_d_[\d_]+)?\.(?:jpe?g|png)/g))if(!x[0].startsWith('11062b'))s.add('https://static.wixstatic.com/media/'+x[0]+'/v1/fit/w_1100,h_1100,q_85/p.jpg');
const d=new DOMParser().parseFromString(t,'text/html');d.querySelectorAll('script,style,nav').forEach(e=>e.remove());
const l=[...d.body.querySelectorAll('p,h1,h2,h3,h4,h5,h6,li,blockquote')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).filter(x=>x.length>2&&!seen.has(x)&&seen.add(x));o+='\n'+p+'>>'+l.join(' | ').slice(0,per)}
if(s.size)LL=[...s];else{const k=new Set();LL=LL.filter(u=>{const b=u.split('?')[0].replace(/-scaled|-\d+x\d+/g,'').split('/').pop();return !k.has(b)&&k.add(b)})}
LL=LL.slice(0,56);const g=await GRID('',mw,cols);
return [m.meta,m.ph,m.em,String(g).replace(/https:\/\/static.wixstatic.com\/media\/|\/v1\/fit\/w_1100,h_1100,q_85\/p.jpg/g,'').slice(0,5000),o]};
