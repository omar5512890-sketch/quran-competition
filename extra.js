/* ===== إضافات: زينة بتنوّر، سطر آخر التسجيل، صوت مدفع أقوى ===== */
(function(){
var st=document.createElement('style');
st.textContent=
'.lights{position:absolute;top:0;left:0;right:0;height:34px;display:flex;justify-content:space-around;z-index:1;pointer-events:none}'+
'.lights i{width:11px;height:11px;border-radius:50%;display:block;animation:lt 1.2s ease-in-out infinite}'+
'.lights .c1{background:#1e88e5;color:#1e88e5}.lights .c2{background:#e53935;color:#e53935;animation-delay:.3s}'+
'.lights .c3{background:#1fb86e;color:#1fb86e;animation-delay:.6s}.lights .c4{background:#ffd600;color:#ffd600;animation-delay:.9s}'+
'@keyframes lt{0%,100%{opacity:.25;box-shadow:none}50%{opacity:1;box-shadow:0 0 10px 3px currentColor}}'+
'.dl{text-align:center;font-weight:900;font-size:clamp(20px,5.6vw,30px);margin:0 0 10px;background:linear-gradient(#fff3bd,#f4c542 55%,#c58a14);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}'+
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

/* سطر فوق التسجيل */
var fm=document.getElementById('form'),rg=fm&&fm.closest('section');
if(rg){var dl=document.createElement('div');dl.className='dl';dl.textContent='ينتهي التسجيل يوم 25 شعبان';rg.insertBefore(dl,rg.firstElementChild);}

/* وميض واهتزاز للمشهد */
var fl=document.createElement('div');fl.id='flash';document.body.appendChild(fl);
function show(){
  fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');
  var sc=document.getElementById('scene');if(sc){sc.classList.remove('shk');void sc.offsetWidth;sc.classList.add('shk');}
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
