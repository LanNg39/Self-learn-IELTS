/* ===== speaking.js ===== */
(function(){
const D = window.SPEAKING;
subnav("spNav", sub=>{ $("sp-practice").classList.toggle("hidden",sub!=="practice"); $("sp-mock").classList.toggle("hidden",sub!=="mock"); });

/* ---- Gom tất cả câu hỏi thành danh sách phẳng ---- */
function p3Type(q){ for(const t of window.P3_TYPES) if(t.re.test(q)) return t; return window.P3_TYPES[window.P3_TYPES.length-1]; }
function allQuestions(){
  const out=[];
  Object.entries(D.P1).forEach(([t,qs])=>qs.forEach(q=>out.push({p:1,t,q})));
  D.P2.forEach(c=>{
    out.push({p:2,t:c.c,q:c.t,pts:c.pts,p3:c.p3});
    c.p3.forEach(q=>out.push({p:3,t:c.t.replace(/^Describe /,"").replace(/\.$/,""),cat:c.c,q}));
  });
  STORE.customQ.forEach(x=>out.push({...x,custom:true}));
  out.forEach(x=>{ if(x.p==3) x.type=p3Type(x.q).k; });
  return out;
}
let BANK = allQuestions();
const fillSel=(el,opts,all="Tất cả")=>{ el.innerHTML=`<option value="">${all}</option>`+opts.map(o=>`<option>${esc(o)}</option>`).join(""); };
function refreshFilters(){
  const p=+$("pPart").value;
  $("pTopicLbl").textContent = p===1?"Chủ đề Part 1":p===2?"Nhóm cue card":"Chủ đề (theo cue card Part 2)";
  const key = p===3 ? (x=>x.cat||x.t) : (x=>x.t);
  fillSel($("pTopic"), [...new Set(BANK.filter(x=>x.p===p).map(key))].sort((a,b)=>a.localeCompare(b)));
  $("pTypeWrap").classList.toggle("hidden", p!==3);
  if(p===3) fillSel($("pType"), window.P3_TYPES.map(t=>t.k), "Mọi dạng");
}
function pool(){
  const p=+$("pPart").value, t=$("pTopic").value, ty=$("pType").value;
  return BANK.filter(x=>x.p===p && (!t || x.t===t || x.cat===t) && (p!==3 || !ty || x.type===ty));
}
let cur=null;
function pickQ(){
  const ps=pool();
  $("pCount").textContent=`${ps.length} câu phù hợp · tổng ngân hàng: ${BANK.filter(x=>x.p===1).length} câu Part 1, ${BANK.filter(x=>x.p===2).length} cue card, ${BANK.filter(x=>x.p===3).length} câu Part 3`;
  if(!ps.length){ cur=null; $("pQ").textContent="Chưa có câu hỏi cho lựa chọn này."; return; }
  let n; do{ n=pick(ps); }while(ps.length>1 && n===cur);
  showQ(n);
}
const qDisplay = q => q.pts ? `${q.q}\nYou should say:\n${q.pts.map(x=>"• "+x).join("\n")}` : q.q;
function showQ(q){
  cur=q; pTimer.reset(); $("pText").value=""; $("pResult").innerHTML=""; $("pAudio").classList.add("hidden");
  $("pTag").textContent=`Part ${q.p} · ${q.t}`;
  $("pTypeTag").textContent = q.type ? q.type : (q.custom?"Câu tự thêm":""); $("pTypeTag").classList.toggle("hidden", !q.type && !q.custom);
  $("pQ").textContent=qDisplay(q);
  renderTips(q);
}
function renderTips(q){
  const T=window.SPEAKING_TIPS[q.p];
  let extra="";
  if(q.p===3){ const ty=p3Type(q.q); extra=`<div class="okbox" style="margin:8px 0"><b>Dạng: ${esc(ty.k)}</b><br>${esc(ty.tip)}</div>`; }
  if(q.p===2 && q.p3) extra=`<details><summary class="muted">Câu Part 3 giám khảo có thể hỏi tiếp</summary><ul>${q.p3.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`;
  $("pTips").innerHTML=`<h3>💡 ${esc(T.title)}</h3><ol style="padding-left:18px;margin:0 0 8px">${T.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>${extra}
   <h4>Cụm mở đầu hay</h4><div class="pill-list">${T.phrases.map(p=>`<span class="tag">${esc(p)}</span>`).join("")}</div>
   <p class="muted" style="margin-top:10px">${q.p===2?"Bấm “Bắt đầu nói” → 1 phút chuẩn bị → tự ghi âm tối đa 2 phút.":q.p===1?"Giới hạn 60 giây/câu.":"Giới hạn 90 giây/câu."}</p>`;
}

/* ---- Ghi âm ---- */
const pTimer=makeTimer($("pTimer"));
let pPrep=false;
const pRec=makeRecorder({textEl:$("pText"),interimEl:$("pInterim"),onState:s=>{
  if(s==="rec"){ $("pRec").textContent="⏹ Dừng"; $("pRec").classList.add("red"); $("pStatus").innerHTML='<span class="rec-dot"></span> Đang ghi…'; }
  else { $("pRec").textContent="⏺ Bắt đầu nói"; $("pRec").classList.remove("red"); $("pStatus").innerHTML="";
    if(pRec.audioUrl){ $("pAudio").src=pRec.audioUrl; $("pAudio").classList.remove("hidden"); } }
}});
function startSpeaking(){ pRec.start(); pTimer.start({limit:cur.p===2?120:cur.p===3?90:60,onEnd:()=>pRec.stop()}); }
$("pRec").onclick=()=>{
  if(!cur) return;
  if(pRec.running){ pRec.stop(); pTimer.stop(); return; }
  if(pPrep){ pPrep=false; pTimer.stop(); startSpeaking(); return; }
  if(cur.p===2){
    pPrep=true; $("pStatus").innerHTML="⏳ Chuẩn bị – ghi từ khoá ra giấy"; $("pRec").textContent="⏩ Bỏ qua chuẩn bị";
    pTimer.start({limit:60,down:true,onEnd:()=>{ pPrep=false; startSpeaking(); }});
  } else startSpeaking();
};
$("pPart").onchange=()=>{ refreshFilters(); pickQ(); };
$("pTopic").onchange=pickQ; $("pType").onchange=pickQ; $("pNext").onclick=pickQ;
$("pSpeak").onclick=()=>cur&&speak(cur.q);
$("pClear").onclick=()=>{ $("pText").value=""; $("pResult").innerHTML=""; };

$("pGen").onclick=async()=>{
  const p=+$("pPart").value, t=$("pTopic").value||"a common IELTS topic";
  const b=$("pGen"); b.disabled=true; b.textContent="Đang tạo…";
  try{
    const r=parseJSON(await callAI(`Create ONE new, realistic IELTS Speaking Part ${p} question about "${t}", in the style of recent exam forecasts. ${p===2?"Include a cue card title starting with 'Describe' and exactly 4 bullet points (the last starts with 'And explain'), plus 4 related Part 3 questions.":""}
Return JSON: {"topic":"short topic name","question":"...",${p===2?'"points":["...","...","...","..."],"part3":["...","...","...","..."]':'"x":0'}}`,{temperature:0.9}));
    const q={p,t:r.topic||t,q:r.question}; if(p===2){ q.pts=r.points||[]; q.p3=r.part3||[]; }
    STORE.customQ.push(q); STORE.save("customQ"); BANK=allQuestions(); refreshFilters(); showQ({...q,custom:true});
    toast("Đã thêm câu mới vào ngân hàng của bạn.");
  }catch(e){ toast(e.message,5000); }
  b.disabled=false; b.textContent="✨ AI tạo câu";
};

/* ---- Thống kê offline ---- */
const FILLERS=["um","uh","er","erm","ah","like","you know","i mean","actually","basically","kind of","sort of"];
function localStats(text,seconds){
  const words=(text.toLowerCase().match(/[a-z']+/g)||[]), uniq=new Set(words).size, low=" "+text.toLowerCase()+" ";
  let fill=0; FILLERS.forEach(f=>{ const m=low.match(new RegExp("\\b"+f+"\\b","g")); if(m) fill+=m.length; });
  return {words:words.length,ttr:words.length?Math.round(uniq/words.length*100):0,fillers:fill,wpm:seconds>5?Math.round(words.length/(seconds/60)):null,seconds};
}
const statsHtml=s=>`<div class="stats"><span>Số từ: <b>${s.words}</b></span><span>Thời gian: <b>${s.seconds?s.seconds+"s":"–"}</b></span><span>Tốc độ: <b>${s.wpm??"–"}</b> từ/phút <span class="muted">(tự nhiên ~120–160)</span></span><span>Đa dạng từ: <b>${s.ttr}%</b></span><span>Từ đệm: <b>${s.fillers}</b></span></div>`;

/* ---- Prompt chấm điểm ---- */
const RUBRIC=`You are a strict, experienced IELTS Speaking examiner. Score with the public IELTS Speaking band descriptors:
- Fluency and Coherence (FC): length relative to the part, hesitation, self-correction, logical development, discourse markers.
- Lexical Resource (LR): range, precision, collocation, idiomatic language, paraphrase.
- Grammatical Range and Accuracy (GRA): variety (complex sentences, conditionals, passives, relative clauses) and error frequency.
- Pronunciation (P): you only have a speech-to-text transcript. Estimate cautiously: words that look mis-recognised or nonsensical in context suggest unclear pronunciation; mention them.
Use half bands. Be realistic: a Part 1 answer under 20 words or a Part 2 answer under 120 words rarely exceeds 5.5. Overall = mean of the 4 criteria rounded to the nearest 0.5.
Answers are transcribed speech: ignore missing punctuation and capitalisation.`;
function gradePrompt(items){
  const qa=items.map((it,i)=>`[${i+1}] Part ${it.p} question: ${it.q}${it.pts?" ("+it.pts.join("; ")+")":""}\nCandidate (${it.seconds||"?"}s): """${it.a||"(no answer)"}"""`).join("\n\n");
  return `${RUBRIC}

${qa}

Return ONLY JSON (comments in Vietnamese; corrections and model answers in English):
{"FC":n,"LR":n,"GRA":n,"P":n,"overall":n,
 "summary":"2-3 câu nhận xét tổng quan",
 "criteria":{"FC":"...","LR":"...","GRA":"...","P":"..."},
 "corrections":[{"text":"exact words from the answer","fix":"corrected version","type":"grammar|vocab|wordform|collocation|structure|pronunciation","why":"giải thích ngắn"}],
 "vocab":[{"basic":"word the candidate used","better":"higher-level alternative","example":"natural example sentence"}],
 "improved":${items.length===1?'"band 7.5-8 version of the answer, keeping the candidate\'s ideas, natural spoken style"':'["band 7.5-8 version for each question, same order"]'},
 "tips":["3 lời khuyên cụ thể để lên band"]}`;
}
function resultHtml(r, stats, audioUrl){
  const imp=Array.isArray(r.improved)?r.improved.map((x,i)=>`<p style="margin:10px 0 4px"><b>Câu ${i+1}</b> <button class="btn ghost sm" data-say="${esc(x)}">🔊</button></p><div class="better">${esc(x)}</div>`).join("")
    :`<div class="better">${esc(r.improved)}</div><button class="btn sec sm" style="margin-top:8px" data-say="${esc(r.improved)}">🔊 Nghe câu mẫu để shadowing</button>`;
  return `<div class="card"><h3>Kết quả</h3>
    ${bandsHtml(r,[["overall","Overall"],["FC","Fluency & Coherence"],["LR","Lexical"],["GRA","Grammar"],["P","Pronunciation*"]])}
    ${stats?statsHtml(stats):""}
    ${audioUrl?`<audio controls src="${audioUrl}" style="width:100%;margin-top:8px"></audio>`:""}
    <p>${esc(r.summary)}</p>
    ${r.criteria?`<table>${Object.entries(r.criteria).map(([k,v])=>`<tr><th style="width:56px">${k}</th><td>${esc(v)}</td></tr>`).join("")}</table>`:""}</div>
  ${r.corrections?.length?`<div class="card"><h3>Sửa lỗi <span class="muted">(đã lưu vào Sổ lỗi)</span></h3>${r.corrections.map(c=>`<div class="fix"><span class="tag">${ERR_TYPES[normType(c.type)]}</span><del>${esc(c.text)}</del> → <ins>${esc(c.fix)}</ins><div class="muted">${esc(c.why)}</div></div>`).join("")}</div>`:""}
  ${r.vocab?.length?`<div class="card"><h3>Nâng cấp từ vựng</h3><table><tr><th>Bạn dùng</th><th>Nên dùng</th><th>Ví dụ</th></tr>${r.vocab.map(v=>`<tr><td>${esc(v.basic)}</td><td><b>${esc(v.better)}</b></td><td>${esc(v.example)}</td></tr>`).join("")}</table></div>`:""}
  <div class="card"><h3>Câu trả lời mẫu (band 7.5–8)</h3>${imp}</div>
  ${r.tips?.length?`<div class="card"><h3>Cách lên band</h3><ul>${r.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`:""}
  <p class="muted">* Pronunciation ước lượng từ bản ghi chữ, chỉ để tham khảo.</p>`;
}
document.addEventListener("click",e=>{ const b=e.target.closest("[data-say]"); if(b) speak(b.dataset.say); });

$("pGrade").onclick=async()=>{
  if(pRec.running){ pRec.stop(); pTimer.stop(); }
  const a=$("pText").value.trim();
  if(!cur||!a){ toast("Chưa có câu trả lời để chấm."); return; }
  const st=localStats(a,pRec.seconds), btn=$("pGrade");
  btn.disabled=true; $("pResult").innerHTML=`<div class="card">⏳ Đang chấm điểm…</div>`;
  try{
    const r=parseJSON(await callAI(gradePrompt([{p:cur.p,q:cur.q,pts:cur.pts,a,seconds:pRec.seconds}])));
    $("pResult").innerHTML=resultHtml(r,st,pRec.audioUrl);
    addErrors(r.corrections,"speaking");
    addHistory({skill:"speaking",task:"Part "+cur.p,q:cur.q,a,scores:{FC:num(r.FC),LR:num(r.LR),GRA:num(r.GRA),P:num(r.P),overall:num(r.overall)},summary:r.summary});
  }catch(e){ $("pResult").innerHTML=`<div class="card warnbox">❌ ${esc(e.message)}</div>`; }
  btn.disabled=false;
};

/* ---- Thi thử ---- */
let mock=null;
const mTimer=makeTimer($("mTimer"));
const mRec=makeRecorder({textEl:$("mText"),interimEl:$("mInterim"),onState:s=>{ $("mRec").textContent=s==="rec"?"⏹ Dừng":"⏺ Bắt đầu nói"; $("mRec").classList.toggle("red",s==="rec"); }});
$("mStart").onclick=()=>{
  const topics=shuffle(Object.keys(D.P1)).slice(0,2);
  const p1=topics.flatMap(t=>shuffle(D.P1[t]).slice(0,3).map(q=>({p:1,t,q})));
  const card=pick(D.P2);
  const p3=shuffle(card.p3).slice(0,4).map(q=>({p:3,t:card.c,q}));
  mock={qs:[...p1,{p:2,t:card.c,q:card.t,pts:card.pts},...p3],i:0,ans:[]};
  $("mockIntro").classList.add("hidden"); $("mockRun").classList.remove("hidden"); $("mResult").innerHTML="";
  showMock();
};
function showMock(){
  const q=mock.qs[mock.i];
  $("mTag").textContent=`Part ${q.p} · ${q.t}`; $("mProg").textContent=`Câu ${mock.i+1}/${mock.qs.length}`;
  $("mQ").textContent=qDisplay(q); $("mText").value=""; mTimer.reset();
  $("mNext").textContent = mock.i===mock.qs.length-1 ? "Nộp bài & chấm ✔" : "Câu tiếp ➜";
  if(q.p===2){
    $("mHint").textContent="1 phút chuẩn bị. Hết giờ sẽ tự ghi âm (tối đa 2 phút)."; $("mRec").disabled=true;
    speak("Now I'm going to give you a topic. You have one minute to prepare.");
    mTimer.start({limit:60,down:true,onEnd:()=>{ $("mRec").disabled=false; mRec.start(); $("mHint").textContent="Bắt đầu nói!"; mTimer.start({limit:120,onEnd:()=>mRec.stop()}); }});
  } else {
    $("mHint").textContent = q.p===1?"Trả lời 20–30 giây.":"Trả lời mở rộng 45–60 giây.";
    $("mRec").disabled=false; speak(q.q);
  }
}
$("mSpeak").onclick=()=>speak(mock?.qs[mock.i].q);
$("mRec").onclick=()=>{ if(mRec.running){ mRec.stop(); mTimer.stop(); } else { mRec.start(); mTimer.start({limit:mock.qs[mock.i].p===3?90:60,onEnd:()=>mRec.stop()}); } };
$("mNext").onclick=async()=>{
  if(mRec.running) mRec.stop(); mTimer.stop();
  await new Promise(r=>setTimeout(r,500));
  const q=mock.qs[mock.i];
  mock.ans.push({...q,a:$("mText").value.trim(),seconds:mRec.seconds,audio:mRec.audioUrl});
  if(mock.i<mock.qs.length-1){ mock.i++; showMock(); return; }
  $("mockRun").classList.add("hidden"); $("mockIntro").classList.remove("hidden");
  $("mResult").innerHTML=`<div class="card">⏳ Đang chấm cả bài thi…</div>`;
  const all=mock.ans.map(x=>x.a).join(" "), secs=mock.ans.reduce((s,x)=>s+(x.seconds||0),0);
  try{
    const r=parseJSON(await callAI(gradePrompt(mock.ans)));
    const transcript=`<div class="card"><h3>Bài làm của bạn</h3>${mock.ans.map((x,i)=>`<p><b>${i+1}. [Part ${x.p}] ${esc(x.q)}</b><br>${esc(x.a)||"<i class='muted'>(không trả lời)</i>"}</p>${x.audio?`<audio controls src="${x.audio}" style="width:100%"></audio>`:""}`).join("")}</div>`;
    $("mResult").innerHTML=resultHtml(r,localStats(all,secs))+transcript;
    addErrors(r.corrections,"speaking");
    addHistory({skill:"speaking",task:"Thi thử",q:"Mock test 3 phần",a:all,scores:{FC:num(r.FC),LR:num(r.LR),GRA:num(r.GRA),P:num(r.P),overall:num(r.overall)},summary:r.summary});
  }catch(e){ $("mResult").innerHTML=`<div class="card warnbox">❌ ${esc(e.message)}</div>`; }
};

refreshFilters(); pickQ();
})();
