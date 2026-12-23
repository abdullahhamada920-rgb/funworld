const API='https://steep-firefly-e066.abdullahhamada920.workers.dev';
const result=document.getElementById('result');let busy=false,last='';
async function scan(qr){
 if(busy||!qr||qr===last)return;busy=true;last=qr;
 result.textContent='جاري التحقق...';
 try{
  const r=await fetch(API+'/api/scan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({qr})});
  const d=await r.json();
  if(!d.ok||!d.child){result.innerHTML='❌ '+(d.child===undefined&&d.ok?'الـ Worker لسه بالكود القديم، اعمل Deploy للجديد':d.msg)}
  else{const c=d.child;
   result.innerHTML='✅ اتسجل حضوره<br>'+(c.photo_url?'<img class="kid" src="'+c.photo_url+'"><br>':'')+
   '<span style="font-size:26px">'+c.name+'</span> ('+c.age+' سنين)<br>ولي الأمر: '+c.parent_name+'<br>'+c.phone+
   '<a class="call" href="tel:'+c.phone+'">📞 اتصال بولي الأمر</a>';
   navigator.vibrate&&navigator.vibrate(150);
  }
 }catch(e){result.textContent='مش قادر أوصل للسيرفر'}
 setTimeout(()=>{busy=false;last=''},2500);
}
document.getElementById('go').onclick=()=>scan(document.getElementById('code').value.trim());
(async()=>{
 try{
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
  const v=document.getElementById('cam');v.srcObject=stream;
  if(!('BarcodeDetector' in window)){result.textContent='المتصفح ده مش بيدعم المسح، اكتب الكود يدوي';return}
  const det=new BarcodeDetector({formats:['qr_code']});
  setInterval(async()=>{try{const codes=await det.detect(v);if(codes[0])scan(codes[0].rawValue)}catch(e){}},500);
 }catch(e){result.textContent='الكاميرا مش متاحة، اكتب الكود يدوي'}
})();
