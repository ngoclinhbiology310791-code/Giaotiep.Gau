"use strict";
/* ============================================================
   LỚP LUYỆN NẶNG ĐÔ — hiểu thật, nói thật, tự tin thật
   Cổng hiểu: chạm đúng chi tiết vừa nghe (chi tiết đổi mỗi lần).
   Cổng nói: micro nghe được, HOẶC ghi âm + nghe lại + tự đối chiếu,
   HOẶC bố mẹ xác nhận qua phép tính khi máy không có micro nào.
   Nút "con nói rồi" suông không qua được cổng ở app này.
   Máy không nghe rõ thì đổ cho máy. Sao chỉ cộng. Không màn hình thua.
   ============================================================ */
(function(){
/* Hình gấu hỏng hay tải thiếu không được kéo sập cả lớp luyện: trước đây
   gauTrang() chạy ngay lúc khởi động, trước mọi nút bấm, nên một file gau.js
   chưa về kịp (mạng chậm, GitHub Pages đang dựng) là thẻ Buổi luyện, Bốn
   chặng và Cứu nguy hiện ra mà bấm không đi đâu. Thiếu gấu thì dùng 🐻‍❄️. */
if (typeof window.gauTrang !== "function") window.gauTrang = function(pose, size){
  return '<span style="font-size:' + Math.round((size || 90) * .8) + 'px;line-height:1">🐻‍❄️</span>';
};
var C = state.conf = (state.conf && typeof state.conf==="object" && !Array.isArray(state.conf)) ? state.conf : {};
/* Chuẩn hóa theo kiểu chứ không chỉ "có hay chưa": dữ liệu cũ có thể thiếu
   conf hẳn, thiếu từng trường con (gates chưa có checkRetry thì cộng lên sẽ
   thành NaN), hoặc mang kiểu sai. Mọi trường con của conf phải có mặt ở đây. */
function confDefaults(c){
  function obj(k){ if(!c[k]||typeof c[k]!=="object"||Array.isArray(c[k])) c[k]={}; }
  function arr(k){ if(!Array.isArray(c[k])) c[k]=[]; }
  function num(o,k){ if(typeof o[k]!=="number"||!isFinite(o[k])) o[k]=0; }
  ["missions","srs","stuck","challenges","days"].forEach(obj);
  ["sessions","real","milestones","quiz"].forEach(arr);
  ["rescue","turns","heardSum","heardN"].forEach(function(k){ num(c,k); });
  obj("gates"); ["mic","rec","parent","check","checkRetry"].forEach(function(k){ num(c.gates,k); });
  if(!c.resume||typeof c.resume!=="object"||Array.isArray(c.resume)) c.resume=null;
  return c;
}
confDefaults(C);
/* Nút xóa tiến độ thay state mới, còn C vẫn là đối tượng cũ trong closure
   này. Xóa tại chỗ rồi gắn lại để mọi hàm đang giữ C thấy bản trống ngay. */
window.__resetConf=function(){
  Object.keys(C).forEach(function(k){ delete C[k]; });
  confDefaults(C); state.conf=C; LV=null;
  var sc=document.getElementById("streak-count"); if(sc) sc.textContent="0";
  if(typeof refreshSessionCard==="function") refreshSessionCard();
};
function persist(){ state.conf=C; save(); }
function today(){ return new Date().toISOString().slice(0,10); }
function plusDays(n){ var d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }
window.noteStuck=function(en,vi,why){
  if(!en) return; var k=sentKey(en);
  C.stuck[k]={en:en,vi:vi||"",why:why||"vấp",n:((C.stuck[k]||{}).n||0)+1,t:Date.now()};
  var cur=C.srs[k]; C.srs[k]={en:en,vi:vi||(cur&&cur.vi)||"",step:0,due:plusDays(1)};
  persist();
};
window.noteTurn=function(kind,score){ C.turns++; if(typeof score==="number"&&score>=0){C.heardSum+=score;C.heardN++;} persist(); };
window.noteQuiz=function(first,t){ C.quiz=C.quiz||[]; C.quiz.push({d:today(),first:first,t:t}); persist(); };

/* ---------- màn hình mới ---------- */
var wrap=document.querySelector(".wrap");
wrap.insertAdjacentHTML("beforeend",`
<section class="screen" id="scr-map"><div class="topbar"><button class="icon-btn" data-back2="home">⬅️</button>
<h2 class="ttl">🗺️ Bốn chặng nói chuyện</h2><span class="star-pill">⭐ <span class="js-stars">0</span></span></div>
<div id="map-body"></div></section>
<section class="screen" id="scr-luyen"><div class="topbar"><button class="icon-btn" id="lv-back">⬅️</button>
<h2 class="ttl" id="lv-title">Buổi luyện</h2><span class="star-pill" id="lv-prog"></span></div>
<div id="lv-body"></div></section>
<section class="screen" id="scr-settings"><div class="topbar"><button class="icon-btn" data-back2="home">⬅️</button>
<h2 class="ttl">⚙️ Cài đặt</h2></div><div id="settings-body"></div></section>`);
["map","luyen","settings"].forEach(function(s){ if(SCREENS.indexOf(s)<0) SCREENS.push(s); });
document.querySelectorAll("[data-back2]").forEach(function(b){ b.addEventListener("click",function(){ show(b.getAttribute("data-back2")); }); });

/* ---------- trang chủ: buổi luyện lên đầu ---------- */
var home=document.getElementById("home-modes");
/* Trang chính gọn một khung nhìn: nhiệm vụ hôm nay lên đầu cạnh buổi luyện,
   các mục còn lại là lưới, khu phụ huynh chỉ còn một nút nhỏ trên thanh trên. */
home.insertAdjacentHTML("beforebegin",'<div class="home-top" id="home-top"></div>');
var homeTop=document.getElementById("home-top");
homeTop.appendChild(document.getElementById("btn-daily"));
homeTop.insertAdjacentHTML("beforeend",`
<button class="mode-card lv-hero" id="card-session"><span class="memo" id="hero-bear"></span>
<span><span class="mt" id="session-title">💪 Buổi luyện hôm nay</span>
<span class="md" id="session-sub">Ôn câu cũ · 2 cuộc trò chuyện · phản xạ có đồng hồ</span></span></button>`);
home.insertAdjacentHTML("afterbegin",`
<button class="mode-card" id="card-map"><span class="memo">🗺️</span><span><span class="mt">Bốn chặng nói chuyện</span>
<span class="md">24 nhiệm vụ · thử thách cuối chặng</span></span></button>
<button class="mode-card" id="card-rescue"><span class="memo">🆘</span><span><span class="mt">Câu cứu nguy</span>
<span class="md">8 câu, không bao giờ bị bí</span></span></button>`);
/* Không nút phụ huynh hay bánh răng nào trên trang chính: màn cài đặt gọn
   (kiểm tra máy, chuyển tiến độ, xóa tiến độ) chỉ mở khi người lớn chạm
   giữ lâu vào dòng "Chào Gấu!" ở đầu trang. */
(function(){
  var el=$("home-hello"), timer=null;
  function stop(){ if(timer){ clearTimeout(timer); timer=null; } }
  el.addEventListener("pointerdown",function(){ stop();
    timer=setTimeout(function(){ timer=null; sfx("pop"); renderSettings(); show("settings"); },1200); });
  ["pointerup","pointerleave","pointercancel"].forEach(function(ev){ el.addEventListener(ev,stop); });
  el.addEventListener("contextmenu",function(e){ e.preventDefault(); });
})();
document.getElementById("hero-bear").innerHTML=gauTrang("hello",74);
["bear-face","bear-face2","mc-bear-face","mc-bear-face2"].forEach(function(id){ var e=$(id); if(e){ e.innerHTML=gauTrang("listen",92); e.classList.add("gau-face"); }});
function refreshSessionCard(){
  var t=$("session-title"), s=$("session-sub"); if(!t) return;
  var due=dueItems().length;
  if(C.resume){ t.textContent="▶️ Tiếp buổi luyện đang dở"; s.textContent="Mình giữ đúng chỗ Gấu dừng hôm trước. Mở ra là có một câu dễ để hai đứa mình lấy đà."; }
  else { t.textContent="💪 Buổi luyện hôm nay";
    s.textContent=(due?due+" câu cũ quay lại · ":"")+"2 cuộc trò chuyện · phản xạ có đồng hồ"; }
}
function dueItems(){ var t=today(); return Object.keys(C.srs).map(function(k){return C.srs[k]}).filter(function(x){return x.due<=t}); }

/* ---------- bản đồ chặng ---------- */
function missionState(i){ return C.missions[i]||{plays:0,hint:3}; }
function renderMap(){
  var h="";
  STAGES.forEach(function(st,si){
    var ms=MISSIONS.map(function(m,i){return {m:m,i:i}}).filter(function(x){return x.m[0]===st.n});
    var done=ms.filter(function(x){return missionState(x.i).plays>0}).length;
    h+='<div class="card lv-stage"><div class="lv-stage-h"><div><b>'+st.t+'</b><div class="parent-note" style="margin:2px 0 0">'+st.sub+' · đồng hồ phản xạ '+st.reflex+' giây</div></div><span class="star-pill">'+done+'/6</span></div><div class="lv-grid">';
    ms.forEach(function(x){ var s=missionState(x.i);
      h+='<button class="lv-mission" data-mission="'+x.i+'"><span class="lv-emo">'+x.m[1]+'</span><span class="lv-mt">'+esc(x.m[2])+'</span><span class="lv-ms">'+(s.plays?("✅ "+s.plays+" lần · gợi ý mức "+s.hint):"Chưa chơi · "+x.m[6].filter(function(l){return l[0]}).length+" lượt nói")+'</span></button>'; });
    h+='</div>';
    var ch=C.challenges[st.n];
    h+='<button class="btn '+(done>=6?"btn-orange":"btn-ghost")+' lv-chal" data-chal="'+st.n+'" '+(done>=6?"":"disabled")+'>🏆 Thử thách cuối chặng '+st.n+(ch?" · đã qua "+ch+" lần ✅":done>=6?" · không gợi ý, có bất ngờ":" · chơi đủ 6 nhiệm vụ là mở")+'</button></div>';
  });
  h+='<div class="card"><b>🏅 Cột mốc của Gấu</b><div id="milestones">'+(C.milestones.length?C.milestones.slice().reverse().map(function(m){return '<div class="lv-mile">'+m.emo+' '+esc(String(m.t).replace(/^Con /,"Gấu "))+' <span class="parent-note">'+m.d+'</span></div>'}).join(""):'<p class="parent-note">Gấu chơi nhiệm vụ đầu tiên là mình ghi cột mốc ngay.</p>')+'</div></div>';
  $("map-body").innerHTML=h;
  $("map-body").querySelectorAll("[data-mission]").forEach(function(b){ b.addEventListener("click",function(){ startMission(+b.getAttribute("data-mission"),{}); }); });
  $("map-body").querySelectorAll("[data-chal]").forEach(function(b){ b.addEventListener("click",function(){
    var n=+b.getAttribute("data-chal"); var pool=MISSIONS.map(function(m,i){return i}).filter(function(i){return MISSIONS[i][0]===n});
    startMission(pool[Math.floor(Math.random()*pool.length)],{challenge:n}); }); });
}
$("card-map").addEventListener("click",function(){ renderMap(); show("map"); });

/* ---------- máy chạy nhiệm vụ ---------- */
var LV=null;
function fill(txt,slots){ return txt.replace(/\{(\w)\}/g,function(_,k){ return slots[k]?slots[k][0]:""; }); }
function pickSlots(m){ var o={}; Object.keys(m[5]).forEach(function(k){ var a=m[5][k]; o[k]=a[Math.floor(Math.random()*a.length)]; }); return o; }
function startMission(i,opts){
  opts=opts||{}; var m=MISSIONS[i], st=STAGES[m[0]-1];
  var ms=missionState(i);
  var slots=opts.slots||pickSlots(m);
  var steps=[];
  m[6].forEach(function(l,li){ steps.push({t:"line",li:li});
    m[7].filter(function(c){return c.a===li}).forEach(function(c){ steps.push({t:"check",c:c}); }); });
  if(opts.challenge || ms.plays>=2) steps.splice(steps.length-2,0,{t:"surprise",s:SURPRISES[Math.floor(Math.random()*SURPRISES.length)]});
  LV={kind:"mission",i:i,m:m,stage:st,slots:slots,steps:steps,idx:opts.idx||0,
      hint:opts.challenge?0:ms.hint, challenge:opts.challenge||0, session:opts.session||null,
      hintsUsed:0,fails:0,turns:0,checks:0,started:Date.now(),easy:false,rec:null};
  window.__speakRate=st.rate;
  $("lv-title").textContent=(opts.challenge?"🏆 Thử thách · ":"")+m[1]+" "+m[2];
  show("luyen"); renderStep();
}
function prog(){
  var total=LV.steps.length;
  $("lv-prog").textContent="Cổng "+Math.min(LV.idx+1,total)+"/"+total+" · 🗣️ "+LV.turns;
}
function bearRow(pose,who,en,vi,emo){
  return '<div class="lv-bear"><div class="lv-bear-img">'+gauTrang(pose,118)+'</div><div class="lv-bubble">'
   +'<div class="lv-who">'+(emo||"")+" "+esc(who)+'</div><div class="lv-en">'+esc(en)+'</div>'
   +(vi?'<div class="lv-vi">'+esc(vi)+'</div>':"")
   +'<button class="btn btn-blue lv-small" id="lv-again">🔊 Nghe lại</button></div></div>';
}
function renderStep(){
  if(!LV) return; prog(); LV.rec=null; LV.easy=false; LV.attempts=0;
  if(LV.idx>=LV.steps.length) return finishMission();
  var step=LV.steps[LV.idx];
  if(step.t==="check") return renderCheck(step);
  if(step.t==="surprise") return renderSurprise(step);
  var l=LV.m[6][step.li];
  var en=fill(l[1],LV.slots), vi=l[2];
  if(l[0]===0){
    $("lv-body").innerHTML=(LV.idx===0?'<div class="lv-prev">🐻‍❄️ Gấu ơi, nhiệm vụ “'+esc(LV.m[2])+'” đây! Mình đi cùng bạn, bạn cứ mở lời nhé — bí thì mình đưa câu cứu nguy ngay.</div>':"")
      +bearRow("hello",LV.m[3],en,LV.hint>=2?vi:"",LV.m[1])
      +'<div class="lv-actions"><button class="btn btn-orange btn-big" id="lv-ok">Gấu hiểu rồi ➡️</button>'
      +'<button class="btn btn-ghost" id="lv-rescue">🆘 Gấu chưa hiểu</button></div><div id="lv-extra"></div>';
    speakEN(en);
    $("lv-again").addEventListener("click",function(){ speakEN(en); });
    $("lv-ok").addEventListener("click",function(){ LV.idx++; renderStep(); });
    $("lv-rescue").addEventListener("click",function(){ showRescue($("lv-extra"),function(){ speakEN(en); }); });
  } else {
    renderSpeak({en:en,vi:vi,who:LV.m[3],prev:prevPartner(step.li)});
  }
}
function prevPartner(li){ for(var i=li-1;i>=0;i--) if(LV.m[6][i][0]===0) return fill(LV.m[6][i][1],LV.slots); return ""; }
function hintText(en,vi){
  if(LV.hint>=3) return '<div class="lv-target" id="lv-target">'+esc(en)+'</div><div class="lv-vi">'+esc(vi)+'</div>';
  if(LV.hint===2) return '<div class="lv-target" id="lv-target">'+esc(en.split(" ").slice(0,3).join(" "))+' …</div><div class="lv-vi">'+esc(vi)+'</div>';
  if(LV.hint===1) return '<div class="lv-target" id="lv-target">'+LV.m[1]+'</div><div class="lv-vi">'+esc(vi)+'</div>';
  return '<div class="lv-target" id="lv-target">🎯 Gấu tự nói nhé!</div><div class="lv-vi">Nói sao cho người kia hiểu là được. Không cần giống sách.</div>';
}
function renderSpeak(o){
  LV.current=o;
  $("lv-body").innerHTML=
    (o.prev?'<div class="lv-prev">🐻‍❄️ '+esc(o.who||"Gấu Trắng")+': “'+esc(o.prev)+'” <button class="replay" id="lv-prev-play">🔊</button></div>':"")
   +'<div class="card lv-speak"><div class="lv-speak-h"><div>'+gauTrang("listen",86)+'</div><div style="flex:1">'
   +'<div class="lv-who">🗣️ Đến lượt Gấu — cổng nói</div>'+hintText(o.en,o.vi)+'</div></div>'
   +'<div class="lv-actions"><button class="btn btn-green btn-big" id="lv-mic">🎤 Gấu nói</button>'
   +'<button class="btn btn-blue" id="lv-model">🔊 Mẫu</button>'
   +(LV.hint<3?'<button class="btn btn-ghost" id="lv-hint">💡 Gợi ý thêm</button>':"")
   +'<button class="btn btn-ghost" id="lv-rescue2">🆘 Cứu nguy</button></div>'
   +'<div class="heard" id="lv-heard"></div><div class="feedback" id="lv-fb"></div>'
   +'<div class="lv-rec"><div class="lv-rec-t">🎙️ Hoặc ghi âm: nói, nghe lại mình, rồi tự đối chiếu với mẫu</div>'
   +'<div class="lv-actions"><button class="btn btn-pink" id="lv-rec-start">⏺️ Ghi âm</button>'
   +'<button class="btn btn-yellow hidden" id="lv-rec-stop">⏹️ Dừng</button>'
   +'<button class="btn btn-blue hidden" id="lv-rec-play">▶️ Nghe giọng Gấu</button>'
   +'<span id="lv-rec-time"></span></div><div id="lv-rec-note" class="parent-note"></div><div id="lv-self"></div></div>'
   +'<div id="lv-extra"></div></div>';
  if(o.prev) $("lv-prev-play").addEventListener("click",function(){ speakEN(o.prev); });
  $("lv-model").addEventListener("click",function(){ speakEN(o.en); });
  var hb=$("lv-hint"); if(hb) hb.addEventListener("click",function(){ LV.hintsUsed++; LV.hint=Math.min(3,LV.hint+1);
    $("lv-target").outerHTML=hintText(o.en,o.vi); hb.remove(); speakEN(o.en); });
  $("lv-rescue2").addEventListener("click",function(){ showRescue($("lv-extra")); });
  $("lv-mic").addEventListener("click",function(){
    var b=$("lv-mic"); b.textContent="🎧 Mình đang nghe…"; b.disabled=true;
    listen(o.en,$("lv-heard"),function(said,score){
      b.textContent="🎤 Gấu nói"; b.disabled=false;
      if(said===null){ $("lv-fb").className="feedback try";
        $("lv-fb").textContent=score<0?"🎙️ Máy này không có tai nhận dạng, nên hai đứa mình ghi âm ở dưới nhé. Ghi xong nghe lại là qua cổng đầy đủ."
          :"🐻‍❄️ Tai mình hôm nay hơi ù thôi, không phải lỗi của Gấu. Bạn nói lại gần hơn, hoặc ghi âm nhé.";
        return; }
      LV.attempts++;
      if(score<0.3 && LV.attempts<2){ LV.fails++; noteStuck(o.en,o.vi,"vấp");
        $("lv-fb").className="feedback try";
        $("lv-fb").innerHTML="🐻‍❄️ “Thank you for telling me!” Gấu dám nói là giỏi nhất rồi. Hai đứa mình làm phần dễ trước: chỉ nói <b>“"+esc(o.en.split(/[!?.,]/)[0])+"”</b> thôi.";
        speakEN(o.en); maybeFatigue(); return; }
      C.gates.mic++; passSpeak(score,"mic",said);
    });
  });
  setupLvRecorder(o);
}
function passSpeak(score,how,said){
  LV.turns++; LV.fails=0; noteTurn("mission",how==="mic"?score:null); persist();
  /* Qua cổng là Gấu Trắng giơ nắm tay cổ vũ bạn mình, đúng khung cũ 86px
     nên thẻ không nhúc nhích chút nào. */
  var bear=document.querySelector(".lv-speak-h > div"); if(bear) bear.innerHTML=gauTrang("cheer",86);
  var fb=$("lv-fb");
  if(fb){ fb.className="feedback good";
    fb.textContent=how==="rec"?"🐻‍❄️ “I heard you!” Gấu tự nghe lại mình và thấy ổn — thế là qua cổng thật, bạn giỏi lắm. ⭐"
      :how==="parent"?"🐻‍❄️ Bố mẹ xác nhận rồi. Gấu nói thật, mình tin bạn! ⭐"
      :(score>=0.6?"🐻‍❄️ “Oh, I love that!” Mình hiểu Gấu ngay! ⭐":"🐻‍❄️ “Yes! I understand you!” Ý của Gấu tới nơi rồi. ⭐"); }
  sfx("good"); state.stars+=1; save(); refreshStars();
  var extra=$("lv-extra");
  extra.innerHTML='<div class="lv-actions"><button class="btn btn-orange btn-big" id="lv-next">Tiếp ➡️</button>'
    +(score!==null&&score<0.6?'<button class="btn btn-ghost" id="lv-model2">🔊 Nghe cách mình nói</button>':"")+'</div>';
  var m2=$("lv-model2"); if(m2) m2.addEventListener("click",function(){ speakEN(LV.current.en); });
  $("lv-next").addEventListener("click",function(){ LV.idx++; saveResume(); renderStep(); });
  $("lv-next").focus();
}
function setupLvRecorder(o){
  var stream=null,mr=null,chunks=[],blob=null,url=null,timer=null,t0=0;
  $("lv-rec-start").addEventListener("click",function(){
    stopSpeaking();
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){
      $("lv-rec-note").innerHTML='Máy này không mở được micro nào cả. Gấu vẫn nói to thành tiếng nhé, rồi bố mẹ xác nhận giúp hai đứa mình. <button class="btn btn-ghost lv-small" id="lv-parent-ok">👨‍👩‍👧 Bố mẹ xác nhận</button>';
      $("lv-parent-ok").addEventListener("click",parentConfirm); return; }
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
      stream=st; chunks=[];
      try{ mr=new MediaRecorder(st); }catch(e){ $("lv-rec-note").textContent="Không ghi được. Bố mẹ kiểm tra quyền micro nhé."; return; }
      mr.ondataavailable=function(e){ if(e.data&&e.data.size) chunks.push(e.data); };
      mr.onstop=function(){ clearInterval(timer); if(stream) stream.getTracks().forEach(function(t){t.stop()});
        blob=new Blob(chunks,{type:(mr&&mr.mimeType)||"audio/webm"}); url=URL.createObjectURL(blob);
        $("lv-rec-stop").classList.add("hidden"); $("lv-rec-start").classList.remove("hidden");
        $("lv-rec-play").classList.remove("hidden");
        $("lv-rec-note").textContent="Ghi xong! Bấm ▶️ nghe giọng của chính Gấu đã nhé."; };
      mr.start(200); t0=Date.now();
      $("lv-rec-start").classList.add("hidden"); $("lv-rec-stop").classList.remove("hidden");
      $("lv-rec-note").textContent="🔴 Đang ghi… Gấu nói đi nào, mình nghe đây!";
      timer=setInterval(function(){ var el=(Date.now()-t0)/1000; var e=$("lv-rec-time"); if(e) e.textContent=el.toFixed(0)+"s";
        if(el>=20 && mr && mr.state!=="inactive") mr.stop(); },250);
    }).catch(function(){ $("lv-rec-note").innerHTML='Micro chưa được cho phép. Bố mẹ bấm Cho phép, hoặc xác nhận giúp Gấu. <button class="btn btn-ghost lv-small" id="lv-parent-ok">👨‍👩‍👧 Bố mẹ xác nhận</button>';
      var b=$("lv-parent-ok"); if(b) b.addEventListener("click",parentConfirm); });
  });
  $("lv-rec-stop").addEventListener("click",function(){ if(mr&&mr.state!=="inactive") mr.stop(); });
  $("lv-rec-play").addEventListener("click",function(){
    if(!url) return; var a=new Audio(url); a.play().catch(function(){});
    a.onended=function(){ showSelfCheck(blob,o); };
    setTimeout(function(){ if(!$("lv-self").innerHTML) showSelfCheck(blob,o); },6000);
  });
}
function showSelfCheck(blob,o){
  $("lv-self").innerHTML='<div class="lv-selfq">Gấu nghe mình có giống mẫu không?</div><div class="lv-actions">'
   +'<button class="btn btn-green" id="lv-self-yes">✅ Giống rồi, Gấu qua!</button>'
   +'<button class="btn btn-ghost" id="lv-self-no">🔁 Chưa, Gấu ghi lại</button>'
   +'<button class="btn btn-blue" id="lv-self-model">🔊 Nghe mẫu để so</button></div>';
  $("lv-self-model").addEventListener("click",function(){ speakEN(o.en); });
  $("lv-self-no").addEventListener("click",function(){ $("lv-self").innerHTML=""; $("lv-rec-note").textContent="Tốt lắm, tự thấy chưa giống là tai Gấu đang giỏi lên đấy. Ghi lại nào, mình chờ!"; });
  $("lv-self-yes").addEventListener("click",function(){
    C.gates.rec++;
    passSpeak(null,"rec");
  });
}
function parentConfirm(){
  var a=3+Math.floor(Math.random()*7), b=4+Math.floor(Math.random()*8);
  var ans=prompt("Bố mẹ ơi: bé đã nói to thành tiếng chưa? Nếu rồi, giải giúp Gấu Trắng: "+a+" + "+b+" = ?");
  if(ans!==null && +ans===a+b){ C.gates.parent++; passSpeak(null,"parent"); }
  else if(ans!==null) $("lv-rec-note").textContent="Chưa đúng phép tính. Bố mẹ thử lại nhé.";
}
function renderCheck(step){
  var c=step.c, correct=LV.slots[c.s];
  var opts=shuffle(LV.m[5][c.s].slice());
  var src=LV.m[6][c.a]; var srcEn=fill(src[1],LV.slots);
  $("lv-body").innerHTML='<div class="card lv-check"><div class="lv-who">👂 Cổng hiểu — Gấu vừa nghe gì?</div>'
   +'<div class="lv-en">'+esc(c.q)+'</div><div class="lv-vi">'+esc(c.vi)+'</div>'
   +'<div class="lv-actions"><button class="btn btn-blue" id="lv-check-play">🔊 Nghe lại câu vừa rồi</button></div>'
   +'<div class="lv-opts">'+opts.map(function(o){return '<button class="lv-opt" data-v="'+esc(o[0])+'"><span class="lv-emo">'+o[1]+'</span><span>'+esc(o[0])+'</span></button>'}).join("")+'</div>'
   +'<div class="feedback" id="lv-fb"></div><div id="lv-extra"></div></div>';
  speakEN(c.q);
  $("lv-check-play").addEventListener("click",function(){ speakEN(srcEn); });
  $("lv-body").querySelectorAll(".lv-opt").forEach(function(b){ b.addEventListener("click",function(){
    if(b.getAttribute("data-v")===correct[0]){ b.classList.add("right"); C.gates.check++; LV.checks++; LV.fails=0; sfx("ting"); state.stars+=1; save(); refreshStars(); persist();
      $("lv-fb").className="feedback good"; $("lv-fb").textContent="⭐ Đúng rồi! Gấu nghe và hiểu thật, không phải đoán đâu.";
      $("lv-extra").innerHTML='<div class="lv-actions"><button class="btn btn-orange btn-big" id="lv-next">Tiếp ➡️</button></div>';
      $("lv-next").addEventListener("click",function(){ LV.idx++; saveResume(); renderStep(); });
    } else { b.classList.add("dim"); b.disabled=true; C.gates.checkRetry++; LV.fails++; sfx("pop"); persist();
      $("lv-fb").className="feedback try";
      $("lv-fb").innerHTML="🐻‍❄️ Gần rồi! Nghe lại đúng chỗ này nhé: <b>“"+esc(srcEn)+"”</b> — đáp án nằm ngay trong câu đó.";
      speakEN(srcEn); maybeFatigue(); }
  }); });
}
function renderSurprise(step){
  var s=step.s;
  $("lv-body").innerHTML=bearRow("wow","🎲 Bất ngờ! "+LV.m[3],s[0],s[1],"")
   +'<div id="lv-surprise-speak"></div>';
  speakEN(s[0]);
  $("lv-again").addEventListener("click",function(){ speakEN(s[0]); });
  var keepHint=LV.hint; LV.hint=Math.min(keepHint,1);
  setTimeout(function(){
    var body=$("lv-body").innerHTML;
    renderSpeak({en:s[2],vi:"Câu này không có đáp án đúng duy nhất. Nói sao cũng được, miễn là Gấu nói! Câu cứu nguy cũng tính là thắng.",who:LV.m[3],prev:s[0],surprise:true});
    LV.hint=keepHint;
  },400);
}
window.showRescue=function(el,after){
  el.innerHTML='<div class="card lv-rescue"><b>🆘 Câu cứu nguy — dùng được là giỏi, không phải thua</b>'
   +RESCUE.map(function(r,i){return '<button class="lv-rescue-b" data-r="'+i+'"><span>'+r[2]+'</span><span><b>'+esc(r[0])+'</b><br><small>'+esc(r[1])+'</small></span><span>🔊</span></button>'}).join("")+'</div>';
  el.querySelectorAll("[data-r]").forEach(function(b){ b.addEventListener("click",function(){
    var r=RESCUE[+b.getAttribute("data-r")]; C.rescue++; persist(); speakEN(r[0]);
    b.classList.add("right");
    if(after) setTimeout(after,1600);
  }); });
};
$("card-rescue").addEventListener("click",function(){
  $("lv-title").textContent="🆘 Câu cứu nguy"; $("lv-prog").textContent="Đã dùng "+C.rescue+" lần"; LV=null;
  show("luyen");
  $("lv-body").innerHTML=bearRow("think","Gấu Trắng","Stuck? Use a rescue sentence. That's what brave speakers do!","Bí à, Gấu? Cứ dùng câu cứu nguy nhé. Người nói giỏi nào cũng làm thế, mình cũng vậy!","🐻‍❄️")+'<div id="lv-extra"></div>'
   +'<p class="parent-note">Chạm một câu để nghe, rồi nói lại thật to. Mỗi lần Gấu dùng câu cứu nguy trong bài, mình đều ghi nhận như một kỹ năng của bạn — không bao giờ trừ gì cả.</p>';
  $("lv-again").addEventListener("click",function(){ speakEN("Stuck? Use a rescue sentence!"); });
  showRescue($("lv-extra"));
});
function maybeFatigue(){
  if(LV && LV.fails>=3){
    var e=$("lv-extra"); if(!e||e.querySelector(".lv-rest")) return;
    e.insertAdjacentHTML("beforeend",'<div class="card lv-rest">🐻‍❄️ Mình vừa làm được <b>'+LV.turns+' lượt nói</b> và <b>'+LV.checks+' cổng hiểu</b> rồi đấy. Mệt thì hai đứa mình nghỉ ở đây cũng là thắng — mình giữ đúng chỗ này cho Gấu, buổi sau mở lại bằng một câu dễ.<div class="lv-actions"><button class="btn btn-orange" id="lv-rest-stop">🌙 Nghỉ ở đây</button><button class="btn btn-ghost" id="lv-rest-go">Gấu chơi tiếp được!</button></div></div>');
    $("lv-rest-stop").addEventListener("click",function(){ saveResume(true); endSessionSummary("Gấu dừng đúng lúc, giỏi lắm. Mình cũng đi ngủ đây!"); });
    $("lv-rest-go").addEventListener("click",function(){ LV.fails=0; e.querySelector(".lv-rest").remove(); });
  }
}
function saveResume(force){
  if(LV && LV.session) { C.resume={session:LV.session,i:LV.i,idx:LV.idx,slots:LV.slots,challenge:LV.challenge}; persist(); }
  else if(force && LV){ C.resume={session:null,i:LV.i,idx:LV.idx,slots:LV.slots,challenge:LV.challenge}; persist(); }
}
function finishMission(){
  var i=LV.i, ms=missionState(i);
  ms.plays=(ms.plays||0)+1;
  if(LV.challenge){ C.challenges[LV.challenge]=(C.challenges[LV.challenge]||0)+1; }
  else if(LV.hintsUsed<=1) ms.hint=Math.max(0,(ms.hint===undefined?3:ms.hint)-1);
  else if(LV.hintsUsed>=3) ms.hint=Math.min(3,(ms.hint||0)+0);
  ms.last=today(); C.missions[i]=ms;
  var mile=LV.challenge?("Gấu đã qua thử thách cuối chặng "+LV.challenge+" không cần gợi ý"):LV.m[4];
  if(!C.milestones.some(function(x){return x.t===mile}) || LV.challenge)
    C.milestones.push({emo:LV.challenge?"🏆":LV.m[1],t:mile,d:today()});
  persist();
  var sess=LV.session, turns=LV.turns, checks=LV.checks;
  if(sess){ sess.turns+=turns; sess.checks+=checks; sess.done.push(i); }
  $("lv-body").innerHTML='<div class="card lv-done">'+gauTrang("party",170)
   +'<h3>'+esc(mile)+'! 🎉</h3><p>Gấu nói <b>'+turns+' lượt</b>, qua <b>'+checks+' cổng hiểu</b>'
   +(LV.challenge?", không dùng gợi ý nào và xử lý cả câu bất ngờ":"")
   +'. Lần sau chi tiết sẽ đổi khác, và gợi ý '+(ms.hint===0?"sẽ biến mất hẳn — Gấu tự nói được rồi":"rút xuống mức "+ms.hint)+'.</p>'
   +'<div class="lv-actions"><button class="btn btn-orange btn-big" id="lv-cont">'+(sess?"Tiếp buổi luyện ➡️":"Về bản đồ 🗺️")+'</button>'
   +'<button class="btn btn-ghost" id="lv-replay">🔁 Chơi lại, chi tiết mới</button></div></div>';
  sfx("fanfare");
  $("lv-replay").addEventListener("click",function(){ startMission(i,{session:sess}); });
  $("lv-cont").addEventListener("click",function(){
    if(sess) nextInSession(sess); else { C.resume=null; persist(); renderMap(); show("map"); } });
}

/* ---------- phản xạ có đồng hồ ---------- */
function startReflexRound(sess,stageN){
  var st=STAGES[(stageN||1)-1], secs=st.reflex;
  var pool=[];
  MISSIONS.filter(function(m){return m[0]<=st.n}).forEach(function(m){
    Object.keys(m[5]).forEach(function(k){ var a=m[5][k]; var c=a[Math.floor(Math.random()*a.length)];
      pool.push({say:"I want "+c[0]+"!",correct:c,opts:a}); }); });
  var qs=shuffle(pool).slice(0,6), qi=0, right=0, timer=null;
  $("lv-title").textContent="⚡ Phản xạ · "+secs+" giây mỗi câu"; show("luyen");
  function step(){
    clearInterval(timer);
    if(qi>=qs.length){
      if(sess){ sess.reflex=right+"/"+qs.length; }
      $("lv-body").innerHTML='<div class="card lv-done">'+gauTrang("party",150)+'<h3>Phản xạ xong! ⚡</h3><p>Gấu chạm đúng <b>'+right+'/'+qs.length+'</b> câu trong '+secs+' giây mỗi câu. Hết giờ không sao cả — câu đó sẽ quay lại trong hộp ôn.</p><div class="lv-actions"><button class="btn btn-orange btn-big" id="lv-rdone">'+(sess?"Xem tổng kết buổi 🎉":"Về trang chính")+'</button></div></div>';
      $("lv-rdone").addEventListener("click",function(){ if(sess) endSessionSummary(); else show("home"); });
      return;
    }
    var q=qs[qi], left=secs*10;
    $("lv-prog").textContent="Câu "+(qi+1)+"/"+qs.length;
    $("lv-body").innerHTML='<div class="card lv-check"><div class="lv-clock"><span id="lv-clock-n">'+secs+'</span><div class="lv-bar"><div id="lv-bar-fill"></div></div></div>'
     +'<div class="lv-who">👂 Nghe mình nói rồi chạm đúng hình, Gấu!</div>'
     +'<div class="lv-actions"><button class="btn btn-blue" id="lv-rplay">🔊 Nghe lại (đồng hồ vẫn chạy!)</button></div>'
     +'<div class="lv-opts">'+shuffle(q.opts.slice()).map(function(o){return '<button class="lv-opt" data-v="'+esc(o[0])+'"><span class="lv-emo">'+o[1]+'</span><span>'+esc(o[0])+'</span></button>'}).join("")+'</div>'
     +'<div class="feedback" id="lv-fb"></div><div id="lv-extra"></div></div>';
    speakEN(q.say);
    $("lv-rplay").addEventListener("click",function(){ speakEN(q.say); });
    timer=setInterval(function(){ left--; var n=$("lv-clock-n"), f=$("lv-bar-fill"); if(!n){clearInterval(timer);return;}
      n.textContent=Math.ceil(left/10); f.style.width=Math.max(0,left/(secs*10)*100)+"%";
      if(left<=30) n.parentElement.classList.add("hot");
      if(left%10===0&&left<=30&&left>0) sfx("pop");
      if(left<=0){ clearInterval(timer); timeout(); } },100);
    function timeout(){
      noteStuck(q.say,"","hết giờ phản xạ");
      $("lv-body").querySelectorAll(".lv-opt").forEach(function(b){ b.disabled=true; if(b.getAttribute("data-v")===q.correct[0]) b.classList.add("right"); });
      $("lv-fb").className="feedback try"; $("lv-fb").innerHTML="⏰ Hết giờ! Mình nói là <b>“"+esc(q.say)+"”</b>. Câu này mình cất vào hộp ôn, lần sau Gấu sẽ nhanh hơn.";
      speakEN(q.say);
      $("lv-extra").innerHTML='<div class="lv-actions"><button class="btn btn-orange" id="lv-rnext">Câu tiếp ➡️</button></div>';
      $("lv-rnext").addEventListener("click",function(){ qi++; step(); });
    }
    $("lv-body").querySelectorAll(".lv-opt").forEach(function(b){ b.addEventListener("click",function(){
      if(b.getAttribute("data-v")===q.correct[0]){ clearInterval(timer); right++; b.classList.add("right"); sfx("ting"); state.stars+=1; save(); refreshStars();
        $("lv-fb").className="feedback good"; $("lv-fb").textContent="⭐ Nhanh thật! Tai Gấu bắt được ngay.";
        setTimeout(function(){ qi++; step(); },800);
      } else { b.classList.add("dim"); b.disabled=true; sfx("pop"); $("lv-fb").textContent="Gần rồi, nghe lại nhé — đồng hồ vẫn chạy đấy!"; }
    }); });
  }
  step();
}

/* ---------- buổi luyện ---------- */
function startSession(){
  if(C.resume && C.resume.i!==undefined){
    var r=C.resume; var sess=r.session||{d:today(),turns:0,checks:0,done:[],queue:[],started:Date.now()};
    sess.started=Date.now();   /* quay lại hôm sau thì không tính cả đêm vào phút luyện */
    startMission(r.i,{session:sess,idx:Math.max(0,r.idx-1),slots:r.slots,challenge:r.challenge});
    var e=$("lv-extra"); if(e) e.insertAdjacentHTML("afterbegin",'<p class="parent-note">🐻‍❄️ Gấu quay lại rồi! Mình giữ đúng chỗ dở đây, lùi một bước cho bạn dễ lấy đà nhé.</p>');
    return;
  }
  var due=dueItems().slice(0,3);
  var next=MISSIONS.map(function(m,i){return i}).filter(function(i){return !missionState(i).plays});
  var replay=MISSIONS.map(function(m,i){return i}).filter(function(i){return missionState(i).plays});
  var queue=[];
  if(next.length) queue.push(next[0]);
  if(replay.length) queue.push(replay[Math.floor(Math.random()*replay.length)]);
  else if(next.length>1) queue.push(next[1]);
  if(!queue.length) queue=[0,1];
  var sess={d:today(),turns:0,checks:0,done:[],queue:queue,started:Date.now(),reviewed:0};
  if(due.length) runReview(due,sess); else nextInSession(sess);
}
function runReview(items,sess){
  var it=items[0];
  LV={kind:"review",m:[1,"🔁","Ôn lại","","",{},[],[]],hint:3,idx:0,steps:[1],turns:0,checks:0,fails:0,session:sess,stage:STAGES[0]};
  $("lv-title").textContent="🔁 Câu cũ quay lại"; $("lv-prog").textContent=items.length+" câu"; show("luyen");
  renderSpeak({en:it.en,vi:(it.vi||"")+" · Câu này Gấu từng vấp, hôm nay hai đứa mình thắng nó nhé.",who:"Gấu Trắng",prev:"Remember this one? You can do it now!"});
  var oldPass=passSpeak;
  // ghi đè nút Tiếp sau khi qua cổng
  var obs=setInterval(function(){ var n=$("lv-next"); if(n&&!n.__rev){ n.__rev=1; clearInterval(obs);
    n.onclick=function(){ var k=sentKey(it.en), cur=C.srs[k]||{step:0};
      var steps=[1,3,7,14]; cur.step=Math.min(steps.length-1,(cur.step||0)+1); cur.due=plusDays(steps[cur.step]); cur.en=it.en; cur.vi=it.vi; C.srs[k]=cur; persist();
      sess.reviewed++; sess.turns++;
      if(items.length>1) runReview(items.slice(1),sess); else nextInSession(sess); }; } },200);
}
function nextInSession(sess){
  var i=sess.queue.shift();
  if(i===undefined){ var st=Math.max.apply(null,sess.done.map(function(x){return MISSIONS[x][0]}).concat([1])); return startReflexRound(sess,st); }
  startMission(i,{session:sess});
}
function endSessionSummary(note){
  var sess=LV&&LV.session;
  if(sess) sess.minutes=Math.max(1,Math.round((Date.now()-sess.started)/60000));
  /* Nghỉ vì mệt không phải buổi xong. Bản trước xóa chỗ dở ở ngay đây, đúng
     sau khi thẻ nghỉ hứa "mình giữ đúng chỗ này cho Gấu", nên bé quay lại là
     mất chỗ; buổi dở cũng bị ghi thành buổi hoàn thành. Chỉ buổi trọn vẹn
     mới dọn chỗ dở và vào sổ. */
  if(!note){ C.resume=null; if(sess) C.sessions.push(sess); }
  persist(); refreshSessionCard();
  $("lv-title").textContent="🎉 Buổi luyện xong"; show("luyen");
  var rm=REAL_MISSIONS[Math.floor(Math.random()*REAL_MISSIONS.length)];
  /* note chỉ có khi Gấu chọn "Nghỉ ở đây" vì mệt: lúc đó Gấu Trắng ôm bụng
     ngủ cùng bạn, không ăn mừng ồn ào. Buổi trọn vẹn thì vẫn party. */
  $("lv-body").innerHTML='<div class="card lv-done">'+gauTrang(note?"sleep":"party",180)+'<h3>'+(note||"Gấu vừa tập như một vận động viên!")+'</h3>'
   +(sess?'<p>Hôm nay Gấu nói <b>'+sess.turns+' lượt</b>, qua <b>'+sess.checks+' cổng hiểu</b>'+(sess.reviewed?", thắng lại <b>"+sess.reviewed+" câu cũ</b>":"")+(sess.reflex?", phản xạ <b>"+sess.reflex+"</b>":"")+' trong khoảng '+sess.minutes+' phút.</p>':"")
   +'<div class="card lv-real"><b>'+rm[0]+' Nhiệm vụ đời thật của Gấu (2 phút)</b><p>🐻‍❄️ Gấu ơi, mình giao cho bạn một nhiệm vụ ngoài đời thật đây: '+esc(rm[1])+'. Câu của bạn là:<br><span class="lv-en">“'+esc(rm[2])+'”</span></p><p class="parent-note">Bố mẹ nhắc nhẹ đúng câu này thôi, còn lại để Gấu tự nói nhé. Mình không đi theo được, nhưng mình tin bạn làm được.</p>'
   +'<div class="lv-actions"><input id="real-input" class="name-input" placeholder="Gấu đã nói thật ngoài đời rồi? Kể mình nghe nào" style="flex:1;min-width:220px;font-size:1rem;text-align:left">'
   +'<button class="btn btn-green" id="real-add">🏅 Kể cho Gấu Trắng</button></div><div id="real-msg" class="feedback"></div></div>'
   +'<div class="lv-actions"><button class="btn btn-orange btn-big" id="lv-home">🏠 Về trang chính</button></div></div>';
  sfx("fanfare");
  $("lv-home").addEventListener("click",function(){ show("home"); });
  $("real-add").addEventListener("click",function(){ var t=$("real-input").value.trim(); if(!t) return;
    C.real.push({t:t,d:today()}); C.milestones.push({emo:"🏅",t:"Ngoài đời thật: "+t,d:today()}); persist();
    $("real-input").value=""; sfx("fanfare");
    $("real-msg").className="feedback good";
    $("real-msg").textContent="🐻‍❄️ Thật á? Gấu nói với người thật rồi! Đó là cột mốc lớn nhất trong app này, mình ghi vào bản đồ cho bạn rồi đấy. 🏅"; });
}
$("card-session").addEventListener("click",startSession);
$("lv-back").addEventListener("click",function(){ if(LV&&LV.kind==="mission") saveResume(true); refreshSessionCard(); show("home"); });

/* ---------- màn cài đặt ẩn (người lớn) ----------
   Khu phụ huynh đã bỏ (Linh chốt 21/12). Thống kê liều luyện không hiện
   nữa, nhưng dữ liệu nền (hộp ôn, chỗ hay kẹt, buổi đang dở, cột mốc) vẫn
   ghi như cũ vì cơ chế học cần. Nhiệm vụ đời thật sống ở cuối buổi luyện.
   Ở đây chỉ còn ba việc của người lớn: kiểm tra máy, chuyển tiến độ giữa
   APK và web, xóa tiến độ. */
function renderSettings(){
  var v=window.__voiceInfo||{};
  $("settings-body").innerHTML=`
  <div class="card"><b>🔊 Máy này</b>
  <div class="lv-actions"><button class="btn btn-blue" id="btn-test-sound">🔊 Kiểm tra loa</button><span class="parent-note" id="sound-note">Bấm để nghe thử giọng đọc. Quyền micro app chỉ xin đúng lúc bé chạm micro lần đầu.</span></div>
  <p class="parent-note">Giọng tiếng Anh: ${v.en?esc(v.en):"không tìm thấy — app sẽ hiện chữ để bố mẹ đọc cho bé"}. Giọng tiếng Việt: ${v.vi?esc(v.vi):"không có — app im lặng phần tiếng Việt thay vì đọc sai bằng giọng Anh"}. Nhận dạng giọng nói: ${(window.SpeechRecognition||window.webkitSpeechRecognition)?"có":"không có — cổng nói đi bằng ghi âm, vẫn đầy đủ"}. Ghi âm: ${(navigator.mediaDevices&&window.MediaRecorder)?"có":"không có — bố mẹ xác nhận qua phép tính"}.</p></div>
  <div class="card"><b>💾 Chuyển tiến độ giữa web và APK</b>
  <p class="parent-note">Xuất ra file hoặc mã, rồi nhập ở máy kia. App gộp và giữ thành tích cao hơn, không ai mất sao.</p>
  <div class="lv-actions"><button class="btn btn-blue" id="exp-file">⬇️ Xuất file</button><button class="btn btn-ghost" id="exp-code">📋 Hiện mã</button>
  <label class="btn btn-green" style="cursor:pointer">⬆️ Nhập từ file<input type="file" id="imp-file" accept=".json,application/json" hidden></label></div>
  <textarea id="io-code" rows="3" style="width:100%;margin-top:10px" placeholder="Mã tiến độ sẽ hiện ở đây, hoặc dán mã từ máy kia vào rồi bấm Nhập mã"></textarea>
  <div class="lv-actions"><button class="btn btn-orange" id="imp-code">Nhập mã</button><span id="io-msg" class="parent-note"></span></div></div>
  <div class="card"><b>🗑️ Xóa tiến độ</b>
  <p class="parent-note">Xóa toàn bộ sao, cột mốc và buổi luyện, chơi lại từ đầu. App hỏi xác nhận hai lần.</p>
  <div class="lv-actions"><button class="btn btn-ghost" id="btn-reset">🗑️ Xóa tiến độ, chơi lại từ đầu</button></div></div>
  <p class="parent-note" style="text-align:center">Màn này chỉ mở khi chạm giữ lâu vào dòng “Chào Gấu!” ở đầu trang chính.</p>`;
  $("btn-test-sound").addEventListener("click",function(){ ac(); sfx("ting");
    $("sound-note").textContent="Đang phát thử: một câu tiếng Việt (nếu máy có giọng Việt) rồi một câu tiếng Anh.";
    speakVI("Chào Gấu! Mình là Gấu Trắng. Hai đứa mình cùng tập nói tiếng Anh nhé!",function(){ speakEN("Hello, Gau! Let's speak English!"); }); });
  $("btn-reset").addEventListener("click",function(){ if(window.resetProgress) resetProgress(); renderSettings(); });
  $("exp-file").addEventListener("click",function(){
    var blob=new Blob([JSON.stringify(exportData(),null,1)],{type:"application/json"});
    var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="gau-trang-noi-chuyen-tien-do.json"; a.click(); });
  $("exp-code").addEventListener("click",function(){ $("io-code").value=btoa(unescape(encodeURIComponent(JSON.stringify(exportData())))); $("io-code").select(); });
  $("imp-code").addEventListener("click",function(){ try{ importData(JSON.parse(decodeURIComponent(escape(atob($("io-code").value.trim()))))); }catch(e){ $("io-msg").textContent="Mã không đọc được. Bố mẹ sao chép lại toàn bộ mã nhé."; } });
  $("imp-file").addEventListener("change",function(e){ var f=e.target.files[0]; if(!f) return;
    f.text().then(function(t){ try{ importData(JSON.parse(t)); }catch(err){ $("io-msg").textContent="File không đọc được."; } }); });
}
function exportData(){ persist(); return {app:"gau-trang-noi-chuyen",version:2,exported:new Date().toISOString(),key:LS_KEY,state:state}; }
function importData(d){
  if(!d||!d.state){ $("io-msg").textContent="File này không phải tiến độ của Gấu Trắng Nói Chuyện."; return; }
  localStorage.setItem(LS_KEY+"-backup",JSON.stringify(state));
  var s=d.state;
  /* Gộp đủ mọi trường đã lưu, giữ thành tích cao hơn. Bản trước bỏ quên
     lịch sử, chuỗi ngày, nhiệm vụ hôm nay và một nửa lớp luyện (chỗ hay
     kẹt, buổi đang dở, ngày đã luyện, Nghe & Chạm, số từ máy hiểu), nên
     chuyển máy là mất đúng phần bố mẹ hay xem nhất. */
  state.stars=Math.max(state.stars||0,s.stars||0);
  state.name="Gấu"; /* file cũ có thể mang tên đã gõ ngày trước; không nhập tên, chỉ nhập tiến độ */
  if(!state.costume&&typeof s.costume==="string") state.costume=s.costume;
  ["stickers","scriptStars","quickDone","dailyDone","weak","favs"].forEach(function(k){
    state[k]=state[k]||{}; Object.keys(s[k]||{}).forEach(function(x){
      if(typeof s[k][x]==="number") state[k][x]=Math.max(state[k][x]||0,s[k][x]); else if(!state[k][x]) state[k][x]=s[k][x]; }); });
  state.mcDone=state.mcDone||{};
  Object.keys(s.mcDone||{}).forEach(function(id){
    var a=state.mcDone[id], o=s.mcDone[id]||{};
    if(!a){ state.mcDone[id]=o; return; }
    a.lines=a.lines||{}; Object.keys(o.lines||{}).forEach(function(x){ a.lines[x]=Math.max(a.lines[x]||0,o.lines[x]||0); });
    a.stage=Math.max(a.stage||0,o.stage||0); a.chatStars=Math.max(a.chatStars||0,o.chatStars||0); a.chat=!!(a.chat||o.chat); });
  state.mcProfile=state.mcProfile||{};
  Object.keys(s.mcProfile||{}).forEach(function(k){ if(!state.mcProfile[k]) state.mcProfile[k]=s.mcProfile[k]; });
  if(Array.isArray(s.history)){
    state.history=Array.isArray(state.history)?state.history:[];
    var seen={}; state.history.forEach(function(h){ seen[h.t+"|"+h.type+"|"+h.label]=1; });
    s.history.forEach(function(h){ var k=h.t+"|"+h.type+"|"+h.label; if(!seen[k]){ seen[k]=1; state.history.push(h); } });
    state.history.sort(function(a,b){ return (a.t||0)-(b.t||0); });
    if(state.history.length>400) state.history=state.history.slice(-400); }
  if(s.streak&&typeof s.streak.count==="number"&&s.streak.count>((state.streak||{}).count||0)) state.streak=s.streak;
  /* Nhiệm vụ hôm nay: máy nào đã làm nhiều hơn trong ngày thì giữ máy đó,
     nhiệm vụ của ngày cũ không đè lên hôm nay. */
  function questScore(q){ return !q?-1:(q.completed?10:0)+(q.doneScript?2:0)+(q.doneMC?2:0)+Object.keys(q.doneQuick||{}).length; }
  if(s.quest&&s.quest.date===todayKey()&&questScore(s.quest)>questScore(state.quest&&state.quest.date===todayKey()?state.quest:null)) state.quest=s.quest;
  if(s.conf){ var o=confDefaults(JSON.parse(JSON.stringify(s.conf)));
    C.turns=Math.max(C.turns,o.turns); C.rescue=Math.max(C.rescue,o.rescue);
    /* Số từ máy hiểu là một cặp: lấy trọn cặp có nhiều lượt nghe hơn,
       chứ max từng số riêng lẻ sẽ bịa ra một tỉ lệ chưa từng xảy ra. */
    if(o.heardN>C.heardN){ C.heardN=o.heardN; C.heardSum=o.heardSum; }
    Object.keys(o.missions).forEach(function(i){ if(!C.missions[i]||(o.missions[i].plays||0)>(C.missions[i].plays||0)) C.missions[i]=o.missions[i]; });
    Object.keys(o.srs).forEach(function(k){ var a=C.srs[k];
      if(!a||(o.srs[k].step||0)>(a.step||0)||((o.srs[k].step||0)===(a.step||0)&&(o.srs[k].due||"")>(a.due||""))) C.srs[k]=o.srs[k]; });
    Object.keys(o.stuck).forEach(function(k){ if(!C.stuck[k]||(o.stuck[k].n||0)>(C.stuck[k].n||0)) C.stuck[k]=o.stuck[k]; });
    Object.keys(o.challenges).forEach(function(k){ C.challenges[k]=Math.max(C.challenges[k]||0,o.challenges[k]||0); });
    Object.keys(o.days).forEach(function(k){ C.days[k]=1; });
    o.milestones.forEach(function(m){ if(!C.milestones.some(function(x){return x.t===m.t&&x.d===m.d})) C.milestones.push(m); });
    o.real.forEach(function(m){ if(!C.real.some(function(x){return x.t===m.t&&x.d===m.d})) C.real.push(m); });
    o.sessions.forEach(function(m){ if(!C.sessions.some(function(x){return (m.started&&x.started===m.started)||JSON.stringify(x)===JSON.stringify(m)})) C.sessions.push(m); });
    C.sessions.sort(function(a,b){ return (a.started||0)-(b.started||0); });
    o.quiz.forEach(function(m){ if(!C.quiz.some(function(x){return JSON.stringify(x)===JSON.stringify(m)})) C.quiz.push(m); });
    ["mic","rec","parent","check","checkRetry"].forEach(function(k){ C.gates[k]=Math.max(C.gates[k],o.gates[k]); });
    if(!C.resume&&o.resume) C.resume=o.resume;
  }
  persist(); refreshStars(); refreshSessionCard(); renderSettings();
  var sc=$("streak-count"); if(sc) sc.textContent=Object.keys(C.days).length;
  $("io-msg").textContent="Đã gộp tiến độ. Bản cũ của máy này được cất làm sao lưu.";
}

/* ---------- cổng ghi âm cho kịch bản quen và câu ngắn ---------- */
var recPlayed={};
document.addEventListener("click",function(e){
  var p=e.target&&e.target.closest?e.target.closest("[data-r-play]"):null;
  if(p){ var scr=p.closest(".screen"); if(scr) recPlayed[scr.id]=Date.now(); }
});
function injectGateButton(panelId,label,fn){
  var panel=$(panelId); if(!panel||panel.querySelector(".lv-gate-rec")) return;
  var b=document.createElement("button"); b.className="btn btn-green lv-gate-rec"; b.textContent=label;
  b.addEventListener("click",fn);
  var rec=panel.querySelector("[data-recorder]")||panel; rec.appendChild(b);
}
injectGateButton("kid-panel","✅ Gấu ghi xong, nghe lại rồi",function(){
  if(!chat||chat.answered) return;
  if(!recPlayed["scr-chat"]){ $("feedback").textContent="🐻‍❄️ Gấu ghi âm rồi bấm ▶️ nghe lại mình trước nhé. Nghe xong cổng mới mở."; return; }
  recPlayed["scr-chat"]=0; C.gates.rec++; C.turns++; persist();
  var line=chat.script.lines[chat.idx];
  chat.answered=true; chat.scores.push(1); pushLog(1,line);
  $("feedback").className="feedback good"; $("feedback").textContent="🐻‍❄️ “I heard you!” Gấu tự nghe lại mình rồi — qua cổng thật. ⭐";
  state.stars+=1; save(); refreshStars(); $("btn-next-line").classList.remove("hidden");
});
var pracPanel=document.querySelector("#scr-practice .kid-panel");
if(pracPanel){ var pb=document.createElement("button"); pb.className="btn btn-green lv-gate-rec"; pb.id="p-gate-rec"; pb.textContent="✅ Gấu ghi xong, nghe lại rồi";
  pb.addEventListener("click",function(){ if(!prac) return;
    if(!recPlayed["scr-practice"]){ $("p-feedback").textContent="🐻‍❄️ Gấu ghi âm rồi nghe lại mình trước nhé."; return; }
    recPlayed["scr-practice"]=0; C.gates.rec++; C.turns++; persist(); prac.answered=true;
    var key=prac.gid+":"+prac.idx; if(!state.quickDone[key]){ state.quickDone[key]=1; state.stars+=1; }
    save(); refreshStars();
    if(prac.kidFirst){ $("p-bear-en").textContent=prac.bearLine[1]; $("p-bear-vi").textContent=prac.bearLine[2]; speakEN(prac.bearLine[1]); }
    $("p-feedback").className="feedback good"; $("p-feedback").textContent="🐻‍❄️ “I heard you!” Qua cổng rồi. ⭐"; });
  (pracPanel.querySelector("[data-recorder]")||pracPanel).appendChild(pb); }

/* streak: đếm ngày đã luyện, không bao giờ mất */
var hs=$("home-streak"); if(hs){ hs.title="Ngày đã luyện (không bao giờ mất)";
  C.days=C.days||{}; C.days[today()]=1; persist();
  var sc=$("streak-count"); if(sc) sc.textContent=Object.keys(C.days).length; hs.style.opacity="1"; }
refreshSessionCard();
window.__LV={startMission:startMission,startSession:startSession,startReflexRound:startReflexRound,renderMap:renderMap,renderSettings:renderSettings,C:C,get LV(){return LV}};
})();
