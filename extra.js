/* ===== إضافات: زينة بتنوّر، عداد آخر التسجيل، مدفع بقوة أكبر ===== */
(function(){
var st=document.createElement('style');
st.textContent=
'.lights{position:absolute;top:0;left:0;right:0;height:34px;display:flex;justify-content:space-around;z-index:1;pointer-events:none}'+
'.lights i{width:11px;height:11px;border-radius:50%;display:block;animation:lt 1.2s ease-in-out infinite}'+
'.lights .c1{background:#1e88e5;color:#1e88e5}.lights .c2{background:#e53935;color:#e53935;animation-delay:.3s}'+
'.lights .c3{background:#1fb86e;color:#1fb86e;animation-delay:.6s}.lights .c4{background:#ffd600;color:#ffd600;animation-delay:.9s}'+
'@keyframes lt{0%,100%{opacity:.25;box-shadow:none}50%{opacity:1;box-shadow:0 0 10px 3px currentColor}}'+
'.sp div{animation:neon 4s linear infinite}.sp div+div{animation-delay:-2s}'+
'@keyframes neon{0%,100%{border-color:#1e88e5;box-shadow:0 0 0 3px #1e88e5,0 0 24px 6px #1e88e5}25%{border-color:#e53935;box-shadow:0 0 0 3px #e53935,0 0 24px 6px #e53935}50%{border-color:#1fb86e;box-shadow:0 0 0 3px #1fb86e,0 0 24px 6px #1fb86e}75%{border-color:#ffd600;box-shadow:0 0 0 3px #ffd600,0 0 24px 6px #ffd600}}'+
'#fw{position:fixed;inset:0;width:100%;height:100%;z-index:35;pointer-events:none}'+
'#flash{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 40%,#fff,#ffd54a 45%,transparent 75%)}'+
'#flash.on{animation:fx .7s ease-out}@keyframes fx{0%{opacity:.95}100%{opacity:0}}'+
'#scene.shk{animation:shk .6s}@keyframes shk{10%,50%,90%{transform:translate(-6px,3px)}30%,70%{transform:translate(6px,-3px)}}';
document.head.appendChild(st);

/* زينة بتنوّر أزرق وأحمر وأخضر وأصفر */
var b=document.querySelector('.bunt');
if(b){
  b.innerHTML='<path d="M0 4Q200 26 400 4" fill="none" stroke="#f4c542" stroke-width="1.5"/>';
  var L=document.createElement('div');L.className='lights';L.setAttribute('aria-hidden','true');
  var n=22,h='';
  for(var i=0;i<n;i++){var t=(i+.5)/n,y=Math.round(4+44*t*(1-t)-4);h+='<i class="c'+(i%4+1)+'" style="margin-top:'+y+'px"></i>';}
  L.innerHTML=h;b.parentNode.insertBefore(L,b.nextSibling);
}

/* عداد آخر موعد للتسجيل: 25 شعبان 1448 = الثلاثاء 2 فبراير 2027 */
var m=document.querySelector('main');
if(m){
  var s=document.createElement('section');s.className='card';
  s.innerHTML='<h2 id="rt">ينتهي التسجيل بعد</h2><div class="cd"><div><b id="rd">0</b><small>يوم</small></div><div><b id="rh">0</b><small>ساعة</small></div><div><b id="rm">0</b><small>دقيقة</small></div><div><b id="rs">0</b><small>ثانية</small></div></div><div class="note">آخر موعد للتسجيل: 25 شعبان 1448 هـ (الثلاثاء 2 فبراير 2027)، وقد يتغيّر يوم حسب رؤية الهلال.</div>';
  m.insertBefore(s,m.firstElementChild);
  var T=new Date(2027,1,2,23,59,59).getTime();
  var g=function(k){return document.getElementById(k);};
  var tk=function(){
    var d=T-Date.now();
    if(d<=0){g('rt').textContent='انتهى باب التسجيل';['rd','rh','rm','rs'].forEach(function(k){g(k).textContent='0';});return;}
    g('rd').textContent=Math.floor(d/864e5);g('rh').textContent=Math.floor(d/36e5)%24;g('rm').textContent=Math.floor(d/6e4)%60;g('rs').textContent=Math.floor(d/1e3)%60;
  };
  tk();setInterval(tk,1000);
}

/* ألعاب نارية على الشاشة كلها + وميض + اهتزاز */
var fw=document.createElement('canvas');fw.id='fw';document.body.appendChild(fw);
var fl=document.createElement('div');fl.id='flash';document.body.appendChild(fl);
var fx=fw.getContext('2d'),P=[],run=false,last=0;
function rz(){var d=window.devicePixelRatio||1;fw.width=innerWidth*d;fw.height=innerHeight*d;fx.setTransform(d,0,0,d,0,0);}
function burst(x,y,n,sp){
  var hu=Math.random()*360;
  for(var i=0;i<n;i++){var a=Math.random()*6.283,v=Math.random()*sp+sp*.25;
    P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:Math.random()<.25?'#fff':'hsl('+(hu+Math.random()*50)+',100%,60%)'});}
  if(!run){run=true;rz();last=performance.now();requestAnimationFrame(step);}
}
function step(now){
  var dt=Math.min((now-last)/1000,.05);last=now;
  fx.clearRect(0,0,innerWidth,innerHeight);fx.globalCompositeOperation='lighter';
  for(var i=P.length-1;i>=0;i--){
    var p=P[i];p.l-=dt*.55;if(p.l<=0){P.splice(i,1);continue;}
    p.vy+=260*dt;p.vx*=.985;p.vy*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;
    fx.globalAlpha=Math.min(1,p.l*1.4);fx.fillStyle=p.c;fx.beginPath();fx.arc(p.x,p.y,2.4,0,7);fx.fill();
  }
  fx.globalAlpha=1;fx.globalCompositeOperation='source-over';
  if(P.length)requestAnimationFrame(step);else run=false;
}
function show(){
  fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');
  var sc=document.getElementById('scene');if(sc){sc.classList.remove('shk');void sc.offsetWidth;sc.classList.add('shk');var r=sc.getBoundingClientRect();burst(r.left+r.width*.72,r.top+r.height*.3,240,340);}
  for(var k=1;k<=7;k++)(function(q){setTimeout(function(){burst(Math.random()*innerWidth,Math.random()*innerHeight*.6+40,100,300);},q*230);})(k);
  if(navigator.vibrate){try{navigator.vibrate([250,60,250,60,450]);}catch(e){}}
}

/* صوت مدفع أقوى مع فرقعات */
var cmp=null;
function C(){if(!cmp){cmp=AC.createDynamicsCompressor();cmp.threshold.value=-18;cmp.ratio.value=8;cmp.connect(AC.destination);}return cmp;}
function crack(t){
  var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=nb;f.type='highpass';f.frequency.value=1800;g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.0001,t+.07);
  s.connect(f);f.connect(g);g.connect(C());s.start(t,Math.random()*.5);s.stop(t+.1);
}
window.boom=function(big){
  if(big)show();
  try{audio();}catch(e){}
  if(!AC||muted)return;
  var t=AC.currentTime,d=big?2.4:1.1,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=nb;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(big?1400:700,t);f.frequency.exponentialRampToValueAtTime(50,t+d);
  g.gain.setValueAtTime(big?4:2.5,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(f);f.connect(g);g.connect(C());s.start(t);s.stop(t+d+.1);
  var o=AC.createOscillator(),og=AC.createGain();
  o.frequency.setValueAtTime(big?140:110,t);o.frequency.exponentialRampToValueAtTime(28,t+.7);
  og.gain.setValueAtTime(big?3.5:2.2,t);og.gain.exponentialRampToValueAtTime(.0001,t+.9);
  o.connect(og);og.connect(C());o.start(t);o.stop(t+1);
  if(big)for(var i=0;i<26;i++)crack(t+.25+i*.07+Math.random()*.05);
};
})();
