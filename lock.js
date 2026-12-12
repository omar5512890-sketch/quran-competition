/* قفل التسجيل بعد 25 شعبان 1448 (الثلاثاء 2 فبراير 2027) */
(function(){
var T=new Date(2027,1,2,23,59,59).getTime();
function lock(){
  var f=document.getElementById('form');if(!f)return;
  Array.prototype.forEach.call(f.querySelectorAll('input,select,button'),function(e){e.disabled=true;});
  var b=document.getElementById('sub');if(b)b.textContent='انتهى باب التسجيل';
  var m=document.getElementById('msg');if(m){m.className='err';m.textContent='انتهى باب التسجيل في المسابقة.';}
}
function chk(){if(Date.now()>T){lock();return true;}return false;}
if(!chk()){var iv=setInterval(function(){if(chk())clearInterval(iv);},1000);}
})();
