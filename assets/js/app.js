(function(){
"use strict";
var P=window.MRB_P||{};var WA="2250595996025";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")+"\u00a0FCFA"}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
var ICON={check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>'};

/* ---------- cart ---------- */
var KEY="mrb_cart_v2";
function getCart(){try{var c=JSON.parse(localStorage.getItem(KEY)||"[]");return c.filter(function(l){return P[l.id]&&l.q>0})}catch(e){return[]}}
function setCart(c){try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}renderCount();renderDrawer();if($("#cartpage"))renderCartPage()}
function count(){return getCart().reduce(function(a,l){return a+l.q},0)}
function totals(c){var t=0,o=0;c.forEach(function(l){var p=P[l.id];t+=p.p*l.q;o+=p.o*l.q});return{t:t,o:o,s:o-t}}
function addCart(id,q){var c=getCart(),f=c.filter(function(l){return l.id==id})[0];if(f)f.q=Math.min(99,f.q+q);else c.push({id:+id,q:q});setCart(c);$$(".cnt").forEach(function(e){e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")});toast(id,q)}
function setQty(id,q){var c=getCart();c.forEach(function(l){if(l.id==id)l.q=Math.max(0,Math.min(99,q))});setCart(c.filter(function(l){return l.q>0}))}
function renderCount(){var n=count();$$(".cnt").forEach(function(e){e.textContent=n;e.classList.toggle("has",n>0)})}
function lineHTML(l,big){var p=P[l.id];return '<div class="cl"><a href="'+p.s+'"><img src="'+p.i+'" alt="" loading="lazy" width="110" height="110"></a><div><div class="cl-b">'+esc(p.b||"Mr.Bricolage")+'</div><a class="cl-n" href="'+p.s+'">'+esc(p.n)+'</a><div><span class="qty"><button type="button" data-q="-1" data-id="'+l.id+'" aria-label="Retirer un">\u2212</button><input type="number" min="1" max="99" value="'+l.q+'" data-qi="'+l.id+'" aria-label="Quantit\u00e9"><button type="button" data-q="1" data-id="'+l.id+'" aria-label="Ajouter un">+</button></span></div><button type="button" class="rm" data-rm="'+l.id+'">Retirer</button></div><div class="cl-p price">'+fmt(p.p*l.q)+(p.o>p.p?'<div class="muted" style="font-weight:400;font-size:.82rem;text-decoration:line-through">'+fmt(p.o*l.q)+'</div>':'')+'</div></div>'}
function renderDrawer(){var b=$("#cartBody");if(!b)return;var c=getCart();if(!c.length){b.innerHTML='<div class="empty">'+ICON.bag+'<p><b>Votre panier est vide.</b></p><p style="margin-top:6px">Parcourez nos rayons pour trouver votre bonheur.</p></div>';$("#cartFoot").style.display="none";return}
 b.innerHTML=c.map(function(l){return lineHTML(l)}).join("");var t=totals(c);$("#cartFoot").style.display="";$("#cartTotal").textContent=fmt(t.t);var sv=$("#cartSave");if(sv){sv.textContent=t.s>0?"Vous \u00e9conomisez "+fmt(t.s):"";}}
document.addEventListener("click",function(e){var q=e.target.closest("[data-q]");if(q){var id=q.getAttribute("data-id"),l=getCart().filter(function(x){return x.id==id})[0];if(l)setQty(id,l.q+ +q.getAttribute("data-q"));return}
 var rm=e.target.closest("[data-rm]");if(rm){setQty(rm.getAttribute("data-rm"),0);return}
 var a=e.target.closest("[data-add]");if(a){e.preventDefault();var n=1,src=a.getAttribute("data-qsrc");if(src){var inp=$(src);n=Math.max(1,parseInt(inp&&inp.value,10)||1)}addCart(a.getAttribute("data-add"),n);if(a.classList.contains("add")){a.classList.add("ok");a.innerHTML=ICON.check;setTimeout(function(){a.classList.remove("ok");a.innerHTML=ICON.plus},1400)}}});
document.addEventListener("change",function(e){var i=e.target.closest("[data-qi]");if(i)setQty(i.getAttribute("data-qi"),parseInt(i.value,10)||1)});
var tt;function toast(id,q){var p=P[id],t=$("#toast");if(!t||!p)return;t.innerHTML='<img src="'+p.i+'" alt=""><div class="t-t"><b>Ajout\u00e9 au panier</b>'+(q>1?q+" \u00d7 ":"")+esc(p.n.length>34?p.n.slice(0,32)+"\u2026":p.n)+'</div><a href="panier.html">Voir</a>';t.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("on")},2800)}

/* ---------- drawers ---------- */
var ovl=$("#ovl");
function openD(id){var d=$(id);if(!d)return;closeAll();d.classList.add("on");ovl&&ovl.classList.add("on");document.body.style.overflow="hidden";if(id=="#cartDrawer")renderDrawer()}
function closeAll(){$$(".drawer.on,.filters.on").forEach(function(d){d.classList.remove("on")});ovl&&ovl.classList.remove("on");document.body.style.overflow=""}
document.addEventListener("click",function(e){var o=e.target.closest("[data-open]");if(o){e.preventDefault();openD(o.getAttribute("data-open"))}if(e.target.closest("[data-close]")||e.target===ovl)closeAll()});
document.addEventListener("keydown",function(e){if(e.key=="Escape"){closeAll();$$(".nav li.open").forEach(function(l){l.classList.remove("open")})}});

/* header */
var hdr=$(".hdr");function onS(){hdr&&hdr.classList.toggle("scrolled",scrollY>10)}addEventListener("scroll",onS,{passive:true});onS();
$$(".nav li.has-mega").forEach(function(li){var t;var b=$("button",li);li.addEventListener("mouseenter",function(){clearTimeout(t);li.classList.add("open");b.setAttribute("aria-expanded","true")});li.addEventListener("mouseleave",function(){t=setTimeout(function(){li.classList.remove("open");b.setAttribute("aria-expanded","false")},160)});b.addEventListener("click",function(){var o=li.classList.toggle("open");b.setAttribute("aria-expanded",o)})});

/* ---------- search suggest ---------- */
var LIST=Object.keys(P).map(function(k){var p=P[k];return{id:k,p:p,h:norm(p.n+" "+p.b+" "+p.c+" "+p.rn)}});
function find(q){var t=norm(q).split(/\s+/).filter(Boolean);if(!t.length)return[];return LIST.filter(function(x){return t.every(function(w){return x.h.indexOf(w)>-1})})}
$$("[data-search]").forEach(function(f){var inp=$("input",f),box=$(".suggest",f.parentNode),act=-1;
 function show(){var q=inp.value.trim();if(q.length<2){box.classList.remove("open");return}var r=find(q);act=-1;
  box.innerHTML=r.length?r.slice(0,6).map(function(x){return '<a href="'+x.p.s+'"><img src="'+x.p.i+'" alt=""><div><div class="sg-n">'+esc(x.p.n)+'</div><div class="sg-p">'+esc(x.p.b||"")+" \u00b7 "+fmt(x.p.p)+'</div></div></a>'}).join("")+'<a class="sg-all" href="recherche.html?q='+encodeURIComponent(q)+'">Voir les '+r.length+' r\u00e9sultats</a>':'<div class="sg-empty">Aucun produit pour \u00ab\u00a0'+esc(q)+'\u00a0\u00bb. Essayez \u00ab\u00a0perceuse\u00a0\u00bb ou \u00ab\u00a0plafonnier\u00a0\u00bb.</div>';box.classList.add("open")}
 inp.addEventListener("input",show);inp.addEventListener("focus",show);
 inp.addEventListener("keydown",function(e){var it=$$("a",box);if(!it.length)return;if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();act=(act+(e.key=="ArrowDown"?1:-1)+it.length)%it.length;it.forEach(function(a,i){a.classList.toggle("act",i==act)})}else if(e.key=="Enter"&&act>-1){e.preventDefault();location.href=it[act].getAttribute("href")}});
 document.addEventListener("click",function(e){if(!f.parentNode.contains(e.target))box.classList.remove("open")});
 f.addEventListener("submit",function(e){e.preventDefault();var q=inp.value.trim();location.href="recherche.html"+(q?"?q="+encodeURIComponent(q):"")})});

/* ---------- scrollers, tabs, reveal ---------- */
$$("[data-sc]").forEach(function(n){var s=$(n.getAttribute("data-sc"));$$("button",n).forEach(function(b){b.addEventListener("click",function(){s.scrollBy({left:(b.getAttribute("data-d")=="1"?1:-1)*s.clientWidth*.8,behavior:"smooth"})})})});
$$("[role=tablist]").forEach(function(tl){var tabs=$$("[role=tab]",tl);tabs.forEach(function(t){t.addEventListener("click",function(){tabs.forEach(function(x){x.setAttribute("aria-selected",x===t);var p=$("#"+x.getAttribute("aria-controls"));p&&p.classList.toggle("on",x===t)})})})});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});$$(".rv").forEach(function(e){io.observe(e)})}else $$(".rv").forEach(function(e){e.classList.add("in")});
setTimeout(function(){$$(".rv").forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add("in")})},60);

/* open status (Abidjan = UTC) */
function openNow(){var d=new Date(),h=d.getUTCHours()+d.getUTCMinutes()/60;return h>=9&&h<19}
$$("[data-openst]").forEach(function(e){var o=openNow();e.textContent=o?"Ouvert maintenant, jusqu\u2019\u00e0 19 h":"Ferm\u00e9, ouvre \u00e0 9 h";e.classList.toggle("closed",!o)});
$$("[data-opendot]").forEach(function(e){e.classList.toggle("on",openNow())});
$$("[data-opentxt]").forEach(function(e){e.textContent=openNow()?"Ouvert jusqu\u2019\u00e0 19 h":"Ouvre \u00e0 9 h"});
var today=(new Date().getUTCDay()+6)%7;$$(".hours tr").forEach(function(r,i){r.classList.toggle("today",i==today)});

/* hero video */
var hv=$(".hero video"),hb=$("#hplay");if(hv&&hb){var pp=function(){hb.innerHTML=hv.paused?'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>';hb.setAttribute("aria-label",hv.paused?"Lire la vid\u00e9o":"Mettre la vid\u00e9o en pause")};hb.addEventListener("click",function(){hv.paused?hv.play():hv.pause();});hv.addEventListener("play",pp);hv.addEventListener("pause",pp);if(matchMedia("(prefers-reduced-motion: reduce)").matches)hv.pause();pp()}

/* ---------- listing filters ---------- */
var L=$("#listing");if(L){var cards=$$(".card",L),gridEl=$(".lgrid",L);var qs=new URLSearchParams(location.search);
 var pmin=$("#pmin"),pmax=$("#pmax"),nmin=$("#nmin"),nmax=$("#nmax"),fill=$(".range .fill"),sort=$("#sort");var MIN=+pmin.min,MAX=+pmax.max;
 var q=qs.get("q")||"";if($("#qlabel")){$("#qlabel").textContent=q?"\u00ab\u00a0"+q+"\u00a0\u00bb":"tous nos produits";$$("[data-search] input").forEach(function(i){i.value=q})}
 var u=qs.get("u");if(u)$$('input[name=use]').forEach(function(c){if(c.value==u)c.checked=true});
 function vals(n){return $$('input[name='+n+']:checked').map(function(c){return c.value})}
 function syncRange(src){var a=+pmin.value,b=+pmax.value;if(a>b){if(src==pmin)pmin.value=a=b;else pmax.value=b=a}nmin.value=a;nmax.value=b;fill.style.left=(a-MIN)/(MAX-MIN)*100+"%";fill.style.right=(100-(b-MIN)/(MAX-MIN)*100)+"%"}
 function apply(){var br=vals("brand"),us=vals("use"),ry=vals("ray"),st=$("#fStock")&&$("#fStock").checked,pr=$("#fPromo")&&$("#fPromo").checked,a=+pmin.value,b=+pmax.value,qq=find(q).map(function(x){return x.id}),n=0;
  cards.forEach(function(c){var d=c.dataset,ok=(+d.p>=a&&+d.p<=b)&&(!br.length||br.indexOf(d.b)>-1)&&(!us.length||us.indexOf(d.u)>-1)&&(!ry.length||ry.indexOf(d.r)>-1)&&(!st||+d.s>0)&&(!pr||+d.d>0)&&(!q||qq.indexOf(d.i)>-1);c.classList.toggle("hide",!ok);if(ok)n++});
  var s=sort.value,arr=cards.slice();if(s!="rel")arr.sort(function(x,y){return s=="asc"?x.dataset.p-y.dataset.p:s=="desc"?y.dataset.p-x.dataset.p:y.dataset.d-x.dataset.d});else arr.sort(function(x,y){return x.dataset.o-y.dataset.o});arr.forEach(function(c){gridEl.appendChild(c)});
  $$("[data-count]").forEach(function(e){e.textContent=n+(n>1?" produits":" produit")});$(".noresult",L).classList.toggle("on",n==0);
  $$(".subnav button").forEach(function(bt){var v=bt.getAttribute("data-u");bt.classList.toggle("on",v?us.length==1&&us[0]==v:!us.length)});
  var chips=[];br.forEach(function(x){chips.push(['brand',x,x])});us.forEach(function(x){chips.push(['use',x,x])});ry.forEach(function(x){var l=$('input[name=ray][value="'+x+'"]');chips.push(['ray',x,l?l.getAttribute("data-l"):x])});if(st)chips.push(['stock','','En stock']);if(pr)chips.push(['promo','','En promotion']);if(a>MIN||b<MAX)chips.push(['price','',fmt(a)+" \u00e0 "+fmt(b)]);
  $(".actf",L).innerHTML=chips.map(function(c){return '<button type="button" data-k="'+c[0]+'" data-v="'+esc(c[1])+'">'+esc(c[2])+' \u00d7</button>'}).join("")+(chips.length?'<button type="button" class="clr" data-k="all">Tout effacer</button>':"")}
 L.addEventListener("change",function(e){if(e.target.matches("input[type=checkbox],select"))apply()});
 [pmin,pmax].forEach(function(r){r.addEventListener("input",function(){syncRange(r);apply()})});
 [nmin,nmax].forEach(function(r){r.addEventListener("change",function(){var v=Math.max(MIN,Math.min(MAX,parseInt(r.value,10)||0));(r==nmin?pmin:pmax).value=v;syncRange(r==nmin?pmin:pmax);apply()})});
 $(".actf",L).addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k,v=b.dataset.v;if(k=="all"||k=="price"){pmin.value=MIN;pmax.value=MAX;syncRange()}if(k=="all"){$$("input[type=checkbox]",L).forEach(function(c){c.checked=false})}else if(k=="stock")$("#fStock").checked=false;else if(k=="promo")$("#fPromo").checked=false;else if(k!="price")$$('input[name='+k+']').forEach(function(c){if(c.value==v)c.checked=false});apply()});
 $$(".subnav button").forEach(function(bt){bt.addEventListener("click",function(){var v=bt.getAttribute("data-u");$$('input[name=use]').forEach(function(c){c.checked=!!v&&c.value==v});apply()})});
 var fb=$$(".fbtn");fb.forEach(function(b){b.addEventListener("click",function(){$(".filters").classList.add("on");ovl.classList.add("on")})});
 syncRange();apply()}

/* ---------- product gallery ---------- */
var tr=$(".track");if(tr){var figs=$$("figure",tr),th=$$(".thumbs button"),dots=$$(".gdots i");
 function cur(){return Math.round(tr.scrollLeft/tr.clientWidth)}
 function mark(i){th.forEach(function(b,j){b.setAttribute("aria-current",i==j)});dots.forEach(function(d,j){d.classList.toggle("on",i==j)})}
 th.forEach(function(b,i){b.addEventListener("click",function(){tr.scrollTo({left:i*tr.clientWidth});mark(i)})});
 tr.addEventListener("scroll",function(){mark(cur())},{passive:true});
 if(matchMedia("(hover:hover)").matches)figs.forEach(function(f){var img=$("img",f);f.addEventListener("click",function(){f.classList.toggle("zoom");if(!f.classList.contains("zoom"))img.style.transformOrigin=""});f.addEventListener("mousemove",function(e){if(!f.classList.contains("zoom"))return;var r=f.getBoundingClientRect();img.style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"});f.addEventListener("mouseleave",function(){f.classList.remove("zoom")})});
 mark(0)}
$$("[data-step]").forEach(function(b){b.addEventListener("click",function(){var i=$(b.getAttribute("data-t"));i.value=Math.max(1,Math.min(99,(parseInt(i.value,10)||1)+ +b.getAttribute("data-step")))})});
$$(".morebtn").forEach(function(b){b.addEventListener("click",function(){var m=$(b.getAttribute("data-t"));var o=m.classList.toggle("open");b.textContent=o?"Afficher moins":"Lire la suite"})});

/* ---------- cart page ---------- */
function renderCartPage(){var w=$("#cartpage"),c=getCart(),t=totals(c);if(!w)return;
 if(!c.length){w.innerHTML='<div class="panel empty" style="grid-column:1/-1">'+ICON.bag+'<h2 style="color:var(--ink);margin-bottom:8px">Votre panier est vide</h2><p>Nos rayons vous attendent : outillage, luminaires, d\u00e9co, salle de bain et jardin.</p><p style="margin-top:20px"><a class="btn btn-red" href="index.html#univers">D\u00e9couvrir nos univers</a></p></div>';return}
 w.innerHTML='<div class="panel"><h2 style="font-size:1.4rem;margin-bottom:4px">'+count()+' article'+(count()>1?"s":"")+'</h2><p class="muted" style="font-size:.9rem">Prix TTC, stock du magasin Riviera 3.</p>'+c.map(function(l){return lineHTML(l,1)}).join("")+'</div><aside class="panel sum"><h2 style="font-size:1.3rem;margin-bottom:10px">R\u00e9capitulatif</h2><div class="row"><span>Sous-total</span><span class="price">'+fmt(t.o)+'</span></div>'+(t.s>0?'<div class="row save"><span>Remises des f\u00eates</span><span class="price">\u2212'+fmt(t.s)+'</span></div>':"")+'<div class="row"><span>Retrait en magasin</span><span>Gratuit</span></div><div class="row muted" style="font-size:.86rem"><span>Livraison \u00e0 Abidjan</span><span>Tarif selon commune</span></div><div class="row big"><span>Total TTC</span><span class="price">'+fmt(t.t)+'</span></div><a class="btn btn-red btn-block" style="margin-top:14px" href="commande.html" id="goCheckout">Passer commande</a><a class="btn btn-wa btn-block" style="margin-top:10px" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Bonjour Mr.Bricolage, j\u2019ai une question sur mon panier : "+c.map(function(l){return l.q+" x "+P[l.id].n}).join(", "))+'">Une question ? WhatsApp</a><p class="muted" style="font-size:.82rem;margin-top:14px">Paiement Orange Money, MTN MoMo, Moov Money, Wave ou en magasin.</p></aside>'}
renderCount();renderDrawer();renderCartPage();

/* ---------- checkout ---------- */
var CO=$("#checkout");if(CO){var c0=getCart();if(!c0.length){CO.className="";CO.innerHTML='<div class="panel empty">'+ICON.bag+'<h2 style="color:var(--ink);margin-bottom:8px">Votre panier est vide</h2><p><a class="btn btn-red" style="margin-top:14px" href="index.html#univers">Faire mes achats</a></p></div>'}else{
 var st=1,sumEl=$("#coSum");
 function drawSum(){var c=getCart(),t=totals(c),mode=($("input[name=mode]:checked")||{}).value;sumEl.innerHTML='<h2 style="font-size:1.2rem;margin-bottom:10px">Votre commande</h2>'+c.map(function(l){var p=P[l.id];return '<div class="recap-l"><span>'+l.q+' \u00d7 '+esc(p.n)+'</span><b class="price">'+fmt(p.p*l.q)+'</b></div>'}).join("")+(t.s>0?'<div class="row save"><span>Dont remises</span><span class="price">\u2212'+fmt(t.s)+'</span></div>':'')+'<div class="row"><span>'+(mode=="liv"?"Livraison Abidjan":"Retrait Riviera 3")+'</span><span>'+(mode=="liv"?"Confirm\u00e9e par WhatsApp":"Gratuit")+'</span></div><div class="row big"><span>Total TTC</span><span class="price">'+fmt(t.t)+'</span></div>'}
 function go(n){st=n;$$(".stp",CO).forEach(function(s,i){s.classList.toggle("on",i==n-1)});$$(".steps li",CO).forEach(function(s,i){s.classList.toggle("on",i<n)});var top=CO.getBoundingClientRect().top+scrollY-110;if(scrollY>top)scrollTo({top:top,behavior:"smooth"});drawSum()}
 function check(ids){var ok=true;ids.forEach(function(id){var i=$(id),f=i.closest(".fld"),v=i.value.trim(),good=v.length>0;if(i.type=="tel")good=v.replace(/\D/g,"").length>=10;f.classList.toggle("err",!good);if(!good&&ok){i.focus();ok=false}});return ok}
 $$("input[name=mode]").forEach(function(r){r.addEventListener("change",function(){$("#livBox").style.display=r.value=="liv"&&r.checked?"":"none";drawSum()})});
 $("#to2").addEventListener("click",function(){if($("input[name=mode]:checked").value=="liv"&&!check(["#coCommune","#coAdr"]))return;go(2)});
 $("#to3").addEventListener("click",function(){if(!check(["#coNom","#coTel"]))return;$("#mmTel").value=$("#coTel").value;go(3)});
 $$("[data-back]").forEach(function(b){b.addEventListener("click",function(){go(+b.getAttribute("data-back"))})});
 $$("input[name=pay]").forEach(function(r){r.addEventListener("change",function(){var v=r.value;$("#mmBox").style.display=v=="mag"?"none":"";$("#payBtn").textContent=v=="mag"?"Valider ma commande":"Payer "+fmt(totals(getCart()).t)})});
 $("#payBtn").addEventListener("click",function(){var pay=$("input[name=pay]:checked").value;if(pay!="mag"&&!check(["#mmTel"]))return;var m=$("#payModal");var lab={om:"Orange Money",mtn:"MTN MoMo",moov:"Moov Money",wave:"Wave",mag:"Paiement au retrait"}[pay];
  if(pay=="mag"){finish(lab);return}
  $("#payTitle").textContent="Validation "+lab;$("#payTxt").innerHTML="Simulation\u00a0: une demande de paiement de <b>"+fmt(totals(getCart()).t)+"</b> serait envoy\u00e9e au "+esc($("#mmTel").value)+". Aucun montant n\u2019est d\u00e9bit\u00e9.";m.classList.add("on");var pg=$("#payProg");pg.style.width="0";setTimeout(function(){pg.style.width="100%"},50);setTimeout(function(){m.classList.remove("on");finish(lab+" (simul\u00e9)")},3400)});
 function finish(lab){var c=getCart(),t=totals(c),mode=$("input[name=mode]:checked").value,d=new Date(),num="MRB-"+String(d.getFullYear()).slice(2)+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+Math.floor(1000+Math.random()*9000);
  var rec=mode=="liv"?"Livraison \u00e0 "+$("#coCommune").value+", "+$("#coAdr").value+($("#coCreneau").value?" ("+$("#coCreneau").value+")":""):"Retrait au magasin Riviera 3, face Cap Nord";
  var txt="Bonjour Mr.Bricolage, voici le r\u00e9capitulatif de ma commande "+num+" :\n"+c.map(function(l){var p=P[l.id];return "- "+l.q+" x "+p.n+" : "+fmt(p.p*l.q)}).join("\n")+"\nTotal TTC : "+fmt(t.t)+"\nR\u00e9ception : "+rec+"\nPaiement : "+lab+"\nNom : "+$("#coNom").value+"\nT\u00e9l\u00e9phone : "+$("#coTel").value;
  var wa="https://wa.me/"+WA+"?text="+encodeURIComponent(txt);
  CO.className="";CO.innerHTML='<div class="conf"><div class="okc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h1>Merci, '+esc($("#coNom").value.split(" ")[0])+'\u00a0!</h1><p class="muted">Votre commande est enregistr\u00e9e. Envoyez le r\u00e9capitulatif sur WhatsApp : un conseiller du magasin confirme la disponibilit\u00e9 et '+(mode=="liv"?"le cr\u00e9neau de livraison.":"vous pr\u00e9vient d\u00e8s qu\u2019elle est pr\u00eate au retrait.")+'</p><div class="onum" id="orderNum">'+num+'</div><div><a class="btn btn-wa" id="sendWa" target="_blank" rel="noopener" href="'+wa+'"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.1-4.7-4.1-4.8-4.3-.1-.2-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.1.3.6 1 1.3 1.6.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.8-.9c.2-.2.4-.2.6-.1l2 .9c.2.1.4.2.4.3.1.1.1.7-.1 1.3z"/></svg>Envoyer le r\u00e9capitulatif sur WhatsApp</a></div><div class="panel" id="recap"><h2 style="font-size:1.15rem;margin-bottom:8px">R\u00e9capitulatif</h2>'+c.map(function(l){var p=P[l.id];return '<div class="recap-l"><span>'+l.q+' \u00d7 '+esc(p.n)+'</span><b class="price">'+fmt(p.p*l.q)+'</b></div>'}).join("")+'<div class="recap-l"><span>R\u00e9ception</span><b>'+esc(rec)+'</b></div><div class="recap-l"><span>Paiement</span><b>'+esc(lab)+'</b></div><div class="recap-l" style="border:0;font-size:1.1rem"><span><b>Total TTC</b></span><b class="price">'+fmt(t.t)+'</b></div></div><p class="simnote" style="text-align:left"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span>Parcours de paiement simul\u00e9 pour la maquette : aucun paiement r\u00e9el n\u2019a \u00e9t\u00e9 effectu\u00e9.</span></p><a class="btn btn-line" href="index.html">Retour \u00e0 l\u2019accueil</a></div>';
  try{localStorage.removeItem(KEY)}catch(e){}renderCount();scrollTo({top:0,behavior:"smooth"})}
 drawSum()}}

/* ---------- WhatsApp forms (devis, location) ---------- */
$$("form[data-waform]").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();var ok=true;$$("[required]",f).forEach(function(i){var fl=i.closest(".fld"),g=i.value.trim().length>0;if(i.type=="tel")g=i.value.replace(/\D/g,"").length>=10;fl&&fl.classList.toggle("err",!g);if(!g&&ok){i.focus();ok=false}});if(!ok)return;
 var lines=[f.getAttribute("data-waform")];$$("[data-lab]",f).forEach(function(i){if(i.type=="radio"&&!i.checked)return;var v=i.value.trim();if(v)lines.push(i.getAttribute("data-lab")+" : "+v)});var out=$(f.getAttribute("data-out"));var wa="https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n"));
 out.innerHTML='<div class="okc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2 style="font-size:1.6rem;text-align:center">Demande pr\u00eate</h2><p class="muted" style="text-align:center;margin:8px 0 18px">Envoyez-la au magasin sur WhatsApp : un conseiller vous r\u00e9pond pendant les heures d\u2019ouverture.</p><div class="panel" style="white-space:pre-line;font-size:.92rem;margin-bottom:16px">'+esc(lines.slice(1).join("\n"))+'</div><a class="btn btn-wa btn-block" id="waGo" target="_blank" rel="noopener" href="'+wa+'">Envoyer sur WhatsApp</a>';out.style.display="block";f.style.display="none";var top=out.getBoundingClientRect().top+scrollY-120;scrollTo({top:top,behavior:"smooth"})})});
$$("[data-pick]").forEach(function(b){b.addEventListener("click",function(){var s=$("#rTool");if(s){s.value=b.getAttribute("data-pick");var t=$("#rentForm").getBoundingClientRect().top+scrollY-110;scrollTo({top:t,behavior:"smooth"})}})});
var rt=new URLSearchParams(location.search).get("outil");if(rt&&$("#rTool"))$("#rTool").value=rt;
var dv=new URLSearchParams(location.search).get("projet");if(dv)$$("input[name=ptype]").forEach(function(r){if(r.value==dv)r.checked=true});

/* ---------- compare slider ---------- */
$$(".cmp").forEach(function(c){var r=$("input",c),a=$(".after",c),h=$(".hnd",c);function s(){var v=r.value;a.style.clipPath="inset(0 0 0 "+v+"%)";h.style.left=v+"%"}r.addEventListener("input",s);s()});

/* map */
var mb=$(".mapbtn");if(mb)mb.addEventListener("click",function(){var f=document.createElement("iframe");f.title="Carte du magasin Mr.Bricolage Riviera 3";f.src=mb.getAttribute("data-src");f.setAttribute("referrerpolicy","no-referrer-when-downgrade");mb.parentNode.replaceChild(f,mb)});
/* plan zones */
$$(".plan .zone").forEach(function(z){z.addEventListener("click",function(){location.href=z.getAttribute("data-href")})});
})();
