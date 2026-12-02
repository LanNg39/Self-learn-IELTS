/* ===== core.js: lưu trữ, AI, giọng nói, hẹn giờ, cài đặt, tab ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch{ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ toast("Bộ nhớ trình duyệt đầy – hãy xuất file sao lưu rồi xoá bớt lịch sử."); } }
};
function toast(msg, ms=2600){ const t=$("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"), ms); }
const fmtTime = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
const wordCount = t => (t.match(/[A-Za-z0-9'’-]+/g) || []).length;
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pick = a => a[Math.floor(Math.random()*a.length)];

/* ---------- Dữ liệu người dùng ---------- */
const STORE = {
  settings: Object.assign({prov:"gemini",key:"",model:"gemini-flash-latest",olUrl:"http://localhost:11434",olModel:"qwen2.5:7b",voice:"",rate:0.95,lang:"en-US",target:7}, LS.get("ielts_settings",{})),
  history: LS.get("ielts_history", []),      // {d, skill:'speaking'|'writing', task, q, scores:{...,overall}, summary}
  errors: LS.get("ielts_errors", []),        // {d, skill, wrong, right, type, why, ctx, known}
  customQ: LS.get("ielts_customQ", []),      // câu Speaking tự thêm / AI tạo
  drafts: LS.get("ielts_drafts", {}),        // promptId -> {text, versions:[{d,text,scores}]}
  known: LS.get("ielts_knownVocab", {}),
  save(k){ const map={settings:"ielts_settings",history:"ielts_history",errors:"ielts_errors",customQ:"ielts_customQ",drafts:"ielts_drafts",known:"ielts_knownVocab"}; LS.set(map[k], this[k]); }
};
function addHistory(h){ STORE.history.unshift({d:Date.now(), ...h}); if(STORE.history.length>500) STORE.history.length=500; STORE.save("history"); }
const ERR_TYPES = {grammar:"Ngữ pháp",vocab:"Từ vựng",spelling:"Chính tả",punctuation:"Dấu câu",wordform:"Từ loại",collocation:"Kết hợp từ",structure:"Cấu trúc câu",cohesion:"Liên kết",style:"Văn phong",pronunciation:"Phát âm"};
const ERR_COLORS = {grammar:"#d13b3b",vocab:"#7c3aed",spelling:"#e11d74",punctuation:"#0891b2",wordform:"#c2410c",collocation:"#9333ea",structure:"#2563eb",cohesion:"#059669",style:"#ca8a04",pronunciation:"#64748b"};
function normType(t){ t=String(t||"").toLowerCase(); for(const k of Object.keys(ERR_TYPES)) if(t.includes(k)) return k; if(/word ?choice|lexic/.test(t)) return "vocab"; if(/article|tense|agreement|preposition/.test(t)) return "grammar"; return "grammar"; }
function addErrors(list, skill){
  const now = Date.now();
  (list||[]).forEach(e=>{
    const wrong=(e.text||e.wrong||"").trim(), right=(e.fix||e.right||"").trim();
    if(!wrong || wrong===right) return;
    const dup = STORE.errors.find(x=>x.wrong.toLowerCase()===wrong.toLowerCase() && x.right.toLowerCase()===right.toLowerCase());
    if(dup){ dup.count=(dup.count||1)+1; dup.d=now; dup.known=false; return; }
    STORE.errors.unshift({d:now, skill, wrong, right, type:normType(e.type), why:e.why||"", count:1, known:false});
  });
  if(STORE.errors.length>1500) STORE.errors.length=1500;
  STORE.save("errors");
}

/* ---------- Tab ---------- */
const TAB_HOOKS = {};
document.querySelectorAll("#mainNav button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
function showTab(name){
  document.querySelectorAll("#mainNav button").forEach(x=>x.classList.toggle("on", x.dataset.tab===name));
  document.querySelectorAll("main>section").forEach(s=>s.classList.toggle("hidden", s.id!=="tab-"+name));
  if(TAB_HOOKS[name]) TAB_HOOKS[name]();
  if(location.hash!=="#"+name) history.replaceState(null,"","#"+name);
  window.scrollTo({top:0});
}
function subnav(navId, onPick){
  const btns=[...document.querySelectorAll(`#${navId} button`)];
  btns.forEach(b=>b.onclick=()=>{ btns.forEach(x=>x.classList.toggle("on",x===b)); onPick(b.dataset.sub||b.dataset.mode||b.dataset.ln, b); });
}

/* ---------- Môi trường ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
(function(){
  const w=[];
  if(!SR) w.push("Trình duyệt này không hỗ trợ nhận giọng nói. Dùng <b>Google Chrome</b> hoặc <b>Microsoft Edge</b> (máy tính hoặc Android) để luyện Speaking bằng giọng. Phần Writing vẫn dùng bình thường.");
  if(w.length){ $("envWarn").innerHTML=w.join("<br>"); $("envWarn").classList.remove("hidden"); }
})();

/* ---------- Đọc câu hỏi (TTS) ---------- */
let VOICES=[];
function loadVoices(){
  VOICES = speechSynthesis.getVoices().filter(v=>v.lang && v.lang.startsWith("en"));
  const sel=$("sVoice"); if(!sel) return;
  sel.innerHTML = VOICES.map(v=>`<option value="${esc(v.name)}">${esc(v.name)} (${v.lang})</option>`).join("") || "<option>(mặc định)</option>";
  if(STORE.settings.voice) sel.value=STORE.settings.voice;
}
if("speechSynthesis" in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
function speak(text){
  if(!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  const v=VOICES.find(v=>v.name===STORE.settings.voice) || VOICES.find(v=>/en-GB/.test(v.lang)) || VOICES[0];
  if(v){ u.voice=v; u.lang=v.lang; } else u.lang="en-GB";
  u.rate=+STORE.settings.rate||0.95;
  speechSynthesis.speak(u);
}

/* ---------- Ghi âm + nhận giọng ---------- */
function makeRecorder({textEl, interimEl, onState}){
  let rec=null, media=null, chunks=[], running=false, stream=null, t0=0;
  const r = {
    audioUrl:null, seconds:0,
    get running(){ return running; },
    async start(){
      if(running) return;
      running=true; t0=Date.now(); r.audioUrl=null; r.seconds=0;
      try{
        stream = await navigator.mediaDevices.getUserMedia({audio:true});
        media = new MediaRecorder(stream); chunks=[];
        media.ondataavailable = e=>{ if(e.data.size) chunks.push(e.data); };
        media.onstop = ()=>{ r.audioUrl = URL.createObjectURL(new Blob(chunks,{type:media.mimeType})); stream.getTracks().forEach(t=>t.stop()); onState&&onState("stopped"); };
        media.start();
      }catch(e){ media=null; toast("Không mở được micro: "+e.message); }
      if(SR){
        rec = new SR(); rec.lang = STORE.settings.lang; rec.continuous = true; rec.interimResults = true;
        rec.onresult = e=>{
          let interim="";
          for(let i=e.resultIndex;i<e.results.length;i++){
            const t=e.results[i][0].transcript;
            if(e.results[i].isFinal) textEl.value=(textEl.value+" "+t.trim()).trim();
            else interim+=t;
          }
          interimEl.textContent=interim;
        };
        rec.onerror = e=>{ if(e.error==="not-allowed") toast("Bạn chưa cho phép dùng micro."); };
        rec.onend = ()=>{ if(running){ try{ rec.start(); }catch{} } };  // Chrome tự ngắt khi im lặng → bật lại
        try{ rec.start(); }catch{}
      }
      onState&&onState("rec");
    },
    stop(){
      if(!running) return;
      running=false; r.seconds=Math.round((Date.now()-t0)/1000);
      try{ rec&&rec.stop(); }catch{} interimEl.textContent="";
      if(media && media.state!=="inactive"){ try{ media.stop(); }catch{} } else onState&&onState("stopped");
    }
  };
  return r;
}

function makeTimer(el){
  let id=null, t0=0, limit=0, onEnd=null, down=false;
  return {
    get running(){ return !!id; },
    elapsed(){ return id||t0 ? Math.floor((Date.now()-t0)/1000) : 0; },
    start(o={}){ this.stop(); limit=o.limit||0; down=!!o.down; onEnd=o.onEnd; t0=Date.now();
      const tick=()=>{ const s=Math.floor((Date.now()-t0)/1000);
        el.textContent=fmtTime(down?Math.max(0,limit-s):s);
        el.style.color=(limit && limit-s<=(limit>300?120:10))?"var(--bad)":"";
        if(limit && s>=limit){ this.stop(); onEnd&&onEnd(); } };
      tick(); id=setInterval(tick,250); },
    stop(){ clearInterval(id); id=null; },
    reset(){ this.stop(); t0=0; el.textContent="0:00"; el.style.color=""; }
  };
}

/* ---------- Gọi AI ---------- */
async function callAI(prompt, {temperature=0.3}={}){
  const S=STORE.settings;
  if(S.prov==="ollama"){
    const r = await fetch(S.olUrl.replace(/\/$/,"")+"/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:S.olModel,prompt,stream:false,format:"json",options:{temperature}})});
    if(!r.ok) throw new Error("Ollama lỗi "+r.status);
    return (await r.json()).response;
  }
  if(!S.key) throw new Error("Chưa có Gemini API key. Vào tab ⚙️ Cài đặt để dán key miễn phí.");
  const url=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(S.model)}:generateContent?key=${encodeURIComponent(S.key)}`;
  let lastErr;
  for(let attempt=0; attempt<2; attempt++){
    const r = await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature,responseMimeType:"application/json"}})});
    const j = await r.json().catch(()=>({}));
    if(r.ok){
      const text=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("");
      if(text) return text;
      lastErr=new Error("AI không trả lời (có thể bị chặn nội dung). Thử lại nhé.");
    } else {
      const msg=j.error?.message||("Gemini lỗi "+r.status);
      if(r.status===429) lastErr=new Error("Đã chạm giới hạn miễn phí của Gemini (quá nhiều lượt/phút hoặc /ngày). Đợi 1 phút rồi thử lại, hoặc đổi sang model flash khác trong Cài đặt.");
      else if(r.status===404) lastErr=new Error("Model “"+S.model+"” không còn. Vào Cài đặt → Tải danh sách model và chọn lại.");
      else if(r.status===400 && /API key/i.test(msg)) lastErr=new Error("API key không hợp lệ. Kiểm tra lại trong Cài đặt.");
      else lastErr=new Error(msg);
      if(r.status!==503 && r.status!==500) break;
    }
    await new Promise(r=>setTimeout(r,1500));
  }
  throw lastErr;
}
function parseJSON(t){
  t=String(t).trim().replace(/^```(?:json)?/i,"").replace(/```$/,"").trim();
  try{ return JSON.parse(t); }
  catch{ const m=t.match(/\{[\s\S]*\}/); if(m){ try{ return JSON.parse(m[0]); }catch{} } throw new Error("AI trả về sai định dạng, bấm chấm lại nhé."); }
}
const num = v => { const n=parseFloat(v); return isNaN(n)?null:n; };
const roundBand = v => Math.round(v*2)/2;

/* ---------- Hiển thị band ---------- */
function bandsHtml(scores, labels){
  const cells = labels.map(([k,n])=>`<div class="band ${k==="overall"?"overall":""}"><b>${scores[k]??"–"}</b><span>${n}</span></div>`).join("");
  return `<div class="bands" style="grid-template-columns:repeat(${labels.length},1fr)">${cells}</div>`;
}

/* ---------- Cài đặt ---------- */
function loadSettingsUI(){
  const S=STORE.settings;
  $("sProv").value=S.prov; $("sKey").value=S.key; $("sOlUrl").value=S.olUrl; $("sOlModel").value=S.olModel;
  $("sRate").value=S.rate; $("sLang").value=S.lang; $("sTarget").value=S.target;
  if(![...$("sModel").options].some(o=>o.value===S.model)) $("sModel").add(new Option(S.model,S.model));
  $("sModel").value=S.model; toggleProv();
}
function toggleProv(){ $("gemBox").classList.toggle("hidden",$("sProv").value!=="gemini"); $("olBox").classList.toggle("hidden",$("sProv").value!=="ollama"); }
function readSettingsUI(){
  Object.assign(STORE.settings,{prov:$("sProv").value,key:$("sKey").value.trim(),model:$("sModel").value,olUrl:$("sOlUrl").value.trim(),olModel:$("sOlModel").value.trim(),
    voice:$("sVoice").value,rate:+$("sRate").value||0.95,lang:$("sLang").value,target:+$("sTarget").value||7});
  STORE.save("settings");
}
$("sProv").onchange=toggleProv;
$("sSave").onclick=()=>{ readSettingsUI(); $("sMsg").textContent="✔ Đã lưu."; toast("Đã lưu cài đặt"); };
["sRate","sLang","sTarget"].forEach(id=>$(id).onchange=readSettingsUI);
$("sVoice").onchange=()=>{ readSettingsUI(); speak("Hello, let's practise IELTS speaking."); };
$("sLoad").onclick=async()=>{
  const key=$("sKey").value.trim(); if(!key){ toast("Dán API key trước đã."); return; }
  $("sMsg").textContent="Đang tải…";
  try{
    const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000&key=${encodeURIComponent(key)}`); const j=await r.json();
    if(!r.ok) throw new Error(j.error?.message||r.status);
    const ms=j.models.filter(m=>(m.supportedGenerationMethods||[]).includes("generateContent") && /gemini/.test(m.name) && !/image|tts|audio|embedding|live|vision|robotics|computer/.test(m.name)).map(m=>m.name.replace("models/",""));
    ms.sort((a,b)=>(/flash/.test(b)-/flash/.test(a)) || (/lite/.test(a)-/lite/.test(b)) || b.localeCompare(a));
    $("sModel").innerHTML=ms.map(m=>`<option>${esc(m)}</option>`).join("");
    if(ms.includes(STORE.settings.model)) $("sModel").value=STORE.settings.model;
    $("sMsg").textContent=`✔ Có ${ms.length} model. Nên chọn loại có chữ “flash” (nhanh, hạn mức miễn phí rộng). Nhớ bấm Lưu.`;
  }catch(e){ $("sMsg").textContent="❌ "+e.message; }
};
$("sTest").onclick=async()=>{ readSettingsUI(); $("sMsg").textContent="Đang thử…";
  try{ parseJSON(await callAI('Reply with JSON {"ok":true}')); $("sMsg").textContent="✔ Kết nối được, sẵn sàng chấm điểm."; }
  catch(e){ $("sMsg").textContent="❌ "+e.message; } };

/* ---------- Sao lưu ---------- */
$("bExport").onclick=()=>{
  const data={v:1,exported:new Date().toISOString(),history:STORE.history,errors:STORE.errors,customQ:STORE.customQ,drafts:STORE.drafts,known:STORE.known};
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
  a.download="ielts-tu-hoc-"+new Date().toISOString().slice(0,10)+".json"; a.click();
};
$("bImport").onchange=async e=>{
  const f=e.target.files[0]; if(!f) return;
  try{ const j=JSON.parse(await f.text());
    ["history","errors","customQ","drafts","known"].forEach(k=>{ if(j[k]){ STORE[k]=j[k]; STORE.save(k); } });
    toast("Đã nhập dữ liệu. Đang tải lại…"); setTimeout(()=>location.reload(),800);
  }catch{ toast("File không hợp lệ."); }
};
$("bReset").onclick=()=>{ if(confirm("Xoá toàn bộ lịch sử, sổ lỗi, bài viết? (API key vẫn giữ)")){ ["ielts_history","ielts_errors","ielts_customQ","ielts_drafts","ielts_knownVocab"].forEach(k=>localStorage.removeItem(k)); location.reload(); } };

document.addEventListener("DOMContentLoaded",()=>{
  loadSettingsUI();
  const start=(location.hash||"").slice(1);
  if(!STORE.settings.key && STORE.settings.prov==="gemini"){ showTab("settings"); $("sMsg").innerHTML="👉 Bước 1: dán Gemini API key miễn phí rồi bấm <b>Lưu</b>."; }
  else if(["speaking","writing","learn","progress","settings"].includes(start)) showTab(start);
});
