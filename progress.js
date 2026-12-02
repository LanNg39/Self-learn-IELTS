/* ===== progress.js – tiến độ & sổ lỗi ===== */
(function(){
let pcharts=[], errFilter={type:"",skill:"",show:"open"}, quiz=null;
const avg=a=>{ a=a.filter(x=>x!=null&&!isNaN(x)); return a.length? (a.reduce((s,x)=>s+x,0)/a.length) : null; };
const f1=v=>v==null?"–":v.toFixed(1);

function render(){
  pcharts.forEach(c=>c.destroy()); pcharts=[];
  const H=STORE.history, sp=H.filter(h=>h.skill==="speaking"), wr=H.filter(h=>h.skill==="writing");
  const last=(arr,n)=>avg(arr.slice(0,n).map(h=>h.scores?.overall));
  const target=STORE.settings.target;
  const E=STORE.errors, open=E.filter(e=>!e.known);
  const byType={}; open.forEach(e=>byType[e.type]=(byType[e.type]||0)+(e.count||1));
  const topTypes=Object.entries(byType).sort((a,b)=>b[1]-a[1]);
  let h=`<div class="card"><h3>Tổng quan <span class="muted">· mục tiêu band ${target}</span></h3>
    <div class="bands" style="grid-template-columns:repeat(4,1fr)">
      <div class="band"><b>${sp.length}</b><span>Bài Speaking đã chấm</span></div>
      <div class="band overall"><b>${f1(last(sp,5))}</b><span>Speaking – TB 5 bài gần nhất</span></div>
      <div class="band"><b>${wr.length}</b><span>Bài Writing đã chấm</span></div>
      <div class="band overall"><b>${f1(last(wr,5))}</b><span>Writing – TB 5 bài gần nhất</span></div></div>
    ${H.length>=2?`<div class="chartbox" style="height:260px"><canvas id="prChart"></canvas></div>`:`<p class="muted">Chấm ít nhất 2 bài để xem biểu đồ tiến bộ.</p>`}</div>`;

  const crit=(arr,keys,names)=>`<table><tr>${keys.map((k,i)=>`<th>${names[i]}</th>`).join("")}</tr><tr>${keys.map(k=>{ const v=avg(arr.map(h=>h.scores?.[k])); return `<td style="font-size:18px;font-weight:700;color:${v!=null&&v<target-0.5?"var(--bad)":"inherit"}">${f1(v)}</td>`; }).join("")}</tr></table>`;
  h+=`<div class="grid2" style="grid-template-columns:1fr 1fr"><div class="card"><h3>Speaking – điểm TB từng tiêu chí</h3>${crit(sp,["FC","LR","GRA","P"],["Fluency","Lexical","Grammar","Pron.*"])}</div>
     <div class="card"><h3>Writing – điểm TB từng tiêu chí</h3>${crit(wr,["TR","CC","LR","GRA"],["Task","Coherence","Lexical","Grammar"])}</div></div>
     <p class="muted" style="margin-top:-6px">Ô màu đỏ = thấp hơn mục tiêu quá 0.5 band → ưu tiên luyện tiêu chí đó.</p>`;

  h+=`<div class="card"><div class="row"><h3 style="margin:0">📕 Sổ lỗi của bạn</h3><span class="muted">${open.length} lỗi chưa nắm · ${E.length-open.length} đã nắm</span>
      <span style="margin-left:auto" class="row"><button class="btn sm" id="eQuiz" ${open.length?"":"disabled"}>🧠 Ôn lỗi (flashcard)</button></span></div>
    ${topTypes.length?`<div class="legend" style="margin-top:10px">${topTypes.map(([t,n])=>`<span><span class="dot" style="background:${ERR_COLORS[t]}"></span>${ERR_TYPES[t]}: <b>${n}</b></span>`).join("")}</div>
      <p class="muted">Loại lỗi nhiều nhất: <b>${ERR_TYPES[topTypes[0][0]]}</b>. Đọc kỹ các lỗi loại này trước khi viết bài tiếp theo.</p>`:""}
    <div id="eQuizBox"></div>
    <div class="row" style="margin:10px 0">
      <select id="eType"><option value="">Mọi loại lỗi</option>${Object.entries(ERR_TYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>
      <select id="eSkill"><option value="">Speaking + Writing</option><option value="speaking">Speaking</option><option value="writing">Writing</option></select>
      <select id="eShow"><option value="open">Chưa nắm</option><option value="known">Đã nắm</option><option value="all">Tất cả</option></select>
    </div><div id="eList"></div></div>`;

  h+=`<div class="card"><div class="row"><h3 style="margin:0">Lịch sử chấm điểm</h3><button class="btn sec sm" id="hClear" style="margin-left:auto">Xoá lịch sử</button></div>
    ${H.length?`<table style="margin-top:8px"><tr><th>Ngày</th><th>Bài</th><th>Overall</th><th>Tiêu chí</th></tr>${H.slice(0,100).map(x=>`<tr><td style="white-space:nowrap">${new Date(x.d).toLocaleDateString("vi-VN")}</td>
      <td><span class="tag ${x.skill==="writing"?"blue":""}">${x.skill==="writing"?"✍️":"🎙️"} ${esc(x.task||"")}</span>${x.cefr?`<span class="tag">${esc(x.cefr)}</span>`:""}${esc((x.q||"").slice(0,110))}
      <details><summary class="muted">Xem bài & nhận xét</summary><p style="white-space:pre-wrap">${esc(x.a)}</p><p class="muted">${esc(x.summary)}</p></details></td>
      <td><b>${x.scores?.overall??"–"}</b></td><td class="muted">${Object.entries(x.scores||{}).filter(([k])=>k!=="overall").map(([k,v])=>`${k} ${v??"–"}`).join(" · ")}</td></tr>`).join("")}</table>`:`<p class="muted">Chưa có bài nào.</p>`}</div>`;

  $("prBody").innerHTML=h;
  ["eType","eSkill","eShow"].forEach(id=>$(id).onchange=()=>{ errFilter={type:$("eType").value,skill:$("eSkill").value,show:$("eShow").value}; renderErrors(); });
  $("eType").value=errFilter.type; $("eSkill").value=errFilter.skill; $("eShow").value=errFilter.show;
  $("hClear").onclick=()=>{ if(confirm("Xoá toàn bộ lịch sử chấm điểm?")){ STORE.history=[]; STORE.save("history"); render(); } };
  $("eQuiz").onclick=startQuiz;
  renderErrors();

  if(H.length>=2 && window.Chart){
    const series=(arr)=>arr.slice().reverse().map(x=>({x:x.d,y:x.scores?.overall})).filter(p=>p.y!=null);
    const sps=series(sp), wrs=series(wr), all=[...sps,...wrs].sort((a,b)=>a.x-b.x);
    const labels=all.map(p=>new Date(p.x).toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit"}));
    const align=s=>all.map(p=>s.includes(p)?p.y:null);
    pcharts.push(new Chart($("prChart"),{type:"line",data:{labels,datasets:[
      {label:"Speaking",data:align(sps),borderColor:"#e8743b",backgroundColor:"#e8743b",spanGaps:true,tension:.2},
      {label:"Writing",data:align(wrs),borderColor:"#2f5bea",backgroundColor:"#2f5bea",spanGaps:true,tension:.2},
      {label:"Mục tiêu",data:all.map(()=>target),borderColor:"#19a979",borderDash:[6,4],pointRadius:0}]},
      options:{responsive:true,maintainAspectRatio:false,scales:{y:{min:3,max:9,ticks:{stepSize:0.5}}},plugins:{legend:{position:"bottom"}}}}));
  }
}
function filteredErrors(){
  return STORE.errors.filter(e=>(!errFilter.type||e.type===errFilter.type)&&(!errFilter.skill||e.skill===errFilter.skill)&&(errFilter.show==="all"||(errFilter.show==="known"?e.known:!e.known)));
}
function renderErrors(){
  const L=filteredErrors();
  $("eList").innerHTML = L.length ? L.slice(0,200).map(e=>{ const i=STORE.errors.indexOf(e); return `<div class="fix" style="border-color:${ERR_COLORS[e.type]}">
    <div class="row"><span class="tag" style="background:${ERR_COLORS[e.type]}1a;color:${ERR_COLORS[e.type]}">${ERR_TYPES[e.type]}</span>${(e.count||1)>1?`<span class="tag" style="background:#fde8e8;color:var(--bad)">lặp lại ×${e.count}</span>`:""}<span class="muted">${e.skill==="writing"?"✍️":"🎙️"} ${new Date(e.d).toLocaleDateString("vi-VN")}</span>
    <button class="btn ghost sm" style="margin-left:auto" data-known="${i}">${e.known?"↩ Chưa nắm":"✓ Đã nắm"}</button><button class="btn ghost sm" data-del="${i}">✕</button></div>
    <del>${esc(e.wrong)}</del> → <ins>${esc(e.right)}</ins><div class="muted">${esc(e.why)}</div></div>`; }).join("")
    : `<p class="muted">Không có lỗi nào ở đây. Lỗi từ các bài chấm sẽ tự động được thêm vào.</p>`;
  $("eList").querySelectorAll("[data-known]").forEach(b=>b.onclick=()=>{ const e=STORE.errors[+b.dataset.known]; e.known=!e.known; STORE.save("errors"); render(); });
  $("eList").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{ STORE.errors.splice(+b.dataset.del,1); STORE.save("errors"); render(); });
}
function startQuiz(){
  const pool=shuffle(STORE.errors.filter(e=>!e.known)).slice(0,10);
  quiz={pool,i:0,ok:0}; showCard();
}
function showCard(){
  const B=$("eQuizBox");
  if(quiz.i>=quiz.pool.length){ B.innerHTML=`<div class="okbox" style="margin:10px 0">Xong! Bạn tự sửa đúng ${quiz.ok}/${quiz.pool.length} lỗi. <button class="btn ghost sm" id="qAgain">Ôn tiếp</button></div>`; $("qAgain").onclick=startQuiz; return; }
  const e=quiz.pool[quiz.i];
  B.innerHTML=`<div class="card" style="background:#fbfcfe;margin:10px 0"><div class="muted">Thẻ ${quiz.i+1}/${quiz.pool.length} · ${ERR_TYPES[e.type]} – câu này sai, sửa thế nào?</div>
    <div class="q" style="color:var(--bad)">${esc(e.wrong)}</div>
    <input id="qAns" style="width:100%" placeholder="Gõ bản sửa của bạn (hoặc nghĩ trong đầu) rồi bấm Xem đáp án">
    <div class="row" style="margin-top:8px"><button class="btn sm" id="qShow">Xem đáp án</button></div><div id="qRes"></div></div>`;
  $("qShow").onclick=()=>{
    const ans=$("qAns").value.trim().toLowerCase().replace(/[.,!?]/g,""), right=e.right.toLowerCase().replace(/[.,!?]/g,"");
    const match=ans && ans===right;
    $("qRes").innerHTML=`<p style="margin:8px 0"><ins style="color:var(--ok);font-weight:600;text-decoration:none">${esc(e.right)}</ins> ${match?"✅ Chính xác!":""}</p><div class="muted">${esc(e.why)}</div>
      <div class="row" style="margin-top:8px"><button class="btn sm" id="qGot">Mình đã nắm ✓</button><button class="btn sec sm" id="qMiss">Chưa, ôn lại sau</button></div>`;
    $("qGot").onclick=()=>{ e.known=true; STORE.save("errors"); quiz.ok++; quiz.i++; showCard(); };
    $("qMiss").onclick=()=>{ quiz.i++; showCard(); };
  };
}
TAB_HOOKS.progress=render;
})();
