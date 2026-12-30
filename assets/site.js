(function(){"use strict";
var C=window.SITE_CONFIG||{},P=window.PRODUCTS||{},M=document.documentElement.classList.contains("m"),UP=document.body.dataset.up;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var gbp=function(v){return "£"+v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,",")};
var esc=function(t){var d=document.createElement("div");d.textContent=t;return d.innerHTML.replace(/"/g,"&quot;")};
/* ---- καλάθι */
var mem=[];
function load(){try{var a=JSON.parse(localStorage.getItem("am-cart")||"[]");return a.filter(function(x){return x&&P[x.s]&&P[x.s].st})}catch(e){return mem}}
function save(c){mem=c;try{localStorage.setItem("am-cart",JSON.stringify(c))}catch(e){}count();draw()}
function variant(p,o){return p.v.filter(function(v){return v.o.every(function(x){return o.indexOf(x)>-1})})[0]}
function unit(x){var p=P[x.s],v=p.v.length&&variant(p,x.o);return v?v.p:p.p}
function label(x){var p=P[x.s];return p.o.map(function(o){var q=o.s.filter(function(k){return x.o.indexOf(k.i)>-1})[0];return q?o.t+": "+q.t:""}).filter(Boolean)}
function count(){var n=load().reduce(function(a,x){return a+x.q},0);$$("[data-count]").forEach(function(e){e.textContent=n})}
function add(s,o,q){var c=load(),k=s+"|"+o.join(),h=c.filter(function(x){return x.s+"|"+x.o.join()===k})[0];if(h)h.q=Math.min(99,h.q+q);else c.push({s:s,o:o,q:q});save(c)}
function items(){return load().map(function(x,i){var p=P[x.s];return '<li class="it" data-i="'+i+'"><img src="'+UP+p.img[0][0]+'" alt=""><div><a href="'+UP+"product-page/"+x.s+'">'+esc(p.n)+"</a>"+label(x).map(function(l){return "<small>"+esc(l)+"</small>"}).join("")+'<span class="q"><button type="button" data-q="-1" aria-label="Decrement">−</button><span>'+x.q+'</span><button type="button" data-q="1" aria-label="Increment">+</button></span> <button type="button" class="rm">Remove</button></div><strong>'+gbp(unit(x)*x.q)+"</strong></li>"}).join("")}
var total=function(){return load().reduce(function(a,x){return a+unit(x)*x.q},0)};
document.addEventListener("click",function(e){var b=e.target.closest(".it button");if(!b)return;var c=load(),i=+b.closest(".it").dataset.i;if(b.dataset.q){c[i].q=Math.max(1,Math.min(99,c[i].q+ +b.dataset.q))}else c.splice(i,1);save(c)});
function draw(){var r=$("[data-cart]");if(r){r.classList.toggle("none",!load().length);$("ul",r).innerHTML=items();$(".sum",r).innerHTML="<p><span>Subtotal</span><span>"+gbp(total())+'</span></p><p class="tot"><span>Total</span><span>'+gbp(total())+'</span></p><small>Shipping is confirmed by email.</small><button type="button" class="co">Checkout</button>';if(!load().length)$(".order",r).hidden=true}
 var s=$(".side .ls");if(s){s.innerHTML=items()||"<li>Cart is empty</li>";$(".side .t").textContent=gbp(total())}}
document.addEventListener("click",function(e){if(e.target.closest(".co"))order()});
function order(){var o=$(".order");if(!o||!load().length)return;o.hidden=false;o.scrollIntoView({behavior:"smooth"});$("input",o).focus({preventScroll:true})}
/* ---- παράθυρα */
var last;
function veil(cls,html){close();last=document.activeElement;var v=document.createElement("div");v.className="veil "+cls;v.innerHTML=html;document.body.appendChild(v);document.body.style.overflow="hidden";v.addEventListener("click",function(e){if(e.target===v||e.target.closest(".x")||cls==="lb")close()});var f=$("button,a",v);if(f)f.focus();return v}
function close(){var v=$(".veil");if(v){v.remove();document.body.style.overflow="";if(last&&last.focus)last.focus()}}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){close();$("header").classList.remove("open")}
 if(e.key==="Tab"){var v=$(".veil");if(v){var f=$$("a,button:not(:disabled),input,select",v);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){f[f.length-1].focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){f[0].focus();e.preventDefault()}}}});
function side(){veil("",'<div class="side" role="dialog" aria-modal="true" aria-label="Cart"><button type="button" class="x" aria-label="Close">×</button><h2>Cart</h2><ul class="ls"></ul><div class="sum"><p><span>Subtotal</span><span class="t"></span></p></div><a class="go" href="'+UP+'cart-page">View Cart</a></div>');draw()}
/* ---- επιλογές προϊόντος */
function bind(root,s,onImg){var p=P[s],f=$(".frm",root);if(!f)return;
 function sel(){return p.o.map(function(o,i){var b=$('[data-o="'+i+'"]',f);if(!b)return 0;var r=$("select",b)||$("input:checked",b);return r&&r.value?+r.value:0})}
 f.addEventListener("change",function(e){var b=e.target.closest(".opt");if(!b)return;b.classList.remove("bad");var i=+b.dataset.o,id=+e.target.value,q=p.o[i].s.filter(function(x){return x.i===id})[0];if(q&&q.m!=null&&onImg)onImg(q.m);var v=p.v.length&&variant(p,sel());if(v)$(".price",root).innerHTML=v.w?"<s>"+gbp(v.w)+"</s> <span>"+gbp(v.p)+"</span>":"<span>"+gbp(v.p)+"</span>"});
 var qi=$(".qty input",f);$$(".qty button",f).forEach(function(b,i){b.addEventListener("click",function(){qi.value=Math.max(1,Math.min(99,(parseInt(qi.value,10)||1)+(i?1:-1)))})});
 function go(){var o=sel(),bad=false,e=$(".err",f);p.o.forEach(function(x,i){if(!o[i]&&p.g){bad=true;$('[data-o="'+i+'"]',f).classList.add("bad")}});if(bad){e.textContent="Select product options before adding to cart.";return false}e.textContent="";add(s,o.filter(Boolean),Math.max(1,Math.min(99,parseInt(qi.value,10)||1)));return true}
 var a=$(".buy",f),n=$(".now",f);if(a)a.addEventListener("click",function(){if(go())side()});if(n)n.addEventListener("click",function(){if(go())location.href=UP+"cart-page#checkout"})}
function form(p,k){return p.o.map(function(o,j){var lab=esc(o.t)+(p.g?" <b>*</b>":" (optional)");return o.k==="COLOR"?'<fieldset class="opt col-o" data-o="'+j+'"><legend>'+lab+"</legend>"+o.s.map(function(q){return '<label title="'+esc(q.t)+'"><input type="radio" name="q'+j+'" value="'+q.i+'"><i style="background:'+q.c+'"></i></label>'}).join("")+"</fieldset>":'<div class="opt" data-o="'+j+'"><label for="q'+j+'">'+lab+'</label><span class="sel"><select id="q'+j+'"><option value="">Select</option>'+o.s.map(function(q){return '<option value="'+q.i+'">'+esc(q.t)+"</option>"}).join("")+'</select><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></span></div>'}).join("")}
function quick(s){var p=P[s],v=veil("",'<div class="box" role="dialog" aria-modal="true" aria-label="'+esc(p.n)+'"><button type="button" class="x" aria-label="Close">×</button><img src="'+UP+p.img[0][0]+'" alt="'+esc(p.n)+'"><div class="det"><h1>'+esc(p.n)+'</h1><p class="price">'+(p.w?"<s>"+gbp(p.w)+"</s> ":"")+"<span>"+gbp(p.p)+'</span></p><form class="frm" onsubmit="return false">'+form(p)+(p.st?'<fieldset class="qty"><legend>Quantity <b>*</b></legend><div><button type="button" aria-label="Decrement">−</button><input type="text" inputmode="numeric" value="1" aria-label="Quantity"><button type="button" aria-label="Increment">+</button></div></fieldset><p class="err" role="alert"></p><button type="button" class="buy">Add to Cart</button>':'<button type="button" class="buy" disabled>Out of Stock</button>')+'</form><a class="more" href="'+UP+"product-page/"+s+'">View More Details</a></div></div>');bind(v,s,function(i){$(".box>img",v).src=UP+p.img[i][0]})}
$$(".card").forEach(function(c){var s=c.dataset.s,a=$(".add",c),q=$(".qv",c);if(q)q.addEventListener("click",function(){quick(s)});if(a&&!a.disabled)a.addEventListener("click",function(){if(P[s].o.length)quick(s);else{add(s,[],1);side()}})});
/* ---- σελίδα προϊόντος */
var pr=$("[data-product]");
if(pr){var big=$$(".big li",pr),th=$$(".th button",pr),dots=$(".dots",pr),cur=0;
 big.forEach(function(_,i){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Image "+(i+1));b.addEventListener("click",function(){show(i)});dots.appendChild(b)});
 var db=$$("button",dots);
 var show=function(i){cur=(i+big.length)%big.length;big.forEach(function(l,k){l.hidden=k!==cur;var v=$("video",l);if(v&&k!==cur)v.pause()});[th,db].forEach(function(z){z.forEach(function(b,k){if(k===cur)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")})})};
 show(0);th.forEach(function(b,i){b.addEventListener("click",function(){show(i)})});
 $$(".zoom",pr).forEach(function(b){b.addEventListener("click",function(){veil("lb",'<img src="'+b.dataset.full+'" alt="">')})});
 var x0=null;$(".big",pr).addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});$(".big",pr).addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>30)show(cur+(d<0?1:-1));x0=null});
 bind(pr,pr.dataset.product,show);
 var ds=$(".desc",pr),dv=$("div",ds);if(dv.scrollHeight>145){ds.classList.add("cl","long");$("button",ds).addEventListener("click",function(){this.textContent=ds.classList.toggle("cl")?"Read more":"Read less"})}
 var tb=$$("[role=tab]",pr),se=$$(".tabs section",pr);if(M)se.forEach(function(s){s.classList.remove("on")});
 tb.forEach(function(b,i){b.addEventListener("click",function(){tb.forEach(function(t,k){t.setAttribute("aria-selected",k===i);se[k].classList.toggle("on",k===i)})})});
 se.forEach(function(s){$("h2 button",s).addEventListener("click",function(){this.setAttribute("aria-expanded",s.classList.toggle("on"))})});
 try{var l=JSON.parse(sessionStorage.getItem("am-from")||"null");if(l){var c=$(".crumb",pr),sp=$("span",c);sp.insertAdjacentHTML("afterend",'<a href="'+UP+esc(l[0])+'">'+esc(l[1])+"</a><span> / </span>");$(".back",pr).href=UP+l[0]}}catch(e){}
}else{var g=$("main").id.slice(2);if(/^(store|shop|prints|t-shirts|originals-|copy-of)/.test(g))try{sessionStorage.setItem("am-from",JSON.stringify([g,document.title.split(" | ")[0]]))}catch(e){}}
/* ---- σελιδοποίηση */
$$(".pager").forEach(function(n){var g=document.getElementById(n.dataset.for),c=$$(".card",g),per=+(M?g.dataset.perm:g.dataset.per),N=Math.ceil(c.length/per),b=$$("button",n),nums=$$(".nums button",n),pg=1;
 function go(k,sc){pg=k;c.forEach(function(x,i){x.hidden=Math.floor(i/per)!==k-1});nums.forEach(function(x,i){if(i===k-1)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current")});$(".cnt",n).textContent=k+" / "+N;b[0].disabled=k===1;b[b.length-1].disabled=k===N;if(sc&&g.getBoundingClientRect().top<0)g.scrollIntoView()}
 b[0].addEventListener("click",function(){go(pg-1,1)});b[b.length-1].addEventListener("click",function(){go(pg+1,1)});nums.forEach(function(x,i){x.addEventListener("click",function(){go(i+1,1)})});go(1)});
$$("[data-more]").forEach(function(b){var g=document.getElementById(b.dataset.more),c=$$(".card",g),per=+(M?g.dataset.perm:g.dataset.per),n=per,m=$("main"),rows=M?1:4,dy=M?347.8:311.1,h=parseFloat(getComputedStyle(m).minHeight),t=parseFloat(getComputedStyle(b).top);
 function go(){c.forEach(function(x,i){x.hidden=i>=n});var ex=(Math.ceil(Math.min(n,c.length)/rows)-Math.ceil(per/rows))*dy;m.style.minHeight=h+ex+"px";b.style.top=t+ex+"px";b.hidden=n>=c.length}
 b.addEventListener("click",function(){n+=per;go()});go()});
/* ---- εναλλαγή εικόνων */
$$(".slides").forEach(function(s){var im=$$("img",s),i=0,t;function go(k){i=(k+im.length)%im.length;im.forEach(function(x,j){x.classList.toggle("on",j===i)});$(".n",s).textContent=(i+1)+"/"+im.length}
 function run(){clearInterval(t);t=setInterval(function(){go(i+1)},3000)}
 s.addEventListener("click",function(e){go(i+(e.target.closest(".pv")?-1:1));run()});
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)new IntersectionObserver(function(e){e[0].isIntersecting?run():clearInterval(t)}).observe(s)});
/* ---- παράλλαξη φόντου: 20 % της απόστασης της ενότητας από την κορυφή, όπως στο πρωτότυπο */
var pb=$$(".hero,.who");if(!M&&pb.length&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var tk=0,pa=function(){tk=0;pb.forEach(function(b){b.style.backgroundPosition="center calc(50% + "+(b.getBoundingClientRect().top*.2).toFixed(1)+"px)"})};addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(pa)},{passive:true});addEventListener("resize",pa);pa()}
/* ---- μενού κινητού */
var hd=$("header"),bg=$(".burger");bg.addEventListener("click",function(){bg.setAttribute("aria-expanded",hd.classList.toggle("open"))});
$("#menu").addEventListener("click",function(e){if(M&&e.target.id==="menu")hd.classList.remove("open")});
if(M){var st=$("#menu ul ul").parentNode;$("a",st).addEventListener("click",function(e){var u=$("ul",st);if(!u.classList.contains("sh")){e.preventDefault();u.classList.add("sh")}})}
/* ---- βίντεο: το YouTube φορτώνει με το πάτημα */
$$(".yt").forEach(function(b){b.style.backgroundImage="url(https://i.ytimg.com/vi/"+b.dataset.yt+"/hqdefault.jpg)";b.addEventListener("click",function(){b.outerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&playsinline=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'})});
/* ---- φόρμες */
$$("form[data-form]").forEach(function(f){var k=f.dataset.form,msg=$(".msg",f);f.addEventListener("submit",function(e){e.preventDefault();if(f.elements._hp.value)return;
 var bad=$$("[required]",f).filter(function(x){return !x.value.trim()||!x.checkValidity()})[0];if(bad){msg.textContent=bad.type==="email"?"Enter an email address like example@mysite.com.":"Please fill in the required fields.";bad.focus();return}
 var d={};$$("[name]",f).forEach(function(x){if(x.name!=="_hp")d[x.name]=x.value.trim()});
 var lines=k==="order"?load().map(function(x){return x.q+" x "+P[x.s].n+(label(x).length?" ("+label(x).join(", ")+")":"")+" - "+gbp(unit(x)*x.q)}):[];
 var sub=k==="order"?"Order request - "+d.name:"Newsletter sign-up",body=k==="order"?lines.join("\n")+"\n\nTotal: "+gbp(total())+"\n\nName: "+d.name+"\nEmail: "+d.email+"\nPhone: "+d.phone+"\nAddress: "+d.address+"\n\n"+d.message:"Please add me to the newsletter: "+d.email;
 if(!C.formUrl){location.href="mailto:"+C.email+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);msg.textContent="Your email app opens with the message ready. Press send to complete it.";return}
 var fd=new FormData();fd.append("_key",C.formKey);fd.append("_to",C.email);fd.append("_lang","en");fd.append("name",d.name||"Newsletter");fd.append("email",d.email);fd.append("phone",d.phone||"");fd.append("subject",sub);fd.append("message",body);
 var b=$("button",f);b.disabled=true;msg.textContent="Sending...";fetch(C.formUrl,{method:"POST",body:fd}).then(function(r){return r.json()}).then(function(r){if(r.result!=="success")throw 0;msg.textContent="Thanks for submitting!";if(k==="order")try{localStorage.removeItem("am-cart")}catch(e){}f.reset()}).catch(function(){msg.textContent="The message was not sent. Please email "+C.email+"."}).then(function(){b.disabled=false})})});
count();draw();if(location.hash==="#checkout"&&$("[data-cart]"))order();
})();
