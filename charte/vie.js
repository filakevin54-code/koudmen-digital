/* Charte Koudmen : le ciel suit l'heure de Martinique, les scènes vivent, tout s'arrête hors écran. */
(function(){
var CALME=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=function(x,a,b){return Math.max(a,Math.min(b,x))};
var CI=[[0,'#071130','#1c2f5c'],[4.8,'#0d1a40','#3a3f73'],[6,'#5b4a86','#ff9e6b'],[7.2,'#5fb4d8','#ffe2b0'],[10,'#2f9fd6','#c9f0ea'],[15,'#2f97cf','#d4f1e2'],[16.6,'#4a86bd','#ffd591'],[17.8,'#6d3a74','#ff8a4f'],[18.8,'#1d1c4d','#8a4a72'],[20,'#071130','#1c2f5c'],[24.1,'#071130','#1c2f5c']];
function mix(a,b,t){return 'rgb('+[1,3,5].map(function(i){return Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t)}).join()+')'}
function ciel(s,x){var i=1;while(CI[i][0]<x)i++;var a=CI[i-1],b=CI[i],t=(x-a[0])/(b[0]-a[0]),q=s.querySelectorAll('linearGradient stop'),f=(x-5.8)/12.3,jour=f>-.1&&f<1.1,n=((x-18+24)%24)/11.8,k=jour?f:n;
 q[0].setAttribute('stop-color',mix(a[1],b[1],t));q[1].setAttribute('stop-color',mix(a[2],b[2],t));
 s.querySelector('.as').setAttribute('transform','translate('+(214+cl(k,0,1)*126)+' '+(150-Math.sin(Math.PI*cl(k,-.1,1.1))*106)+') scale('+(jour?1:.8)+')');
 s.querySelector('.dq').setAttribute('fill',jour?mix('#ff6a3c','#ffd766',cl(Math.min((x-5.8)/1.8,(18-x)/1.8),0,1)):'#f7efd2');
 var nuit=1-cl(Math.min((x-5)/1.6,(19.4-x)/1.6),0,1);s.querySelector('.et').setAttribute('opacity',nuit);s.querySelector('.nu').setAttribute('opacity',1-nuit*.85);s.querySelector('.ob').setAttribute('opacity',nuit*.16)}
function heure(){var d=new Date(Date.now()-4*36e5);return d.getUTCHours()+d.getUTCMinutes()/60}
var SC=[].slice.call(document.querySelectorAll('.k-sc'));
SC.forEach(function(s){ciel(s,heure())});setInterval(function(){SC.forEach(function(s){ciel(s,heure())})},6e4);
if(CALME||!window.IntersectionObserver)return;
/* à l'ouverture, le ciel de la première scène défile jusqu'à l'heure réelle */
if(SC[0]){var h=heure(),d0=Math.max(0,h-5),t0=performance.now();(function pas(t){var e=cl((t-t0)/1900,0,1);ciel(SC[0],d0+(h-d0)*(1-Math.pow(1-e,3)));if(e<1)requestAnimationFrame(pas)})(t0)}
/* pause hors écran, et entrée une seule fois */
var IO=new IntersectionObserver(function(v){v.forEach(function(e){e.target.classList.toggle('k-dort',!e.isIntersecting)})},{rootMargin:'80px'});
document.querySelectorAll('.k-sc,.k-ico').forEach(function(e){IO.observe(e)});
var IV=new IntersectionObserver(function(v){v.forEach(function(e){if(!e.isIntersecting)return;IV.unobserve(e.target);var x=e.target;x.classList.add('vu');if(x.classList.contains('k-av')){x.classList.add('k-en');x.classList.remove('k-av','k-pair');setTimeout(function(){x.classList.remove('k-en')},900)}if(x._go)x._go()})},{threshold:.12});
document.querySelectorAll('[data-entre]').forEach(function(e,i){if(e.getBoundingClientRect().top>innerHeight*.92){e.classList.add('k-av');if(i%2)e.classList.add('k-pair')}IV.observe(e)});
/* éclats de madras */
var cv=null,P=[],COL=['#f2b632','#c8412b','#2f8a4d','#fff6e0'];
function eclats(x,y,n){if(!cv){cv=document.createElement('canvas');cv.className='k-cv';var d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;cv.getContext('2d').scale(d,d);document.body.appendChild(cv);P=[];var c=cv.getContext('2d'),av=performance.now();requestAnimationFrame(function f(t){var dt=Math.min(.04,(t-av)/1e3);av=t;c.clearRect(0,0,innerWidth,innerHeight);P=P.filter(function(o){o.a+=dt;if(o.a>o.v)return false;o.vy+=430*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;c.globalAlpha=Math.min(1,(1-o.a/o.v)*1.8);c.fillStyle=o.c;c.save();c.translate(o.x,o.y);c.rotate(o.a*o.k);c.scale(1,Math.cos(o.a*o.k*1.4));c.fillRect(-o.r,-o.r*.6,o.r*2,o.r*1.2);c.restore();return true});if(P.length)requestAnimationFrame(f);else{cv.remove();cv=null}})}
 for(var i=0;i<n&&P.length<200;i++){var z=Math.random()*6.28,v=60+Math.random()*250;P.push({x:x,y:y,vx:Math.cos(z)*v,vy:Math.sin(z)*v-150,r:3+Math.random()*3,k:3+Math.random()*6,a:0,v:.8+Math.random()*.8,c:COL[i%4]})}}
document.addEventListener('click',function(e){var s=e.target.closest('.k-lieu,.tile,.step');if(s&&!e.target.closest('a,button,input,textarea,label,video,summary'))eclats(e.clientX,e.clientY,20)});
/* haut de page : le colibri passe d'un avis à l'autre et chacun s'allume */
var H=document.querySelector('[data-scene=hamac]');
if(H){H.classList.add('anime');var A=[].slice.call(H.querySelectorAll('.av')),B=H.querySelector('.col'),X=[176,222,268,314],Y=[82,89,89,82],pos=[372,60];
 var va=function(a,ms,fin){var de=pos.slice(),t0=performance.now(),g=a[0]<de[0];(function f(t){var e=cl((t-t0)/ms,0,1),k=e<.5?2*e*e:1-2*(1-e)*(1-e);pos=[de[0]+(a[0]-de[0])*k,de[1]+(a[1]-de[1])*k-Math.sin(Math.PI*k)*14];B.setAttribute('transform','translate('+pos+')'+(g?' scale(-1 1)':''));if(e<1)requestAnimationFrame(f);else fin()})(t0)};
 var tour=function(i){if(H.classList.contains('k-dort'))return setTimeout(function(){tour(i)},600);if(i<4)va([X[i]+(i?-36:38),Y[i]+22],i?800:1500,function(){A[i].classList.add('ok');setTimeout(function(){tour(i+1)},650)});else va([258,120],1000,function(){setTimeout(function(){va([-60,40],1500,function(){A.forEach(function(a){a.classList.remove('ok')});pos=[400,50];setTimeout(function(){tour(0)},700)})},6000)})};
 B.setAttribute('transform','translate(400 50)');setTimeout(function(){tour(0)},900)}
/* l'exemple : l'avis tombe, la réponse s'écrit, le tampon se pose */
var G=document.querySelector('[data-exemple]');
if(G){var R=G.querySelector('.rep p'),T=G.querySelector('.k-tam'),O=G.querySelector('.ok');if(R&&T){var w=R.textContent.split(' ');R.textContent='';w.forEach(function(m){var s=document.createElement('span');s.textContent=m+' ';s.style.cssText='opacity:0;transition:opacity .25s';R.appendChild(s)});T.classList.add('att');O.style.cssText='opacity:0;transition:opacity .4s';
 G._go=function(){[].forEach.call(R.children,function(s,i){setTimeout(function(){s.style.opacity=1},500+i*55)});var f=700+w.length*55;setTimeout(function(){O.style.opacity=1},f);setTimeout(function(){T.classList.remove('att');T.classList.add('pose');var b=T.getBoundingClientRect();if(b.top>0&&b.bottom<innerHeight)eclats(b.left+b.width/2,b.top+b.height/2,36)},f+500)};IV.unobserve(G);IV.observe(G)}}
})();
