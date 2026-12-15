var EXT='jpg';
var P=[
{name:'نور الشمس',cat:'هوية',dir:'noor-el-shams',n:2,desc:'هوية بصرية كاملة لعلامة نور الشمس.',client:'نور الشمس',year:'٢٠٢٦',work:'شعار، ألوان، مطبوعات'},
{name:'منتخب مصر',cat:'كورة',dir:'egypt-national-team',n:4,desc:'تصميمات عن منتخب مصر.',client:'عمل شخصي',year:'٢٠٢٦',work:'تصميم سوشيال، بوسترات'},
{name:'الأرجنتين',cat:'كورة',dir:'argentina',n:6,desc:'تصميمات عن منتخب الأرجنتين.',client:'عمل شخصي',year:'٢٠٢٦',work:'تصميم سوشيال، بوسترات'},
{name:'نادي الزمالك',cat:'كورة',dir:'zamalek',n:5,desc:'تصميمات لنادي الزمالك.',client:'نادي الزمالك',year:'٢٠٢٦',work:'تصميم سوشيال، بوسترات'},
{name:'يوم المباراة',cat:'كورة',dir:'match-day',n:17,desc:'تصميمات يوم المباراة.',client:'عمل شخصي',year:'٢٠٢٦',work:'تصميم يوم المباراة'},
{name:'باكدج العمرة',cat:'عمرة',dir:'umrah-package',n:7,desc:'تصميمات باكدج العمرة.',client:'شركة سياحة',year:'٢٠٢٦',work:'إعلانات، بروشور، سوشيال'},
{name:'بورش',cat:'تصميم رئيسي',dir:'porsche',n:2,desc:'تصميم رئيسي لبورش.',client:'عمل شخصي',year:'٢٠٢٦',work:'تصميم رئيسي'},
{name:'شيبسي',cat:'باكدجنج',dir:'chipsy',n:7,desc:'تصميم باكدجنج لشيبسي.',client:'عمل شخصي',year:'٢٠٢٥',work:'باكدجنج، موك أب'},
{name:'نسكافيه',cat:'سوشيال ميديا',dir:'nescafe',n:5,desc:'تصميمات سوشيال ميديا لنسكافيه.',client:'عمل شخصي',year:'٢٠٢٦',work:'سوشيال ميديا'}];
function src(p,k){return 'images/'+p.dir+'/'+k+'.'+EXT}
var cats=["الكل","هوية","كورة","عمرة","تصميم رئيسي","باكدجنج","سوشيال ميديا"];
var SAY=["صبر جميل","ماشي بالبركة","الشغل على أصوله","سيبها على الله","مفيش أحسن من كده","ركّز في الطريق"];
var m=document.getElementById('mq'),mh='';for(var k=0;k<2;k++)SAY.concat(SAY).forEach(function(s){mh+='<span>'+s+'</span>'});m.innerHTML=mh;
var grid=document.getElementById('grid'),gh='';
P.forEach(function(p,i){gh+='<button class="st" data-c="'+p.cat+'" data-i="'+i+'"><div class="thumb c'+(i%6)+'"><img src="'+src(p,1)+'" alt="'+p.name+'" loading="lazy"></div><h3>'+p.name+'</h3><span>'+p.cat+'</span></button>'});
grid.innerHTML=gh;
grid.addEventListener('error',function(e){if(e.target.tagName=='IMG')e.target.remove()},true);
var ch=document.getElementById('chips'),chh='';
cats.forEach(function(c,i){chh+='<button aria-pressed="'+(i==0)+'">'+c+'</button>'});ch.innerHTML=chh;
ch.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 ch.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 grid.querySelectorAll('.st').forEach(function(s){s.hidden=!(b.textContent=='الكل'||s.dataset.c==b.textContent)})});
var ov=document.getElementById('ov'),last=null;
function openM(i){var p=P[i];last=document.activeElement;
 var g=document.getElementById('mg');g.innerHTML='';
 for(var k=1;k<=p.n;k++){var im=new Image();im.alt=p.name+' '+k;im.loading='lazy';im.src=src(p,k);
  im.onerror=function(){this.remove();if(!g.querySelector('img')){var h=document.createElement('p');h.className='hint';h.textContent='ضيف الصور في فولدر images/'+p.dir+'/ بأسماء 1.'+EXT+' و2.'+EXT+' وهكذا.';g.appendChild(h)}};
  g.appendChild(im)}
 document.getElementById('mt').textContent=p.name;document.getElementById('md').textContent=p.desc;
 document.getElementById('mdl').innerHTML='<dt>العميل</dt><dd>'+p.client+'</dd><dt>السنة</dt><dd>'+p.year+'</dd><dt>الشغل</dt><dd>'+p.work+'</dd>';
 ov.classList.add('on');document.getElementById('x').focus()}
function closeM(){ov.classList.remove('on');if(last)last.focus()}
grid.addEventListener('click',function(e){var s=e.target.closest('.st');if(s)openM(+s.dataset.i)});
document.getElementById('x').addEventListener('click',closeM);
document.getElementById('mgo').addEventListener('click',closeM);
ov.addEventListener('click',function(e){if(e.target===ov)closeM()});
addEventListener('keydown',function(e){if(e.key=='Escape'&&ov.classList.contains('on'))closeM()});

var EYE="<svg viewBox='0 0 40 40'><circle cx='20' cy='20' r='18' fill='#1B5FD1' stroke='#fff' stroke-width='2'/><circle cx='20' cy='20' r='12' fill='#fff'/><circle cx='20' cy='20' r='8' fill='#19C3E6'/><circle cx='20' cy='20' r='4' fill='#0f0f10'/></svg>";
var PAL=['#E31B23','#FFD500','#00A651','#19C3E6'];
var cur=document.createElement('div');cur.id='cur';cur.setAttribute('aria-hidden','true');cur.innerHTML=EYE;document.body.appendChild(cur);
function trail(x,y){var p=document.createElement('span');p.className='pt';p.style.cssText='left:'+x+'px;top:'+y+'px;background:'+PAL[Math.random()*4|0];document.body.appendChild(p);var dx=(Math.random()-.5)*40,dy=(Math.random()-.3)*40;p.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:.95},{transform:'translate('+dx+'px,'+dy+'px) scale(.2) rotate(200deg)',opacity:0}],{duration:750,easing:'ease-out'}).onfinish=function(){p.remove()}}
function burst(x,y){for(var i=0;i<16;i++){(function(i){var p=document.createElement('span'),s=8+Math.random()*8;p.className='pt';p.style.cssText='left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+s+'px;background:'+PAL[i%4];document.body.appendChild(p);var a=Math.random()*6.28,r=40+Math.random()*70;p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*r+'px,'+Math.sin(a)*r+'px) rotate(300deg)',opacity:1,offset:.55},{transform:'translate('+Math.cos(a)*r*1.1+'px,'+(Math.sin(a)*r+70)+'px) rotate(500deg)',opacity:0}],{duration:900,easing:'ease-out'}).onfinish=function(){p.remove()}})(i)}}
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(fine){document.body.classList.add('fine');var mx=-99,my=-99,cx=-99,cy=-99,lt=0;
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;cur.style.opacity=1;cur.classList.toggle('hot',!!(e.target.closest&&e.target.closest('a,button')));});
addEventListener('mousedown',function(){cur.classList.add('dn');burst(mx,my)});
addEventListener('mouseup',function(){cur.classList.remove('dn')});
(function f(){cx+=(mx-cx)*.28;cy+=(my-cy)*.28;var r=Math.max(-25,Math.min(25,(mx-cx)*.8));cur.style.transform='translate('+(cx-18)+'px,'+(cy-18)+'px) rotate('+r+'deg)';requestAnimationFrame(f)})();}
function count(el){var n=+el.dataset.n,t0=null;(function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1300);el.textContent=Math.round(n*k).toLocaleString('ar-EG');if(k<1)requestAnimationFrame(f)})(performance.now())}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.n)count(e.target);io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.st,.route li,.lic,.plate,.sec h2').forEach(function(el){el.classList.add('rv');io.observe(el)});
document.querySelectorAll('.odo strong').forEach(function(el){io.observe(el)});
(function(){var d=['zamalek','argentina','egypt-national-team','match-day','chipsy','umrah-package'];
var w=document.createElement('div');w.id='wallbg';w.setAttribute('aria-hidden','true');var h='';
for(var i=0;i<48;i++)h+='<img src="images/'+d[(i+Math.floor(i/8))%6]+'/1.jpg" alt="">';
w.innerHTML=h;document.body.appendChild(w)})();
