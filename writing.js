/* ===== writing.js – luyện viết kiểu Write & Improve ===== */
(function(){
const W = window.WRITING;
const MODES = {
  t2:{label:"Task 2", min:250, time:40, crit:"TR", critName:"Task Response"},
  t1:{label:"Task 1 Academic", min:150, time:20, crit:"TR", critName:"Task Achievement"},
  gt:{label:"Task 1 General", min:150, time:20, crit:"TR", critName:"Task Achievement"},
  free:{label:"Viết tự do", min:0, time:0, crit:"TR", critName:"Task / Content"}
};
const T1NAMES={line:"Line graph",bar:"Bar chart",pie:"Pie chart",table:"Table",mixed:"Mixed charts",process:"Process",map:"Map"};
const TONES={formal:"Trang trọng (Dear Sir or Madam)",semi:"Bán trang trọng (Dear Mr/Ms …)",informal:"Thân mật (Dear + tên)"};
let customW = LS.get("ielts_customW", []);
const saveCustom = ()=>LS.set("ielts_customW", customW);

let mode="t2", cur=null, charts=[], lastCheckText="", lastResult=null;
const wTimer = makeTimer($("wTimer"));

subnav("wrNav", m=>{ mode=m; renderFilters(); pickPrompt(true); });

/* ---------- Danh sách đề ---------- */
function listFor(m){
  if(m==="t2") return [...W.t2.map(x=>({...x,kind:"t2"})), ...customW.filter(x=>x.kind==="t2")];
  if(m==="t1") return [...W.t1.map(x=>({...x,kind:"t1",q:x.prompt})), ...customW.filter(x=>x.kind==="t1")];
  if(m==="gt") return [...W.gt.map(x=>({...x,kind:"gt"})), ...customW.filter(x=>x.kind==="gt")];
  return [];
}
function filtered(){
  const L=listFor(mode);
  if(mode==="t2"){ const ty=$("fType")?.value, tp=$("fTopic")?.value; return L.filter(x=>(!ty||x.type===ty)&&(!tp||x.topic===tp)); }
  if(mode==="t1"){ const ty=$("fType")?.value; return L.filter(x=>!ty||x.type===ty); }
  if(mode==="gt"){ const ty=$("fType")?.value; return L.filter(x=>!ty||x.tone===ty); }
  return [];
}
const short = (s,n=95)=> s.length>n? s.slice(0,n-1)+"…" : s;
function renderFilters(){
  const F=$("wFilters"); let h="";
  if(mode==="t2"){
    h=`<div class="row">
      <div><label class="f">Dạng đề</label><select id="fType"><option value="">Tất cả 9 dạng</option>${Object.entries(W.types).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join("")}</select></div>
      <div><label class="f">Chủ đề</label><select id="fTopic"><option value="">Tất cả 13 chủ đề</option>${W.topics.map(t=>`<option>${esc(t.name)}</option>`).join("")}</select></div>
      <div class="grow"><label class="f">Chọn đề</label><select id="fList" style="width:100%"></select></div></div>`;
  } else if(mode==="t1"){
    h=`<div class="row"><div><label class="f">Dạng biểu đồ</label><select id="fType"><option value="">Tất cả 7 dạng</option>${Object.entries(T1NAMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div>
      <div class="grow"><label class="f">Chọn đề</label><select id="fList" style="width:100%"></select></div></div>`;
  } else if(mode==="gt"){
    h=`<div class="row"><div><label class="f">Loại thư</label><select id="fType"><option value="">Tất cả</option>${Object.entries(TONES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div>
      <div class="grow"><label class="f">Chọn đề</label><select id="fList" style="width:100%"></select></div></div>`;
  } else {
    h=`<div class="row"><div><label class="f">Thể loại</label><select id="fGenre"><option>Essay / bài luận</option><option>Email / thư</option><option>Report / báo cáo</option><option>Review / bài đánh giá</option><option>Story / kể chuyện</option><option>Bất kỳ</option></select></div>
       <div class="grow"><label class="f">Đề bài (không bắt buộc)</label><input id="fFreeQ" style="width:100%" placeholder="Dán đề hoặc để trống – AI sẽ chấm ngữ pháp, từ vựng, cấu trúc câu theo CEFR"></div></div>`;
  }
  if(mode!=="free") h+=`<div class="row" style="margin-top:10px">
      <button class="btn sec sm" id="fRand">🎲 Đề ngẫu nhiên</button>
      <button class="btn sec sm" id="fGen">✨ AI tạo đề mới</button>
      <button class="btn sec sm" id="fOwn">📋 Dán đề của tôi</button>
      <span class="muted" id="fCount"></span></div>
      <div id="fOwnBox" class="hidden" style="margin-top:10px"><textarea id="fOwnText" style="min-height:80px" placeholder="Dán nguyên văn đề bài${mode==="t1"?" (với biểu đồ, hãy gõ thêm số liệu để AI kiểm tra được độ chính xác)":""}"></textarea>
      <button class="btn sm" id="fOwnAdd" style="margin-top:6px">Dùng đề này</button></div>`;
  F.innerHTML=h;
  ["fType","fTopic"].forEach(id=>{ if($(id)) $(id).onchange=()=>pickPrompt(true); });
  if($("fList")) $("fList").onchange=()=>{ const it=filtered().find(x=>x.id===$("fList").value); if(it) setPrompt(it); };
  if($("fRand")) $("fRand").onclick=()=>pickPrompt(true,true);
  if($("fOwn")) $("fOwn").onclick=()=>$("fOwnBox").classList.toggle("hidden");
  if($("fOwnAdd")) $("fOwnAdd").onclick=addOwn;
  if($("fGen")) $("fGen").onclick=genPrompt;
  if($("fGenre")) { $("fGenre").onchange=()=>setPrompt(freePrompt()); $("fFreeQ").oninput=()=>{ cur.q=$("fFreeQ").value; renderPromptCard(); }; }
}
function fillList(){
  const L=filtered(); if(!$("fList")) return L;
  $("fList").innerHTML=L.map((x,i)=>`<option value="${x.id}">${i+1}. ${esc(short(x.q))}${x.custom?" ★":""}</option>`).join("") || "<option>(không có đề)</option>";
  $("fCount").textContent=`${L.length} đề`;
  return L;
}
function freePrompt(){ return {id:"free", kind:"free", q:$("fFreeQ")?.value||"", genre:$("fGenre")?.value||"Essay"}; }
function pickPrompt(reset, random){
  if(mode==="free"){ setPrompt(freePrompt()); return; }
  const L=fillList(); if(!L.length){ cur=null; $("wPromptCard").innerHTML="<p class='muted'>Không có đề cho lựa chọn này.</p>"; return; }
  const last=LS.get("ielts_lastPrompt_"+mode,null);
  let it = random ? pick(L) : (L.find(x=>x.id===last) || L[0]);
  $("fList").value=it.id; setPrompt(it);
}
function addOwn(){
  const q=$("fOwnText").value.trim(); if(!q) return;
  const it={id:"own-"+Date.now(), kind:mode, q, prompt:q, type:mode==="t2"?guessType(q):(mode==="t1"?"custom":undefined), topic:"Đề của tôi", tone:mode==="gt"?guessTone(q):undefined, custom:true};
  customW.push(it); saveCustom(); $("fOwnBox").classList.add("hidden"); $("fOwnText").value="";
  ["fType","fTopic"].forEach(id=>{ if($(id)) $(id).value=""; }); fillList(); $("fList").value=it.id; setPrompt(it);
}
function guessType(q){ const s=q.toLowerCase();
  if(/outweigh/.test(s)) return "outweigh"; if(/positive or (a )?negative/.test(s)) return /why|reason/.test(s)?"twopart":"posneg";
  if(/discuss both/.test(s)) return "discussion"; if(/agree or disagree|to what extent/.test(s)) return "opinion";
  if(/advantages and disadvantages/.test(s)) return "advdis"; if(/solution|what can be done|measures/.test(s)) return "causesol";
  if(/effect|consequence/.test(s)) return "causeeff"; if((s.match(/\?/g)||[]).length>=2) return "twopart"; return "opinion"; }
function guessTone(q){ return /friend/i.test(q)?"informal":/neighbour|landlord|colleague|teacher/i.test(q)?"semi":"formal"; }

async function genPrompt(){
  const b=$("fGen"); b.disabled=true; b.textContent="Đang tạo…";
  try{
    let it;
    if(mode==="t2"){
      const ty=$("fType").value||pick(Object.keys(W.types)), tp=$("fTopic").value||pick(W.topics).name;
      const r=parseJSON(await callAI(`Write ONE new, realistic IELTS Academic Writing Task 2 question. Question type: ${W.types[ty]}. Topic area: ${tp} (Vietnamese label). Match the exact wording conventions of real IELTS exams (e.g. "To what extent do you agree or disagree?", "Discuss both views and give your own opinion."). Return JSON {"question":"..."}`,{temperature:0.95}));
      it={id:"ai-"+Date.now(),kind:"t2",q:r.question,type:ty,topic:tp,custom:true,src:"AI"};
    } else if(mode==="t1"){
      const ty=["line","bar","pie","table"].includes($("fType").value)?$("fType").value:pick(["line","bar","pie","table"]);
      const shape={line:'{"unit":"...","labels":["2000","2005",...],"series":[{"name":"...","data":[numbers]}]}',bar:'{"unit":"...","labels":["category",...],"series":[{"name":"...","data":[numbers]}]}',pie:'{"pies":[{"title":"year","labels":[...],"data":[percentages summing to 100]},{"title":"year","labels":[same],"data":[...]}]}',table:'{"cols":["header",...],"rows":[["row name",numbers...]]}'}[ty];
      const r=parseJSON(await callAI(`Create ONE realistic IELTS Academic Writing Task 1 ${T1NAMES[ty]} task with invented but plausible data (3-4 series or categories, clear trends, at least one notable feature). Return JSON {"prompt":"The ${ty==="table"?"table":ty==="pie"?"pie charts":ty==="bar"?"bar chart":"graph"} shows ...","chart":${shape}}`,{temperature:0.95}));
      it={id:"ai-"+Date.now(),kind:"t1",type:ty,q:r.prompt,prompt:r.prompt,chart:r.chart,custom:true,src:"AI"};
    } else {
      const tone=$("fType").value||pick(Object.keys(TONES));
      const r=parseJSON(await callAI(`Write ONE realistic IELTS General Training Writing Task 1 letter task. Tone: ${tone}. Format: situation sentence, "Write a letter to ... In your letter:" followed by exactly 3 bullet points separated by semicolons. Return JSON {"question":"..."}`,{temperature:0.95}));
      it={id:"ai-"+Date.now(),kind:"gt",q:r.question,tone,custom:true,src:"AI"};
    }
    customW.push(it); saveCustom(); fillList(); $("fList").value=it.id;
    if(!$("fList").value){ ["fType","fTopic"].forEach(id=>{ if($(id)) $(id).value=""; }); fillList(); $("fList").value=it.id; }
    setPrompt(it); toast("Đã tạo đề mới (★ trong danh sách).");
  }catch(e){ toast(e.message,5000); }
  b.disabled=false; b.textContent="✨ AI tạo đề mới";
}

/* ---------- Hiển thị đề ---------- */
function setPrompt(it){
  saveDraftNow();
  cur=it; if(mode!=="free") LS.set("ielts_lastPrompt_"+mode, it.id);
  renderPromptCard(); renderHelp();
  const d=STORE.drafts[draftKey()];
  $("wText").value = d?.text || ""; updateWc(); renderVersions();
  $("wResult").innerHTML=""; wTimer.reset(); $("wTimerBtn").textContent="▶ Bấm giờ";
  $("wTimeSel").value = MODES[mode].time;
}
const draftKey = ()=> cur ? (cur.id==="free" ? "free" : cur.id) : "none";
function renderPromptCard(){
  charts.forEach(c=>c.destroy()); charts=[];
  const C=$("wPromptCard"); if(!cur){ C.innerHTML=""; return; }
  let tags="", body="", instr="";
  if(mode==="t2"){
    tags=`<span class="tag blue">${esc(W.types[cur.type]||"Task 2")}</span><span class="tag">${esc(cur.topic||"")}</span>${cur.src==="sổ ôn"?'<span class="tag">Sổ ôn 30 ngày</span>':cur.src==="AI"?'<span class="tag">AI tạo</span>':""}`;
    body=`<div class="q">${esc(cur.q)}</div>`;
    instr="Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words. (40 phút)";
  } else if(mode==="t1"){
    tags=`<span class="tag blue">${esc(T1NAMES[cur.type]||"Task 1")}</span>${cur.src==="AI"?'<span class="tag">AI tạo – số liệu giả lập</span>':'<span class="tag">Số liệu tự lập để luyện</span>'}`;
    body=`<div class="q">${esc(cur.q)}</div><div id="wVisual"></div>`;
    instr="Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words. (20 phút)";
  } else if(mode==="gt"){
    tags=`<span class="tag blue">Letter · ${esc(TONES[cur.tone]||"")}</span>`;
    const parts=cur.q.split(/In your letter:?/i);
    const bullets=(parts[1]||"").split(/;\s*/).map(s=>s.trim().replace(/\.$/,"")).filter(Boolean);
    body=`<div class="q" style="font-weight:500">${esc(parts[0].trim())}</div>${bullets.length?`<b>In your letter:</b><ul>${bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`:""}`;
    instr=`Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <b>${cur.tone==="formal"?"Dear Sir or Madam,":cur.tone==="semi"?"Dear Mr/Ms …,":"Dear …,"}</b> (20 phút)`;
  } else {
    tags=`<span class="tag blue">Viết tự do · ${esc(cur.genre)}</span>`;
    body=cur.q?`<div class="q">${esc(cur.q)}</div>`:`<p class="muted" style="margin:6px 0">Viết bất cứ gì bằng tiếng Anh – đoạn văn, email, bài luận… AI sẽ chỉ lỗi ngữ pháp, từ vựng, cấu trúc câu và cho trình độ CEFR, giống Write & Improve của Cambridge. Sửa xong bấm chấm lại để xem bản nháp mới tiến bộ thế nào.</p>`;
  }
  C.innerHTML=`${tags}${body}${instr?`<p class="muted" style="margin:8px 0 0">${instr}</p>`:""}`;
  if(mode==="t1") renderVisual(cur, $("wVisual"));
}

/* ---------- Vẽ biểu đồ / quy trình / bản đồ ---------- */
const PALETTE=["#2f5bea","#e8743b","#19a979","#945ecf","#d6457a","#13a4b4","#8d9cb3"];
function chartCanvas(box){ const d=document.createElement("div"); d.className="chartbox"; const c=document.createElement("canvas"); d.appendChild(c); box.appendChild(d); return c; }
function drawXY(box, kind, spec, title){
  if(!window.Chart){ box.insertAdjacentHTML("beforeend", tableFromSeries(spec)); return; }
  const ctx=chartCanvas(box);
  charts.push(new Chart(ctx,{type:kind,data:{labels:spec.labels,datasets:spec.series.map((s,i)=>({label:s.name,data:s.data,borderColor:PALETTE[i%7],backgroundColor:PALETTE[i%7]+(kind==="bar"?"":"33"),tension:.15,pointRadius:4,borderWidth:2}))},
    options:{animation:false,responsive:true,maintainAspectRatio:false,plugins:{title:{display:!!title,text:title},legend:{position:"bottom"}},scales:{y:{beginAtZero:true,title:{display:!!spec.unit,text:spec.unit}}}}}));
}
function tableFromSeries(spec){ return `<table class="datatable"><tr><th></th>${spec.labels.map(l=>`<th>${esc(l)}</th>`).join("")}</tr>${spec.series.map(s=>`<tr><td>${esc(s.name)}</td>${s.data.map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</table>`; }
function drawPie(box, p){
  if(!window.Chart){ box.insertAdjacentHTML("beforeend",`<b>${esc(p.title)}</b><table class="datatable">${p.labels.map((l,i)=>`<tr><td>${esc(l)}</td><td>${p.data[i]}%</td></tr>`).join("")}</table>`); return; }
  const ctx=chartCanvas(box);
  charts.push(new Chart(ctx,{type:"pie",data:{labels:p.labels,datasets:[{data:p.data,backgroundColor:p.labels.map((_,i)=>PALETTE[i%7])}]},
    options:{animation:false,responsive:true,maintainAspectRatio:false,plugins:{title:{display:true,text:p.title},legend:{position:"bottom"},tooltip:{callbacks:{label:c=>`${c.label}: ${c.raw}%`}}}}}));
}
const htmlTable = t => `${t.title?`<b>${esc(t.title)}</b>`:""}<table class="datatable"><tr>${t.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${t.rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</table>`;
function renderVisual(it, box){
  const c=it.chart; if(!c){ box.innerHTML='<p class="muted">(Đề tự dán – không có hình. Nếu có số liệu, hãy ghi trong đề để AI kiểm tra.)</p>'; return; }
  try{
    if(it.type==="line"||it.type==="bar") drawXY(box,it.type,c);
    else if(it.type==="pie"){ const g=document.createElement("div"); g.className=c.pies.length>1?"charts2":""; box.appendChild(g); c.pies.forEach(p=>drawPie(g,p)); }
    else if(it.type==="table") box.innerHTML=htmlTable(c);
    else if(it.type==="mixed"){ const g=document.createElement("div"); g.className="charts2"; box.appendChild(g);
      c.parts.forEach(p=>{ const cell=document.createElement("div"); g.appendChild(cell);
        if(p.kind==="pie") drawPie(cell,p); else if(p.kind==="table") cell.innerHTML=htmlTable(p); else drawXY(cell,p.kind,p,p.title); }); }
    else if(it.type==="process") box.innerHTML=`<div class="steps">${c.steps.map((s,i)=>`<div class="step"><b>${i+1}</b>${esc(s)}</div>`).join('<span class="arrow">➜</span>')}${c.cycle?'<span class="arrow">↺ quay lại bước 1</span>':""}</div>`;
    else if(it.type==="map") box.innerHTML=`<div class="maps">${["before","after"].map(k=>`<div class="mapcol"><h5>🗺️ ${esc(c[k].title)}</h5><ul>${c[k].items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div><p class="muted">Bản đồ được mô tả bằng chữ: hãy hình dung vị trí và mô tả thay đổi bằng giới từ chỉ hướng.</p>`;
  }catch(e){ box.innerHTML='<p class="muted">Không vẽ được biểu đồ: '+esc(e.message)+'</p>'; }
}

/* ---------- Cột gợi ý ---------- */
let helpTab="frame";
function renderHelp(){
  const H=$("wHelp"); if(!cur){ H.innerHTML=""; return; }
  const tabs = mode==="t2" ? [["frame","Khung"],["ideas","Ý"],["vocab","Từ vựng"],["para","Paraphrase"]]
             : mode==="t1" ? [["frame","Khung"],["vocab","Cụm từ"],["para","Paraphrase"]]
             : mode==="gt" ? [["frame","Khung thư"]] : [["frame","Checklist"]];
  if(!tabs.some(t=>t[0]===helpTab)) helpTab="frame";
  H.innerHTML=`<div class="subnav" style="margin-bottom:10px">${tabs.map(([k,n])=>`<button data-h="${k}" class="${k===helpTab?"on":""}">${n}</button>`).join("")}</div><div id="wHelpBody"></div>`;
  H.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{ helpTab=b.dataset.h; renderHelp(); });
  $("wHelpBody").innerHTML=helpContent();
  $("wHelpBody").querySelectorAll("[data-ins]").forEach(el=>el.onclick=()=>insertAtCursor(el.dataset.ins));
}
const topicOf = name => W.topics.find(t=>t.name===name);
function methodsHtml(codes){
  return (codes||"").split(/,\s*/).filter(Boolean).map(code=>{ const m=W.methods.find(x=>code.startsWith(x.code)||x.code.startsWith(code.split(" ")[0])); if(!m) return "";
    return `<details><summary><b>${esc(m.code)}</b> – ${esc(m.name.split(":")[1]||m.name)}</summary><p style="margin:4px 0">${esc(m.explain)}</p><p style="margin:4px 0"><i>${esc(m.frame)}</i></p><p class="muted" style="margin:4px 0">VD: ${esc(m.example)}</p></details>`; }).join("");
}
function helpContent(){
  if(mode==="t2"){
    const f=W.frames[cur.type]; const tp=topicOf(cur.topic);
    if(helpTab==="frame"){
      if(!f) return "<p class='muted'>Chưa xác định dạng đề.</p>";
      return `<h3 style="font-size:15px">${esc(f.name)}</h3><div class="kv">
        <b>Nhận diện</b><span>${esc(f.detect)}</span>
        <b>Mở bài</b><span>Câu 1: paraphrase đề.<br>Câu 2 (thesis): <i data-ins="${esc(f.thesis)}" style="cursor:copy">${esc(f.thesis)}</i></span>
        <b>Thân bài 1</b><span>${esc(f.body1)}</span>
        <b>Thân bài 2</b><span>${esc(f.body2)}</span>
        <b>Kết bài</b><span><i data-ins="${esc(f.conclusion)}" style="cursor:copy">${esc(f.conclusion)}</i></span>
        <b>✅ Bắt buộc</b><span>${esc(f.must)}</span>
        <b>⛔ Không viết</b><span>${esc(f.mustnot)}</span></div>
        <p class="muted">Bấm vào câu mẫu để chèn vào bài. Thân bài 5 câu: Topic sentence → Giải thích → Ví dụ → Hệ quả → Câu nối về thesis.</p>
        <h4>Phương pháp triển khai ý gợi ý</h4>${methodsHtml(cur.methods||[f.m1,f.m2].join(", "))}
        ${cur.hint?`<details style="margin-top:10px"><summary>💡 Gợi ý dàn ý (thử tự nghĩ trước đã)</summary><div class="okbox" style="margin-top:6px">${esc(cur.hint)}</div></details>`:""}`;
    }
    if(helpTab==="ideas") return tp?`<div class="kv"><b>3 góc nhìn</b><span>${esc(tp.angles)}</span><b>Ý ủng hộ</b><span>${esc(tp.pro)}</span><b>Ý phản đối</b><span>${esc(tp.con)}</span></div><h4>Góc đề hay gặp</h4><p class="muted">${esc(tp.common)}</p>`:"<p class='muted'>Không có dữ liệu chủ đề cho đề này.</p>";
    if(helpTab==="vocab") return tp?`<p class="muted">Bấm vào từ để chèn vào bài.</p>${tp.vocab.map(v=>`<div style="margin:6px 0"><b data-ins="${esc(v.w)}" style="cursor:copy;color:var(--pri)">${esc(v.w)}</b> – ${esc(v.vi)}<br><span class="muted" data-ins="${esc(v.col)}" style="cursor:copy">↳ ${esc(v.col)}</span></div>`).join("")}<h4>Paraphrase từ khoá chủ đề</h4>${tp.para.map(p=>`<div class="muted">${esc(p)}</div>`).join("")}`:"<p class='muted'>Không có từ vựng cho chủ đề này.</p>";
    if(helpTab==="para") return `<table>${W.para_t2.map(([a,b])=>`<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</table>`;
  }
  if(mode==="t1"){
    const t=W.t1types[cur.type];
    if(helpTab==="frame") return `${t?`<h3 style="font-size:15px">${esc(t.name)}</h3><div class="kv">
        <b>Intro</b><span><i data-ins="${esc(t.intro)}" style="cursor:copy">${esc(t.intro)}</i></span>
        <b>Overview</b><span><i data-ins="${esc(t.overview)}" style="cursor:copy">${esc(t.overview)}</i></span>
        <b>Body 1</b><span>${esc(t.body1)}</span><b>Body 2</b><span>${esc(t.body2)}</span>
        <b>⚠️ Lỗi hay gặp</b><span>${esc(t.mistakes)}</span></div>`:""}
        <h4>Quy tắc chung</h4>${W.t1rules.map(([a,b])=>`<div style="margin:4px 0"><b>${esc(a)}:</b> ${esc(b)}</div>`).join("")}
        ${cur.hint?`<details style="margin-top:10px"><summary>💡 Gợi ý hướng làm (thử tự tìm trước)</summary><div class="okbox" style="margin-top:6px">${esc(cur.hint)}</div></details>`:""}`;
    if(helpTab==="vocab") return `${t?`<h4 style="margin-top:0">Cụm từ cho ${esc(t.name)}</h4><div class="pill-list">${t.phrases.split(/,\s*/).map(p=>`<span class="tag" data-ins="${esc(p)}" style="cursor:copy">${esc(p)}</span>`).join("")}</div>`:""}
        <h4>Nhóm từ mô tả số liệu</h4><table>${W.t1phr.map(([a,b,c])=>`<tr><th>${esc(a)}</th><td>${esc(b)}<div class="muted">${esc(c)}</div></td></tr>`).join("")}</table>`;
    if(helpTab==="para") return `<table>${W.para_t1.map(([a,b])=>`<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</table>`;
  }
  if(mode==="gt"){
    const tone=cur.tone||"formal";
    const open={formal:"Dear Sir or Madam,",semi:"Dear Mr Nguyen, / Dear Ms Smith,",informal:"Dear Anna,"}[tone];
    const close={formal:"Yours faithfully,\n[Full name]",semi:"Yours sincerely,\n[Full name]",informal:"Best wishes, / Lots of love,\n[First name]"}[tone];
    const first={formal:"I am writing to complain about / enquire about / apply for …",semi:"I am writing to let you know that …",informal:"Thanks so much for your last letter – it was great to hear from you!"}[tone];
    return `<div class="kv"><b>Mở đầu</b><span data-ins="${esc(open)}" style="cursor:copy">${esc(open)}</span>
      <b>Đoạn 1</b><span>Lý do viết thư: <i data-ins="${esc(first)}" style="cursor:copy">${esc(first)}</i></span>
      <b>Đoạn 2–4</b><span>Mỗi gạch đầu dòng trong đề = 1 đoạn. Phải trả lời đủ cả 3 ý, thiếu một ý là mất điểm Task Achievement.</span>
      <b>Đoạn cuối</b><span>${tone==="informal"?"Can't wait to see you! / Write back soon.":"I look forward to hearing from you. / I would appreciate a prompt reply."}</span>
      <b>Kết thư</b><span style="white-space:pre-line">${esc(close)}</span></div>
      <h4>Giọng văn</h4><p>${tone==="formal"?"Trang trọng: không viết tắt (I am, không I'm), câu đầy đủ, từ lịch sự (I would be grateful if…, Could you please…).":tone==="semi"?"Lịch sự nhưng gần gũi: có thể viết tắt nhẹ, vẫn tránh tiếng lóng.":"Thân mật: viết tắt thoải mái (I'm, can't), câu hỏi thăm, từ cảm thán, phrasal verbs."}</p>
      <h4>Lỗi hay gặp</h4><ul><li>Dùng “Yours faithfully” khi đã biết tên người nhận (phải là “Yours sincerely”).</li><li>Trộn giọng trang trọng và thân mật.</li><li>Viết dưới 150 từ hoặc bỏ sót một ý trong đề.</li></ul>`;
  }
  return `<h3 style="font-size:15px">Checklist trước khi nộp</h3>
   <div class="check"><span class="ic">☐</span>Mỗi đoạn có câu chủ đề rõ ràng</div>
   <div class="check"><span class="ic">☐</span>Có từ nối giữa các câu và đoạn (However, As a result, For instance…)</div>
   <div class="check"><span class="ic">☐</span>Dùng cả câu đơn và câu phức (because, although, which, if…)</div>
   <div class="check"><span class="ic">☐</span>Kiểm tra mạo từ a/an/the, số nhiều, chia động từ theo chủ ngữ</div>
   <div class="check"><span class="ic">☐</span>Thì động từ thống nhất</div>
   <div class="check"><span class="ic">☐</span>Tránh lặp từ – dùng từ đồng nghĩa</div>
   <p class="muted">Cách dùng giống Write & Improve: viết → chấm → sửa theo các chỗ gạch chân → chấm lại để xem tiến bộ qua từng bản nháp.</p>`;
}
function insertAtCursor(text){
  const ta=$("wText"), s=ta.selectionStart??ta.value.length, e=ta.selectionEnd??s;
  const pre=ta.value.slice(0,s), sp=pre && !/\s$/.test(pre) ? " " : "";
  ta.value=pre+sp+text+ta.value.slice(e); ta.focus(); const p=s+sp.length+text.length; ta.setSelectionRange(p,p);
  updateWc(); scheduleSave();
}

/* ---------- Soạn thảo: đếm từ, tự lưu, bấm giờ ---------- */
function updateWc(){
  const n=wordCount($("wText").value), min=MODES[mode].min;
  $("wWc").textContent = `${n} từ${min?` / tối thiểu ${min}`:""}`;
  $("wWc").classList.toggle("low", !!min && n>0 && n<min);
}
let saveT=null;
function scheduleSave(){ clearTimeout(saveT); saveT=setTimeout(saveDraftNow,700); }
function saveDraftNow(){
  if(!cur) return; const k=draftKey(), t=$("wText").value;
  const d=STORE.drafts[k] || (STORE.drafts[k]={versions:[]});
  if(d.text===t) return; d.text=t; d.q=cur.q; d.mode=mode; STORE.save("drafts");
  $("wSaved").textContent="✓ đã tự lưu";
}
$("wText").addEventListener("input",()=>{ updateWc(); $("wSaved").textContent=""; scheduleSave(); });
$("wTimerBtn").onclick=()=>{
  if(wTimer.running){ wTimer.stop(); $("wTimerBtn").textContent="▶ Bấm giờ"; return; }
  const m=+$("wTimeSel").value;
  wTimer.start(m?{limit:m*60,down:true,onEnd:()=>{ toast("⏰ Hết giờ! Dừng viết và kiểm tra lại bài.",5000); $("wTimerBtn").textContent="▶ Bấm giờ"; }}:{});
  $("wTimerBtn").textContent="⏸ Dừng";
};
$("wClear").onclick=()=>{ if($("wText").value && !confirm("Xoá bài đang viết?")) return; $("wText").value=""; updateWc(); saveDraftNow(); $("wResult").innerHTML=""; };
function renderVersions(){
  const d=STORE.drafts[draftKey()], V=$("wVersions");
  if(!d?.versions?.length){ V.innerHTML=""; return; }
  V.innerHTML=`<span class="muted">Bản nháp:</span>`+d.versions.map((v,i)=>`<button class="btn sec sm" data-v="${i}" title="${new Date(v.d).toLocaleString("vi-VN")}">#${i+1}${v.scores?.overall!=null?" · "+v.scores.overall:""}</button>`).join("");
  V.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{ const v=d.versions[+b.dataset.v];
    if(confirm(`Mở lại bản nháp #${+b.dataset.v+1}? Bài đang viết sẽ được thay bằng bản này.`)){ $("wText").value=v.text; updateWc(); saveDraftNow(); if(v.result) showResult(v.result, v.text, +b.dataset.v); } });
}

/* ---------- Chấm bài ---------- */
function taskContext(){
  const wc=wordCount($("wText").value), mins=Math.round(wTimer.elapsed()/60);
  if(mode==="t2"){ const f=W.frames[cur.type];
    return `TASK: IELTS Academic Writing Task 2 (minimum 250 words). Question type: ${W.types[cur.type]}.
QUESTION: ${cur.q}
${f?`Type requirements – must include: ${f.must}. Must NOT: ${f.mustnot}.`:""}`; }
  if(mode==="t1") return `TASK: IELTS Academic Writing Task 1 (minimum 150 words), ${T1NAMES[cur.type]||"chart"}.
PROMPT: ${cur.q}. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.
VISUAL DATA (JSON – use it to check every number the candidate wrote): ${JSON.stringify(cur.chart||"not provided")}
Key rules: a clear overview paragraph is required; no opinions or causes not shown; no conclusion with opinions.`;
  if(mode==="gt") return `TASK: IELTS General Training Writing Task 1 letter (minimum 150 words). Expected tone: ${cur.tone}.
PROMPT: ${cur.q}
Check: all three bullet points covered, correct opening/closing for the tone, consistent register.`;
  return `TASK: free writing practice (genre: ${cur.genre}). ${cur.q?"Prompt: "+cur.q:"No prompt given – judge content on clarity and organisation only."}`;
}
function checkPrompt(text, quick){
  const wc=wordCount(text);
  const errSchema=`"errors":[{"text":"EXACT substring copied character-for-character from the candidate text (2-12 words, just enough to locate the error)","fix":"corrected replacement for that substring","type":"grammar|vocab|spelling|punctuation|wordform|collocation|structure|cohesion|style","why":"giải thích ngắn bằng tiếng Việt, nêu quy tắc"}]`;
  const common=`List EVERY clear error (up to 30), in the order they appear. Do not flag correct British/American spelling variants. "text" must appear exactly in the candidate text.`;
  if(quick) return `You are a meticulous English writing tutor (like Cambridge Write & Improve). Find language errors in the candidate text.
${taskContext()}
CANDIDATE TEXT (${wc} words):
"""${text}"""
${common}
Return ONLY JSON: {${errSchema},"sentences":[{"original":"a weak but correct sentence from the text","better":"more natural/advanced version","why":"tiếng Việt"}],"summary":"1-2 câu nhận xét tiếng Việt"}`;
  const isFree=mode==="free";
  return `You are a strict, experienced IELTS Writing examiner and a meticulous tutor (like Cambridge Write & Improve). Score using the public IELTS Writing band descriptors.
${taskContext()}
CANDIDATE TEXT (${wc} words${wTimer.elapsed()>30?`, written in about ${Math.max(1,Math.round(wTimer.elapsed()/60))} minutes`:""}):
"""${text}"""
Scoring notes: penalise Task Response/Achievement if under the word minimum, off-topic, missing parts of the question, missing overview (Task 1) or unclear position (Task 2 where required). Use half bands. Overall = mean of 4 criteria rounded to nearest 0.5. Be realistic, not generous.
${common}
Return ONLY JSON (all comments in Vietnamese, corrections and model text in English):
{"TR":n,"CC":n,"LR":n,"GRA":n,"overall":n,${isFree?'"cefr":"A2|B1|B2|C1|C2",':""}
 "summary":"2-3 câu nhận xét tổng quan",
 "criteria":{"TR":"...","CC":"...","LR":"...","GRA":"..."},
 "structure":[{"part":"tên phần (vd: Mở bài – paraphrase, Thesis, Overview, Thân bài 1, Kết bài, Đủ 3 ý của thư...)","ok":true,"comment":"..."}],
 ${mode==="t1"?'"data_check":["nhận xét về độ chính xác số liệu, nêu cụ thể số nào sai hoặc thiếu đặc điểm chính nào"],':""}
 ${errSchema},
 "sentences":[{"original":"a weak but correct sentence","better":"band 8 version","why":"..."}],
 "improved":"a full band 8 rewrite that keeps the candidate's ideas and structure",
 "tips":["3 việc cụ thể nhất cần làm để lên 0.5–1 band"]}`;
}
async function runCheck(quick){
  const text=$("wText").value.trim();
  if(!cur){ toast("Chọn đề trước."); return; }
  if(wordCount(text)<20){ toast("Bài quá ngắn để chấm (cần ít nhất ~20 từ)."); return; }
  saveDraftNow();
  const btns=[$("wCheck"),$("wQuick")]; btns.forEach(b=>b.disabled=true);
  $("wResult").innerHTML=`<div class="card">⏳ ${quick?"Đang tìm lỗi…":"Đang chấm điểm và chỉ lỗi… (khoảng 10–30 giây)"}</div>`;
  $("wResult").scrollIntoView({behavior:"smooth",block:"start"});
  try{
    const r=parseJSON(await callAI(checkPrompt(text,quick),{temperature:0.2}));
    r.quick=quick;
    const d=STORE.drafts[draftKey()] || (STORE.drafts[draftKey()]={versions:[]});
    const scores = quick ? null : {TR:num(r.TR),CC:num(r.CC),LR:num(r.LR),GRA:num(r.GRA),overall:num(r.overall)};
    d.versions.push({d:Date.now(), text, scores, result:r}); if(d.versions.length>12) d.versions.shift();
    STORE.save("drafts");
    addErrors(r.errors,"writing");
    if(!quick) addHistory({skill:"writing",task:MODES[mode].label,q:cur.q||"(tự do)",a:text,words:wordCount(text),scores,summary:r.summary,cefr:r.cefr});
    showResult(r, text, d.versions.length-1); renderVersions();
  }catch(e){ $("wResult").innerHTML=`<div class="card warnbox">❌ ${esc(e.message)}</div>`; }
  btns.forEach(b=>b.disabled=false);
}
$("wCheck").onclick=()=>runCheck(false);
$("wQuick").onclick=()=>runCheck(true);

/* ---------- Gạch chân lỗi trong bài ---------- */
function annotate(text, errors){
  const spans=[]; let cursor=0; const low=text.toLowerCase();
  (errors||[]).forEach((e,i)=>{
    const s=(e.text||"").trim(); if(!s) return;
    let idx=text.indexOf(s,cursor); if(idx<0) idx=text.indexOf(s); if(idx<0) idx=low.indexOf(s.toLowerCase(),cursor); if(idx<0) idx=low.indexOf(s.toLowerCase());
    if(idx<0){ e._miss=true; return; }
    const end=idx+s.length;
    if(spans.some(p=>idx<p.end && end>p.start)){ e._miss=true; return; }
    spans.push({start:idx,end,i}); cursor=end;
  });
  spans.sort((a,b)=>a.start-b.start);
  let h="", pos=0;
  spans.forEach(sp=>{ const e=errors[sp.i]; h+=esc(text.slice(pos,sp.start))+`<mark class="t-${normType(e.type)}" data-e="${sp.i}">${esc(text.slice(sp.start,sp.end))}</mark>`; pos=sp.end; });
  return h+esc(text.slice(pos));
}
function errDetail(e){ const t=normType(e.type);
  return `<span class="tag" style="background:${ERR_COLORS[t]}1a;color:${ERR_COLORS[t]}">${ERR_TYPES[t]}</span><del>${esc(e.text)}</del> → <ins>${esc(e.fix)}</ins><div style="margin-top:4px">${esc(e.why)}</div>`; }

function showResult(r, text, vIdx){
  lastResult=r; lastCheckText=text;
  const d=STORE.drafts[draftKey()]; const prev=d?.versions?.slice(0,vIdx).reverse().find(v=>v.scores);
  const errs=r.errors||[];
  const counts={}; errs.forEach(e=>{ const t=normType(e.type); counts[t]=(counts[t]||0)+1; });
  const crit=MODES[mode].critName;
  let h="";
  if(!r.quick){
    const delta = prev?.scores?.overall!=null && r.overall!=null ? (num(r.overall)-prev.scores.overall) : null;
    h+=`<div class="card"><h3>Kết quả bản nháp #${vIdx+1}${delta!=null?` <span class="tag ${delta>0?"blue":""}">${delta>0?"▲ +":delta<0?"▼ ":"= "}${delta} so với bản trước</span>`:""}</h3>
      ${bandsHtml(r,[["overall","Overall"],["TR",crit],["CC","Coherence & Cohesion"],["LR","Lexical Resource"],["GRA","Grammar"]])}
      ${r.cefr?`<p><b>Trình độ CEFR ước tính: <span class="tag blue" style="font-size:14px">${esc(r.cefr)}</span></b></p>`:""}
      <div class="stats"><span>Số từ: <b>${wordCount(text)}</b></span><span>Số lỗi tìm thấy: <b>${errs.length}</b></span><span>Mục tiêu: <b>${STORE.settings.target}</b></span></div>
      <p>${esc(r.summary)}</p>
      ${r.criteria?`<table>${Object.entries(r.criteria).map(([k,v])=>`<tr><th style="width:56px">${k==="TR"?(mode==="t2"?"TR":"TA"):k}</th><td>${esc(v)}</td></tr>`).join("")}</table>`:""}</div>`;
  } else h+=`<div class="card"><h3>Kiểm tra lỗi nhanh</h3><p>${esc(r.summary||"")}</p><div class="stats"><span>Số lỗi: <b>${errs.length}</b></span></div></div>`;

  h+=`<div class="card"><h3>Bài của bạn – bấm vào chỗ gạch chân để xem cách sửa</h3>
    <div class="legend">${Object.entries(counts).map(([t,n])=>`<span><span class="dot" style="background:${ERR_COLORS[t]}"></span>${ERR_TYPES[t]} (${n})</span>`).join("")||"<span class='muted'>Không tìm thấy lỗi rõ ràng 🎉</span>"}</div>
    <div class="annot" id="wAnnot">${annotate(text,errs)}</div>
    <div class="errbox" id="wErrBox"><span class="muted">👆 Bấm vào một chỗ gạch chân.</span></div>
    ${errs.some(e=>e._miss)?`<details><summary class="muted">Lỗi không định vị được trong bài (${errs.filter(e=>e._miss).length})</summary>${errs.filter(e=>e._miss).map(e=>`<div class="fix">${errDetail(e)}</div>`).join("")}</details>`:""}
    <details><summary>Xem tất cả lỗi dạng danh sách</summary>${errs.map(e=>`<div class="fix">${errDetail(e)}</div>`).join("")}</details>
    <div class="row" style="margin-top:10px"><button class="btn" id="wRevise">✍️ Sửa bài theo góp ý</button><button class="btn sec" id="wApplyAll" title="Thay tất cả chỗ sai bằng bản sửa – dùng để so sánh, nên tự sửa thì nhớ lâu hơn">Áp dụng tất cả bản sửa</button></div></div>`;

  if(r.structure?.length) h+=`<div class="card"><h3>Cấu trúc bài</h3>${r.structure.map(s=>`<div class="check"><span class="ic">${s.ok?"✅":"⚠️"}</span><div><b>${esc(s.part)}</b> – ${esc(s.comment)}</div></div>`).join("")}</div>`;
  if(r.data_check?.length) h+=`<div class="card"><h3>Kiểm tra số liệu</h3><ul>${r.data_check.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;
  if(r.sentences?.length) h+=`<div class="card"><h3>Nâng cấp câu</h3>${r.sentences.map(s=>`<div class="fix" style="border-color:var(--pri);background:#f6f8ff"><div class="muted">${esc(s.original)}</div><div style="margin:4px 0"><b>→ ${esc(s.better)}</b></div><div class="muted">${esc(s.why)}</div></div>`).join("")}</div>`;
  if(r.improved) h+=`<div class="card"><h3>Bài mẫu band 8 (giữ ý của bạn)</h3><details><summary>Hiện bài mẫu – nên tự sửa trước rồi mới xem</summary><div class="better" style="margin-top:8px">${esc(r.improved)}</div><button class="btn sec sm" style="margin-top:8px" id="wCopyImp">📋 Sao chép</button></details></div>`;
  if(r.tips?.length) h+=`<div class="card"><h3>Việc cần làm để lên band</h3><ol>${r.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ol></div>`;
  $("wResult").innerHTML=h;

  $("wAnnot").onclick=e=>{ const m=e.target.closest("mark"); if(!m) return;
    $("wAnnot").querySelectorAll("mark.sel").forEach(x=>x.classList.remove("sel")); m.classList.add("sel");
    $("wErrBox").innerHTML=errDetail(errs[+m.dataset.e]); };
  $("wRevise").onclick=()=>{ $("wText").focus(); $("wText").scrollIntoView({behavior:"smooth",block:"center"}); toast("Sửa các chỗ gạch chân rồi bấm chấm lại để tạo bản nháp mới."); };
  $("wApplyAll").onclick=()=>{
    if(!confirm("Thay tất cả lỗi bằng bản sửa của AI trong ô soạn thảo?")) return;
    let t=$("wText").value; errs.forEach(e=>{ if(e.text && e.fix && t.includes(e.text)) t=t.replace(e.text,e.fix); });
    $("wText").value=t; updateWc(); saveDraftNow(); toast("Đã áp dụng. Đọc lại và chấm lại để xem điểm mới.");
  };
  if($("wCopyImp")) $("wCopyImp").onclick=()=>{ navigator.clipboard?.writeText(r.improved); toast("Đã sao chép bài mẫu."); };
}

TAB_HOOKS.writing=()=>{ if(!cur){ renderFilters(); pickPrompt(true); } };
})();
