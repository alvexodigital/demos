/* ALVEXO demo generator v1. No backticks on purpose. */
(function(root){
var F={
 georgia:'Georgia,"Times New Roman",serif',
 antiqua:'"Book Antiqua",Palatino,"Palatino Linotype",Georgia,serif',
 cambria:'Cambria,Georgia,serif',
 slab:'Rockwell,"Roboto Slab","Courier New",serif',
 didot:'Didot,"Bodoni MT","Playfair Display",Georgia,serif',
 garamond:'Garamond,"EB Garamond","Times New Roman",serif',
 segoe:'"Segoe UI",Roboto,Arial,sans-serif',
 trebuchet:'"Trebuchet MS","Lucida Grande",Arial,sans-serif',
 verdana:'Verdana,Geneva,sans-serif',
 gothic:'"Century Gothic",Avenir,"Futura",Arial,sans-serif',
 franklin:'"Franklin Gothic Medium","Arial Narrow",Arial,sans-serif',
 impact:'Impact,"Arial Black",Arial,sans-serif',
 gill:'"Gill Sans","Gill Sans MT",Calibri,sans-serif',
 tahoma:'Tahoma,Verdana,sans-serif',
 helv:'"Helvetica Neue",Helvetica,Arial,sans-serif'
};
var I={
 leaf:'<path d="M9 31C9 15 19 8 32 8c0 15-9 23-23 23z" fill="C2"/><path d="M9 31L23 17" stroke="C1" stroke-width="2.4" fill="none"/>',
 tree:'<circle cx="20" cy="15" r="10" fill="C2"/><circle cx="13" cy="20" r="7" fill="C2"/><circle cx="27" cy="20" r="7" fill="C2"/><rect x="18" y="22" width="4" height="12" fill="C1"/>',
 pine:'<path d="M20 5l9 12h-5l7 9h-6l6 8H9l6-8H9l7-9h-5z" fill="C2"/><rect x="18" y="33" width="4" height="4" fill="C1"/>',
 flower:'<circle cx="20" cy="12" r="5" fill="C2"/><circle cx="12" cy="18" r="5" fill="C2"/><circle cx="28" cy="18" r="5" fill="C2"/><circle cx="15" cy="26" r="5" fill="C2"/><circle cx="25" cy="26" r="5" fill="C2"/><circle cx="20" cy="20" r="4" fill="C1"/>',
 sun:'<circle cx="20" cy="22" r="8" fill="C2"/><path d="M20 6v5M8 12l4 3M32 12l-4 3M5 24h5M30 24h5" stroke="C2" stroke-width="2.6" stroke-linecap="round"/><path d="M4 34h32" stroke="C1" stroke-width="3"/>',
 hills:'<path d="M3 32l11-14 8 9 6-6 9 11z" fill="C2"/><circle cx="29" cy="11" r="4" fill="C1"/>',
 drop:'<path d="M20 5c6 9 11 14 11 20a11 11 0 0 1-22 0c0-6 5-11 11-20z" fill="C2"/><path d="M15 25a5 5 0 0 0 5 5" stroke="C1" stroke-width="2.4" fill="none"/>',
 snow:'<path d="M20 5v30M7 12l26 16M33 12L7 28" stroke="C2" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="4" fill="C1"/>',
 spade:'<path d="M20 4l7 10c0 5-3 8-7 8s-7-3-7-8z" fill="C2"/><rect x="18.5" y="21" width="3" height="12" fill="C1"/><rect x="14" y="32" width="12" height="3" rx="1.5" fill="C1"/>',
 grass:'<path d="M6 34c2-10 4-16 8-20-1 7 0 13 2 20M16 34c1-12 3-20 6-26 0 9 1 18 2 26M24 34c2-8 5-14 10-17-4 6-5 11-5 17" stroke="C2" stroke-width="3" fill="none" stroke-linecap="round"/>',
 house:'<path d="M5 20L20 7l15 13" stroke="C1" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 18v15h20V18" fill="C2"/><rect x="17" y="24" width="6" height="9" fill="C1"/>',
 stone:'<rect x="5" y="24" width="14" height="9" rx="2" fill="C2"/><rect x="21" y="24" width="14" height="9" rx="2" fill="C2"/><rect x="12" y="13" width="16" height="9" rx="2" fill="C1"/>',
 mower:'<rect x="9" y="17" width="20" height="10" rx="3" fill="C2"/><circle cx="13" cy="30" r="4" fill="C1"/><circle cx="26" cy="30" r="4" fill="C1"/><path d="M28 17L34 6" stroke="C1" stroke-width="3" stroke-linecap="round"/>'
};
function esc(s){return String(s==null?'':s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g,'&amp;');}
function icon(n,c1,c2){return (I[n]||I.leaf).replace(/C1/g,c1).replace(/C2/g,c2);}
function telHref(p){return 'tel:+1'+String(p).replace(/\D/g,'').slice(-10);}
function logo(c){
 var L=c.logo||{},p=c.pal,sz=L.size||46,svg='';
 if(L.img){return '<a class="logo" href="#top"><img src="'+L.img+'" alt="'+esc(c.name)+'" style="height:'+(L.h||56)+'px;width:auto"></a>';}
 var shape=L.shape||'circle',fg=L.fg||'#fff',bg=L.bg||p.pri,ac=L.ac||p.acc;
 if(shape==='circle')svg='<circle cx="22" cy="22" r="21" fill="'+bg+'"/><g transform="translate(2 2)">'+icon(L.icon,ac,fg)+'</g>';
 else if(shape==='ring')svg='<circle cx="22" cy="22" r="20" fill="none" stroke="'+bg+'" stroke-width="2.5"/><g transform="translate(2 2)">'+icon(L.icon,ac,bg)+'</g>';
 else if(shape==='square')svg='<rect x="1" y="1" width="42" height="42" rx="'+(L.r||8)+'" fill="'+bg+'"/><g transform="translate(2 2)">'+icon(L.icon,ac,fg)+'</g>';
 else if(shape==='shield')svg='<path d="M22 1l19 7v13c0 11-8 19-19 22C11 40 3 32 3 21V8z" fill="'+bg+'"/><g transform="translate(4 3) scale(.82)">'+icon(L.icon,ac,fg)+'</g>';
 else if(shape==='hex')svg='<path d="M22 1l19 11v20L22 43 3 32V12z" fill="'+bg+'"/><g transform="translate(4 4) scale(.82)">'+icon(L.icon,ac,fg)+'</g>';
 else if(shape==='mono')svg='<rect x="1" y="1" width="42" height="42" rx="'+(L.r||21)+'" fill="'+bg+'"/><text x="22" y="29" text-anchor="middle" font-family="'+(F[L.mf]||F.georgia).replace(/"/g,"'")+'" font-weight="700" font-size="'+(L.ms||19)+'" fill="'+fg+'">'+esc(L.mono||c.name.charAt(0))+'</text>';
 return '<a class="logo" href="#top"><svg width="'+sz+'" height="'+sz+'" viewBox="0 0 44 44" aria-hidden="true">'+svg+'</svg><span><b>'+(L.t1||esc(c.name))+'</b>'+(L.t2?'<small>'+L.t2+'</small>':'')+'</span></a>';
}
function css(c){
 var p=c.pal,r=c.rad==null?10:c.rad,H=F[c.font.h]||F.georgia,B=F[c.font.b]||F.segoe,hw=c.font.hw||700,up=c.font.up?'text-transform:uppercase;letter-spacing:.5px;':'';
 var s=':root{--bg:'+p.bg+';--ink:'+p.ink+';--mut:'+p.mut+';--pri:'+p.pri+';--acc:'+p.acc+';--dark:'+p.dark+';--soft:'+p.soft+';--line:'+(p.line||'rgba(0,0,0,.1)')+';--on:'+(p.on||'#fff')+';--r:'+r+'px}\n'+
 '*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:'+B+';color:var(--ink);background:var(--bg);line-height:1.6;font-size:16px}\na{color:inherit;text-decoration:none}\nimg{display:block;max-width:100%}\n'+
 'h1,h2,h3{font-family:'+H+';font-weight:'+hw+';line-height:1.1;'+up+'}\n'+
 '.concept{background:#111;color:#bbb;font:12.5px/1.4 Arial,sans-serif;text-align:center;padding:7px 12px}.concept b{color:#fff}\n'+
 '.topbar{background:var(--dark);color:var(--on);font-size:13.5px}.topbar .in{max-width:1200px;margin:auto;padding:8px 22px;display:flex;gap:10px 22px;justify-content:center;flex-wrap:wrap}.topbar b{color:var(--acc)}\n'+
 'header{background:'+(c.hdr==='dark'?'var(--dark)':'#fff')+';color:'+(c.hdr==='dark'?'var(--on)':'var(--ink)')+';position:sticky;top:0;z-index:20;box-shadow:0 2px 14px rgba(0,0,0,.08)}\n'+
 '.nav{max-width:1200px;margin:auto;padding:12px 22px;display:flex;align-items:center;justify-content:space-between;gap:16px}\n'+
 '.logo{display:flex;align-items:center;gap:11px}.logo b{display:block;font-family:'+H+';font-weight:'+hw+';font-size:'+((c.logo&&c.logo.fs)||21)+'px;line-height:1.05;'+up+'}.logo small{display:block;font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:.75;margin-top:3px}\n'+
 '.nav nav{display:flex;gap:24px;font-size:15px;font-weight:600}\n.nav nav a{opacity:.85}.nav nav a:hover{opacity:1;color:var(--pri)}\n'+
 '.tel{background:var(--pri);color:var(--on);font-weight:700;padding:11px 17px;border-radius:var(--r);white-space:nowrap}\n'+
 '.btn{display:inline-block;background:var(--pri);color:var(--on);font-weight:700;padding:15px 22px;border-radius:var(--r)}\n.btn.alt{background:transparent;border:2px solid currentColor;color:inherit}\n.btn.acc{background:var(--acc);color:'+(p.onacc||'#111')+'}\n'+
 '.hero{position:relative}\n.hero .in{max-width:1200px;margin:auto;padding:64px 22px;display:grid;grid-template-columns:1.12fr .88fr;gap:46px;align-items:center}\n'+
 '.kick{display:inline-block;font-size:13px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--pri)}\n'+
 '.hero h1{font-size:56px;margin:14px 0 16px}\n.hero h1 em{font-style:'+(c.emStyle||'normal')+';color:var(--acc)}\n.hero p.sub{font-size:18.5px;max-width:560px;opacity:.9}\n'+
 '.checks{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:22px;font-weight:600;font-size:15px}.checks span:before{content:"\\2713  ";color:var(--acc)}\n'+
 '.ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}\n'+
 '.form{background:#fff;color:#1b1b1b;border-radius:calc(var(--r) + 6px);padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.22)}\n.form h3{font-size:24px;color:var(--dark)}\n.form small{display:block;color:#666;margin:4px 0 14px;font-size:14px}\n'+
 '.call{display:block;text-align:center;background:var(--pri);color:var(--on);padding:14px;border-radius:var(--r);font-weight:800;font-size:18px;margin-bottom:12px}\n.or{text-align:center;font-size:11.5px;letter-spacing:2px;color:#999;margin-bottom:10px}\n'+
 'input,select,textarea{width:100%;padding:12px 14px;border:1px solid #d8d8d0;border-radius:var(--r);font:inherit;font-size:15px;margin-bottom:9px;background:#fcfcfa;color:#222}\n.form button{width:100%;background:var(--dark);color:#fff;border:0;border-radius:var(--r);padding:14px;font:inherit;font-weight:700;font-size:16px;cursor:pointer}\n'+
 '.strip{background:var(--pri);color:var(--on)}.strip .in{max-width:1200px;margin:auto;padding:22px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;text-align:center}.strip b{display:block;font-family:'+H+';font-size:21px;font-weight:'+hw+'}.strip span{font-size:13.5px;opacity:.85}\n'+
 'section{padding:84px 22px}.wrap{max-width:1200px;margin:auto}\nh2{font-size:42px;color:var(--dark);margin:8px 0 12px}\n.lead{color:var(--mut);font-size:18px;max-width:660px}\n.soft{background:var(--soft)}\n'+
 '.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:36px}\n.card{border-radius:calc(var(--r) + 6px);overflow:hidden;background:#fff;border:1px solid var(--line);display:flex;flex-direction:column}\n.card .im{height:210px;background-size:cover;background-position:center;background-color:var(--soft)}\n.card .b{padding:22px;flex:1;display:flex;flex-direction:column}\n.card h3{font-size:22px;color:var(--dark);margin-bottom:6px}\n.card p{color:var(--mut);font-size:15px;flex:1}\n.card a{margin-top:12px;font-weight:700;color:var(--pri)}\n'+
 '.card.cta{background:var(--dark);color:var(--on);border:0;justify-content:center;padding:30px}.card.cta h3{color:var(--on);font-size:27px}.card.cta p{color:inherit;opacity:.85;flex:0;margin:8px 0 18px}.card.cta a{background:var(--acc);color:'+(p.onacc||'#111')+';padding:13px 18px;border-radius:var(--r);text-align:center;margin:0}\n'+
 '.list{display:grid;grid-template-columns:repeat(2,1fr);gap:0 48px;margin-top:34px;border-top:1px solid var(--line)}\n.list div{padding:22px 0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:54px 1fr;gap:6px}\n.list i{font-style:normal;font-family:'+H+';font-size:26px;color:var(--pri)}\n.list h3{font-size:21px;color:var(--dark)}\n.list p{grid-column:2;color:var(--mut);font-size:15px}\n'+
 '.gal{display:grid;grid-template-columns:2fr 1fr 1fr;grid-auto-rows:230px;gap:10px;margin-top:34px}\n.gal div{background-size:cover;background-position:center;border-radius:var(--r);position:relative;background-color:var(--soft);overflow:hidden}\n.gal div:first-child{grid-row:span 2}\n.gal span{position:absolute;left:0;right:0;bottom:0;padding:12px 14px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff;font-size:15px;font-weight:600}\n'+
 '.story .in{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}\n.story .pic{border-radius:calc(var(--r) + 8px);height:440px;background-size:cover;background-position:center;background-color:var(--soft)}\n.facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.facts span{border:1px solid var(--line);background:#fff;border-radius:30px;padding:7px 15px;font-size:14px;font-weight:600;color:var(--dark)}\n'+
 '.why{list-style:none;margin-top:20px}.why li{padding:13px 0 13px 40px;border-bottom:1px solid var(--line);position:relative}.why li:before{content:"\\2713";position:absolute;left:0;top:13px;width:26px;height:26px;border-radius:50%;background:var(--pri);color:var(--on);font-size:14px;text-align:center;line-height:26px}.why li b{display:block;color:var(--dark)}.why li span{color:var(--mut);font-size:15px}\n'+
 '.rv{background:var(--dark);color:var(--on)}.rv h2{color:var(--on)}.rv .lead{color:inherit;opacity:.8}\n.rvs{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:30px}\n.rvs div{background:rgba(255,255,255,.07);border-top:4px solid var(--acc);border-radius:var(--r);padding:24px;font-size:15.5px}\n.rvs .st{color:var(--acc);letter-spacing:2px;margin-bottom:8px}\n.rvs b{display:block;margin-top:12px;color:var(--acc);font-size:14px}\n'+
 '.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:34px}.steps div{border-top:3px solid var(--pri);padding-top:18px}.steps b{font-family:'+H+';font-size:44px;color:var(--pri);line-height:1}.steps h3{font-size:22px;color:var(--dark);margin:8px 0 4px}.steps p{color:var(--mut);font-size:15px}\n'+
 '.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}.chips span{background:#fff;border:1px solid var(--line);border-radius:30px;padding:8px 16px;font-weight:600;color:var(--dark)}\n'+
 '.end{text-align:center}.end .ctas{justify-content:center}\n.endform{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;text-align:left}\n'+
 '.info{margin-top:18px;color:var(--mut);font-size:15.5px;line-height:1.9}\n'+
 'footer{background:var(--dark);color:var(--on);opacity:.97;text-align:center;padding:28px 22px;font-size:14px}footer span{opacity:.75}\n.sticky{display:none}\n';
 /* skin specifics */
 if(c.skin==='overlay')s+='.hero{color:#fff;background:linear-gradient(90deg,rgba(0,0,0,.82),rgba(0,0,0,.55) 50%,rgba(0,0,0,.2)),url('+c.hero+') center/cover,var(--dark)}.hero .kick{color:var(--acc)}.hero .in{padding:84px 22px 92px}\n';
 if(c.skin==='split')s+='.hero{background:var(--soft)}.hero .in{grid-template-columns:1fr 1fr;padding:0;max-width:none;gap:0;align-items:stretch}.hero .ph{min-height:600px;background:url('+c.hero+') center/cover,var(--dark)}.hero .tx{padding:56px 6vw 56px 48px;display:flex;flex-direction:column;justify-content:center}.hero h1{font-size:48px}.hero .form{box-shadow:none;border:1px solid var(--line);margin-top:22px;padding:20px}\n';
 if(c.skin==='type')s+='.hero{background:var(--dark);color:var(--on)}.hero .in{grid-template-columns:1fr;padding:70px 22px 40px}.hero h1{font-size:78px;max-width:1000px}.hero .kick{color:var(--acc)}.hero .row{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:end}.mos{max-width:1200px;margin:auto;padding:0 22px 64px;display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;height:330px}.mos div{background-size:cover;background-position:center;border-radius:var(--r)}.herowrap{background:var(--dark)}\n';
 if(c.skin==='band')s+='.strip{background:var(--dark)}.hero{background:var(--pri);color:var(--on)}.hero .kick{color:var(--acc)}.hero h1 em{color:var(--acc)}.photo{margin-top:26px;height:270px;border-radius:calc(var(--r) + 6px);background:url('+c.hero+') center/cover,var(--dark);border:5px solid rgba(255,255,255,.9);box-shadow:0 14px 40px rgba(0,0,0,.25)}.hero .in{align-items:start}\n';
 if(c.gallery&&c.gallery.length===6)s+='.gal div:nth-child(6){grid-column:1/-1}\n';if(c.extraCss)s+=c.extraCss+'\n';
 s+='@media(max-width:960px){\n .nav nav,.tel{display:none}\n .hero .in{grid-template-columns:1fr;padding:44px 20px 50px;gap:30px}.hero h1{font-size:38px}.hero p.sub{font-size:17px}\n'+
 ' .strip .in{grid-template-columns:1fr 1fr}.cards,.rvs,.steps{grid-template-columns:1fr}.list{grid-template-columns:1fr}\n .story .in,.endform{grid-template-columns:1fr;gap:30px}.story .pic{height:280px}\n .gal{grid-template-columns:1fr 1fr;grid-auto-rows:150px}.gal div:first-child{grid-column:span 2;grid-row:span 1}\n h2{font-size:31px}section{padding:58px 20px}\n'+
 (c.skin==='split'?' .hero .in{padding:0}.hero .ph{min-height:260px}.hero .tx{padding:34px 20px 40px}.hero h1{font-size:36px}\n':'')+
 (c.skin==='type'?' .hero h1{font-size:46px}.hero .row{grid-template-columns:1fr}.mos{grid-template-columns:1fr 1fr;height:auto;grid-auto-rows:150px}.mos div:first-child{grid-column:span 2}\n':'')+
 ' .sticky{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:30}.sticky a{flex:1;text-align:center;padding:16px;font-weight:700}.sticky a:first-child{background:var(--pri);color:var(--on)}.sticky a:last-child{background:var(--dark);color:#fff}\n footer{padding-bottom:84px}\n}\n';
 return s;
}
function form(c,id){
 var f=c.form||{};var o=(f.options||c.services.map(function(x){return x.t;}));
 return '<form class="form" id="'+id+'" onsubmit="event.preventDefault();this.innerHTML=\'<h3>Thank you!</h3><small>Demo form: on the live site this request goes straight to '+esc(c.name).replace(/'/g,'&#39;')+'.</small>\'">'+
 '<h3>'+(f.title||'Get a free estimate')+'</h3><small>'+(f.sub||'Tell us about your project. We will get back to you fast.')+'</small>'+
 (f.noCall?'':'<a class="call" href="'+telHref(c.phone)+'">&#128222; Tap to call '+c.phone+'</a><div class="or">OR SEND A REQUEST</div>')+
 '<input placeholder="Your name" required><input placeholder="Phone" type="tel" required>'+(f.town?'<input placeholder="Town or address">':'')+
 '<select><option>'+(f.ask||'What do you need?')+'</option>'+o.map(function(x){return '<option>'+x+'</option>';}).join('')+'</select>'+
 (f.msg?'<textarea rows="3" placeholder="A few words about the project"></textarea>':'')+
 '<button>'+(f.btn||'Request my estimate')+'</button></form>';
}
function hero(c){
 var k=c.kicker?'<span class="kick">'+c.kicker+'</span>':'';
 var ch=c.checks?'<div class="checks">'+c.checks.map(function(x){return '<span>'+x+'</span>';}).join('')+'</div>':'';
 var cta='<div class="ctas"><a class="btn" href="'+telHref(c.phone)+'">&#128222; '+c.phone+'</a><a class="btn alt" href="#quote">'+(c.cta2||'Free estimate')+'</a></div>';
 var t='<div class="tx">'+k+'<h1>'+c.h1+'</h1><p class="sub">'+c.sub+'</p>'+ch;
 if(c.skin==='split')return '<div class="hero"><div class="in"><div class="ph" role="img" aria-label="'+esc(c.heroAlt||'Project by '+c.name)+'"></div>'+t+form(c,'quote')+'</div></div></div>';
 if(c.skin==='type'){var m=c.mosaic||c.gallery.slice(0,3).map(function(g){return g.img;});
  return '<div class="herowrap"><div class="hero"><div class="in"><div>'+k+'<h1>'+c.h1+'</h1><div class="row"><p class="sub">'+c.sub+'</p>'+cta.replace('href="#quote"','href="#quote"')+'</div>'+ch+'</div></div></div><div class="mos">'+m.map(function(u){return '<div style="background-image:url('+u+')"></div>';}).join('')+'</div></div>';}
 if(c.skin==='band')return '<div class="hero"><div class="in"><div>'+k+'<h1>'+c.h1+'</h1><p class="sub">'+c.sub+'</p>'+ch+'<div class="photo" role="img" aria-label="'+esc(c.heroAlt||'Project by '+c.name)+'"></div></div>'+form(c,'quote')+'</div></div>';
 return '<div class="hero"><div class="in"><div>'+k+'<h1>'+c.h1+'</h1><p class="sub">'+c.sub+'</p>'+ch+'</div>'+form(c,'quote')+'</div></div>';
}
function sec(c,n){
 var S=c.sec||{};
 if(n==='strip'&&c.strip)return '<div class="strip"><div class="in">'+c.strip.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div></div>';
 if(n==='services'){var h='<section id="services"'+(S.svcSoft?' class="soft"':'')+'><div class="wrap"><span class="kick">'+(S.svcK||'Services')+'</span><h2>'+(S.svcH||'What we do')+'</h2>'+(S.svcP?'<p class="lead">'+S.svcP+'</p>':'');
  if(c.svcStyle==='list')h+='<div class="list">'+c.services.map(function(x,i){return '<div><i>'+(i<9?'0':'')+(i+1)+'</i><h3>'+x.t+'</h3><p>'+x.d+'</p></div>';}).join('')+'</div>';
  else{h+='<div class="cards">'+c.services.map(function(x){return '<div class="card">'+(x.img?'<div class="im" style="background-image:url('+x.img+')"></div>':'')+'<div class="b"><h3>'+x.t+'</h3><p>'+x.d+'</p><a href="#quote">'+(x.l||'Get a quote')+' &rarr;</a></div></div>';}).join('');
   if(c.services.length%3===2||S.svcCta)h+='<div class="card cta"><h3>'+(S.ctaH||'Not sure where to start?')+'</h3><p>'+(S.ctaP||'Call us and we will walk you through it.')+'</p><a href="'+telHref(c.phone)+'">&#128222; Call '+c.phone+'</a></div>';
   h+='</div>';}
  return h+'</div></section>';}
 if(n==='gallery'&&c.gallery&&c.gallery.length)return '<section id="work"'+(S.galSoft?' class="soft"':'')+'><div class="wrap"><span class="kick">'+(S.galK||'Our work')+'</span><h2>'+(S.galH||'Recent projects')+'</h2>'+(S.galP?'<p class="lead">'+S.galP+'</p>':'')+'<div class="gal">'+c.gallery.map(function(g){return '<div style="background-image:url('+g.img+')">'+(g.cap?'<span>'+g.cap+'</span>':'')+'</div>';}).join('')+'</div></div></section>';
 if(n==='story'&&c.story){var st=c.story;return '<section class="story'+(st.soft?' soft':'')+'" id="about"><div class="wrap in">'+(st.img?'<div class="pic" style="background-image:url('+st.img+')" role="img" aria-label="'+esc(st.alt||c.name)+'"></div>':'')+'<div><span class="kick">'+(st.k||'About us')+'</span><h2>'+st.h+'</h2><p class="lead">'+st.p+'</p>'+(st.why?'<ul class="why">'+st.why.map(function(w){return '<li><b>'+w[0]+'</b><span>'+w[1]+'</span></li>';}).join('')+'</ul>':'')+(st.facts?'<div class="facts">'+st.facts.map(function(f){return '<span>'+f+'</span>';}).join('')+'</div>':'')+'</div></div></section>';}
 if(n==='steps'&&c.steps)return '<section'+(S.stepsSoft?' class="soft"':'')+'><div class="wrap"><span class="kick">'+(S.stepsK||'How it works')+'</span><h2>'+(S.stepsH||'Simple from start to finish')+'</h2><div class="steps">'+c.steps.map(function(x,i){return '<div><b>0'+(i+1)+'</b><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>';}).join('')+'</div></div></section>';
 if(n==='reviews'&&c.reviews&&c.reviews.length)return '<section class="rv" id="reviews"><div class="wrap"><span class="kick" style="color:var(--acc)">'+(S.rvK||'Reviews')+'</span><h2>'+(S.rvH||'What customers say')+'</h2>'+(S.rvP?'<p class="lead">'+S.rvP+'</p>':'')+'<div class="rvs"'+(c.reviews.length<3?' style="grid-template-columns:repeat('+c.reviews.length+',1fr)"':'')+'>'+c.reviews.map(function(r){return '<div>'+(r.s?'<div class="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div>':'')+'&ldquo;'+r.q+'&rdquo;<b>'+r.a+'</b></div>';}).join('')+'</div></div></section>';
 if(n==='areas'&&c.areas)return '<section'+(S.areaSoft===false?'':' class="soft"')+' id="areas"><div class="wrap"><span class="kick">'+(S.areaK||'Service area')+'</span><h2>'+(S.areaH||'Proudly serving '+c.city+' and nearby')+'</h2>'+(S.areaP?'<p class="lead">'+S.areaP+'</p>':'')+'<div class="chips">'+c.areas.map(function(a){return '<span>'+a+'</span>';}).join('')+'</div></div></section>';
 if(n==='end'){var e=c.end||{};var info=(c.addr?c.addr+'<br>':'')+(c.hours?c.hours+'<br>':'')+(c.email?'<a href="mailto:'+c.email+'">'+c.email+'</a>':'');
  if(c.skin==='type'||e.form)return '<section id="quote"><div class="wrap endform"><div><span class="kick">'+(e.k||'Get started')+'</span><h2>'+(e.h||'Ready when you are.')+'</h2><p class="lead">'+(e.p||'Call or send the form. You will hear back fast.')+'</p><div class="ctas"><a class="btn" href="'+telHref(c.phone)+'">&#128222; Call '+c.phone+'</a></div><p class="info">'+info+'</p></div>'+form(c,'quote2')+'</div></section>';
  return '<section class="end"><div class="wrap"><span class="kick">'+(e.k||'Get started')+'</span><h2>'+(e.h||'Ready when you are.')+'</h2><p class="lead" style="margin:0 auto">'+(e.p||'Call or send a request. You will hear back fast.')+'</p><div class="ctas"><a class="btn" href="'+telHref(c.phone)+'">&#128222; Call '+c.phone+'</a><a class="btn alt" href="#quote">'+(c.cta2||'Free estimate')+'</a></div><p class="info">'+info+'</p></div></section>';}
 if(n==='film')return film(c);
 if(n==='raw'&&c.raw)return c.raw;
 return '';
}

/* ===== motion layer (opt-in: cfg.motion). Adapted from MotionSites techniques (MIT): blur-rise entrance, viewport reveals, count-up stats, sticky cinematic photo stage ===== */
function mcss(c){
 var E='cubic-bezier(.22,1,.36,1)';
 return 'html{scroll-behavior:smooth}::selection{background:var(--acc);color:'+(c.pal.onacc||'#111')+'}\n'+
 '@keyframes mrise{from{opacity:0;transform:translateY(26px);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}@keyframes msettle{from{transform:scale(1.08)}to{transform:none}}\n'+
 '.hero .kick,.hero h1,.hero p.sub,.hero .checks,.hero .ctas,.hero .form,.hero .photo{animation:mrise .9s '+E+' both}.hero h1{animation-delay:.12s}.hero p.sub{animation-delay:.24s}.hero .checks{animation-delay:.36s}.hero .ctas,.hero .photo{animation-delay:.44s}.hero .form{animation-delay:.3s}\n'+
 '.hero .ph,.mos div{animation:msettle 1.8s '+E+' both}.hero .ph{transform-origin:60% 50%}.hero{overflow:hidden}\n'+
 'header{transition:background .3s,box-shadow .3s}header.sc{background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}\n'+
 '.mo .rvl{opacity:0;transform:translateY(30px);transition:opacity .8s '+E+',transform .8s '+E+'}.mo .rvl.on{opacity:1;transform:none}\n'+
 '.card{transition:transform .35s '+E+',box-shadow .35s}.card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.12)}.card .im{transition:transform .8s '+E+'}.card:hover .im{transform:scale(1.05)}.btn,.tel,.call{transition:transform .2s,filter .2s}.btn:hover,.tel:hover,.call:hover{filter:brightness(1.08)}.btn:active,.tel:active{transform:scale(.97)}\n'+
 '.film{position:relative;padding:0;height:calc(100vh + var(--n) * 75vh);background:var(--dark)}.film .stg{position:sticky;top:0;height:100vh;min-height:560px;overflow:hidden;color:#fff}\n'+
 '.film .fl{position:absolute;inset:-4%;background-size:cover;background-position:center;opacity:0;will-change:transform,opacity}.film .fl:first-child{opacity:1}\n'+
 '.film .sh{position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.78),rgba(0,0,0,.15) 55%,rgba(0,0,0,.35));pointer-events:none}\n'+
 '.film .hd{position:absolute;left:0;right:0;top:0;padding:104px 22px 0;max-width:1200px;margin:auto}.film .hd .kick{color:var(--acc)}.film .hd h2{color:#fff;margin:6px 0 0;max-width:720px}\n'+
 '.film .fc{position:absolute;left:0;right:0;bottom:64px;max-width:1200px;margin:auto;padding:0 22px;opacity:0;transform:translateY(24px)}.film .fc:first-of-type{opacity:1;transform:none}.film .fc i{font-style:normal;font-size:13px;letter-spacing:3px;opacity:.75}.film .fc b{display:block;font-family:inherit;font-size:30px;line-height:1.15;margin-top:6px;max-width:640px}\n'+
 '.film .bar{position:absolute;left:22px;right:22px;bottom:30px;max-width:1156px;margin:auto;height:3px;background:rgba(255,255,255,.22)}.film .bar span{display:block;height:100%;width:0;background:var(--acc)}\n'+
 '@media(max-width:960px){.film .hd{padding-top:86px}.film .fc{bottom:56px}.film .fc b{font-size:22px}header.sc{background:rgba(255,255,255,.94)}}\n'+
 '@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n';
}
function film(c){
 var f=c.film||{};var it=f.items||(c.gallery||[]).map(function(g){return {img:g.img,cap:g.cap};});
 if(!it.length)return '';
 return '<section class="film" id="film" style="--n:'+it.length+'" aria-label="'+esc(f.h||'Our work')+'"><div class="stg">'+
  it.map(function(x){return '<div class="fl" style="background-image:url('+x.img+')"></div>';}).join('')+'<div class="sh"></div>'+
  '<div class="hd"><span class="kick">'+(f.k||'Our work')+'</span><h2>'+(f.h||'See the work')+'</h2></div>'+
  it.map(function(x,i){return '<div class="fc"><i>'+(i<9?'0':'')+(i+1)+' / '+(it.length<10?'0':'')+it.length+'</i><b>'+(x.t||x.cap||'')+'</b></div>';}).join('')+
  '<div class="bar"><span></span></div></div></section>';
}
function mjs(){
 return '<script>\n(function(){var d=document,R=matchMedia("(prefers-reduced-motion: reduce)").matches;d.documentElement.classList.add("mo");\n'+
 'var hd=d.querySelector("header");function hs(){hd.classList.toggle("sc",scrollY>40)}addEventListener("scroll",hs,{passive:true});hs();\n'+
 'var sel=".card,.list>div,.steps>div,.gal>div,.rvs>div,.chips span,.story .pic,.story .in>div,section h2,section .lead,.strip .in>div,.endform>*";\n'+
 'var els=[].slice.call(d.querySelectorAll(sel)).filter(function(e){return !e.closest(".hero")&&!e.closest(".film")});\n'+
 'if(R||!("IntersectionObserver" in window)){return}\n'+
 'els.forEach(function(e){var s=e.parentNode?[].indexOf.call(e.parentNode.children,e):0;e.classList.add("rvl");e.style.transitionDelay=Math.min(s,6)*90+"ms"});\n'+
 'var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target);cnt(x.target)}})},{threshold:.15,rootMargin:"0px 0px -6% 0px"});els.forEach(function(e){io.observe(e)});\n'+
 'setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add("on")})},1200);\n'+
 'function cnt(e){var b=e.querySelector&&e.querySelector(".strip b")||(e.matches&&e.matches(".strip .in>div")?e.querySelector("b"):null);if(!b)return;var m=b.textContent.match(/^(\\d{1,3})(\\D.*)?$/);if(!m)return;var n=+m[1],t0=null,suf=m[2]||"";b.style.minWidth=b.offsetWidth+"px";requestAnimationFrame(function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/1200);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(st)})}\n'+
 'var F=d.querySelector(".film");if(F){var L=F.querySelectorAll(".fl"),C=F.querySelectorAll(".fc"),B=F.querySelector(".bar span"),N=L.length,cur=0,tg=0,pend=false;\n'+
 'function ss(a,b,v){var x=Math.max(0,Math.min(1,(v-a)/(b-a)));return x*x*(3-2*x)}\n'+
 'function up(){pend=false;var r=F.getBoundingClientRect(),run=F.offsetHeight-innerHeight;tg=Math.max(0,Math.min(1,-r.top/run));cur+=(tg-cur)*.16;if(Math.abs(tg-cur)<.0005)cur=tg;var p=cur*N;\n'+
 'for(var i=0;i<N;i++){var o=i===0?1-ss(.85,1.15,p):(i===N-1?ss(i-.15,i+.15,p):ss(i-.15,i+.15,p)*(1-ss(i+.85,i+1.15,p)));var loc=Math.max(0,Math.min(1,p-i+.15));\n'+
 'L[i].style.opacity=o.toFixed(3);L[i].style.transform="scale("+(1.12-loc*.1).toFixed(4)+") translateX("+((i%2?1:-1)*(1-loc)*2).toFixed(2)+"%)";C[i].style.opacity=o.toFixed(3);C[i].style.transform="translateY("+((1-o)*24).toFixed(1)+"px)"}\n'+
 'B.style.width=(cur*100).toFixed(2)+"%";if(cur!==tg)tick()}\n'+
 'function tick(){if(!pend){pend=true;requestAnimationFrame(up)}}addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);tick()}\n'+
 '})();\n</script>\n';
}
function gen(c){
 var order=c.order||['strip','services','gallery','story','reviews','areas','end'];
 var nav=c.nav||[['#services','Services'],['#work','Our work'],['#reviews','Reviews'],['#quote','Contact']];
 nav=nav.filter(function(n){return n[0]!=='#reviews'||(c.reviews&&c.reviews.length);}).filter(function(n){return n[0]!=='#work'||(c.gallery&&c.gallery.length);});
 return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+c.title+'</title>\n<meta name="description" content="'+c.desc+'">\n<style>\n'+css(c)+(c.motion?mcss(c):'')+'</style>\n</head>\n<body id="top">\n'+
 '<div class="concept">Homepage concept made for <b>'+c.name+'</b> by ALVEXO Digital. Not the live site.</div>\n'+
 (c.top?'<div class="topbar"><div class="in">'+c.top.map(function(x){return '<span>'+x+'</span>';}).join('')+'</div></div>\n':'')+
 '<header><div class="nav">'+logo(c)+'<nav>'+nav.map(function(n){return '<a href="'+n[0]+'">'+n[1]+'</a>';}).join('')+'</nav><a class="tel" href="'+telHref(c.phone)+'">&#128222; '+c.phone+'</a></div></header>\n'+
 hero(c)+'\n'+order.map(function(n){return sec(c,n);}).join('\n')+'\n'+
 '<footer><span>&copy; 2026 '+c.name+(c.footCity?' &middot; '+c.footCity:'')+' &middot; </span><a href="'+telHref(c.phone)+'">'+c.phone+'</a></footer>\n'+
 '<div class="sticky"><a href="'+telHref(c.phone)+'">&#128222; Call</a><a href="#quote">'+(c.cta2||'Free estimate')+'</a></div>\n'+(c.motion?mjs():'')+'</body>\n</html>\n';
}
root.ALVGEN=gen;
if(typeof module!=='undefined')module.exports=gen;
})(typeof window!=='undefined'?window:this);
