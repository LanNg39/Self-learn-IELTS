/* ===== learn.js – tài liệu học (từ sổ ôn 30 ngày) ===== */
(function(){
const W=window.WRITING, S=window.SPEAKING_TIPS;
const SECTIONS=[["types","Dạng đề Task 2"],["methods","10 phương pháp ý"],["t1","Task 1: quy trình & 7 dạng"],["vocab","Từ vựng 13 chủ đề"],["para","Paraphrase"],["errors","Lỗi hay gặp"],["speaking","Speaking: cách trả lời"]];
let sec="types";
$("lnNav").innerHTML=SECTIONS.map(([k,n])=>`<button data-ln="${k}" class="${k===sec?"on":""}">${n}</button>`).join("");
subnav("lnNav", k=>{ sec=k; render(); });

function render(){
  const B=$("lnBody"); let h="";
  if(sec==="types"){
    h+=`<div class="card"><h3>6 họ dạng đề Task 2</h3><p class="muted">Không học theo từng đề: đề giống nhau dùng chung một khung. Opinion, Discussion và họ Vấn đề mỗi họ chiếm khoảng 1/3 số đề.</p>
      <table><tr><th>Họ</th><th>Cách nhận diện</th><th>Khung dùng chung</th><th>Lưu ý</th></tr>${W.families.map(f=>`<tr><td><b>${esc(f.name)}</b><div class="muted">${esc(f.labels)}</div></td><td>${esc(f.detect)}</td><td>${esc(f.frame)}</td><td>${esc(f.diff)}</td></tr>`).join("")}</table></div>`;
    h+=`<div class="card"><h3>Khung chi tiết 9 dạng</h3>${Object.entries(W.frames).map(([k,f])=>`<details><summary><b>${esc(f.name)}</b> <span class="muted">– ${esc(f.detect)}</span> · <span class="muted">${W.t2.filter(x=>x.type===k).length} đề luyện</span></summary>
      <div class="kv" style="margin:8px 0 12px"><b>Thân bài 1</b><span>${esc(f.body1)}</span><b>Thân bài 2</b><span>${esc(f.body2)}</span><b>Thesis</b><span><i>${esc(f.thesis)}</i></span><b>Kết bài</b><span><i>${esc(f.conclusion)}</i></span><b>✅ Bắt buộc</b><span>${esc(f.must)}</span><b>⛔ Không viết</b><span>${esc(f.mustnot)}</span><b>Phương pháp</b><span>${esc(f.m1)} · ${esc(f.m2)}</span></div>
      <button class="btn sec sm" data-go="${k}">Luyện viết dạng này ➜</button></details>`).join("")}</div>`;
  }
  if(sec==="methods") h=`<div class="card"><h3>10 phương pháp triển khai ý</h3><p class="muted">Bí ý thì tự hỏi câu ở cột cuối.</p>${W.methods.map(m=>`<details><summary><b>${esc(m.code)}</b> – ${esc(m.name)}</summary><div class="kv" style="margin:8px 0 12px"><b>Giải thích</b><span>${esc(m.explain)}</span><b>Khung câu</b><span><i>${esc(m.frame)}</i></span><b>Ví dụ</b><span>${esc(m.example)}</span><b>Hợp với dạng</b><span>${esc(m.fits)}</span><b>Tự hỏi khi bí ý</b><span>${esc(m.ask)}</span></div></details>`).join("")}</div>`;
  if(sec==="t1"){
    h=`<div class="card"><h3>5 bước làm Task 1 (20 phút)</h3><table>${W.t1steps.map(([a,b])=>`<tr><th style="width:190px">${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table>
      <h4>Quy tắc</h4><table>${W.t1rules.map(([a,b])=>`<tr><th style="width:190px">${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table></div>
      <div class="card"><h3>7 dạng biểu đồ</h3>${Object.values(W.t1types).map(t=>`<details><summary><b>${esc(t.name)}</b> <span class="muted">– ${esc(t.detect)}</span></summary><div class="kv" style="margin:8px 0 12px"><b>Intro</b><span><i>${esc(t.intro)}</i></span><b>Overview</b><span><i>${esc(t.overview)}</i></span><b>Body 1</b><span>${esc(t.body1)}</span><b>Body 2</b><span>${esc(t.body2)}</span><b>Cụm từ</b><span>${esc(t.phrases)}</span><b>⚠️ Lỗi hay gặp</b><span>${esc(t.mistakes)}</span></div></details>`).join("")}</div>
      <div class="card"><h3>Ngân hàng cụm từ</h3><table>${W.t1phr.map(([a,b,c])=>`<tr><th style="width:120px">${esc(a)}</th><td>${esc(b)}<div class="muted">${esc(c)}</div></td></tr>`).join("")}</table></div>`;
  }
  if(sec==="vocab"){
    const total=W.topics.reduce((s,t)=>s+t.vocab.length,0), known=Object.keys(STORE.known).length;
    h=`<div class="card"><h3>Từ vựng 13 chủ đề <span class="muted">· đã thuộc ${known}/${total}</span></h3><p class="muted">Bấm vào thẻ để đánh dấu đã thuộc. Bấm 🔊 để nghe.</p>
      <select id="vTopic">${W.topics.map((t,i)=>`<option value="${i}">${esc(t.name)} (${t.vocab.length})</option>`).join("")}</select></div><div id="vBody"></div>`;
  }
  if(sec==="para") h=`<div class="card"><h3>Paraphrase Task 2</h3><table>${W.para_t2.map(([a,b])=>`<tr><td style="width:40%">${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</table></div>
    <div class="card"><h3>Paraphrase Task 1</h3><table>${W.para_t1.map(([a,b])=>`<tr><td style="width:40%">${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</table>
    <p class="muted">Không đổi thuật ngữ chuyên ngành (tuition fees, climate change). Đổi cấu trúc câu, không chỉ đổi từ.</p></div>`;
  if(sec==="errors") h=`<div class="card"><h3>Lỗi hay gặp (từ sổ ôn)</h3><table><tr><th>Sai</th><th>Đúng</th><th>Loại</th><th>Quy tắc</th></tr>${W.commonErrors.map(e=>`<tr><td><del style="color:var(--bad)">${esc(e.wrong)}</del></td><td><b style="color:var(--ok)">${esc(e.right)}</b></td><td><span class="tag">${esc(e.type)}</span></td><td>${esc(e.rule)}</td></tr>`).join("")}</table></div>`;
  if(sec==="speaking") h=[1,2,3].map(p=>`<div class="card"><h3>${esc(S[p].title)}</h3><ol>${S[p].steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><div class="pill-list">${S[p].phrases.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></div>`).join("")
    + `<div class="card"><h3>Các dạng câu Part 3</h3><table>${window.P3_TYPES.map(t=>`<tr><th style="width:190px">${esc(t.k)}</th><td>${esc(t.tip)}</td></tr>`).join("")}</table></div>`;
  B.innerHTML=h;
  B.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{ showTab("writing"); document.querySelector('#wrNav [data-mode="t2"]').click(); $("fType").value=b.dataset.go; $("fType").onchange(); });
  if(sec==="vocab"){ $("vTopic").onchange=renderVocab; renderVocab(); }
}
function renderVocab(){
  const t=W.topics[+$("vTopic").value];
  $("vBody").innerHTML=`<div class="card"><div class="kv"><b>3 góc nhìn</b><span>${esc(t.angles)}</span><b>Ý ủng hộ</b><span>${esc(t.pro)}</span><b>Ý phản đối</b><span>${esc(t.con)}</span></div></div>
   <div class="vocab-grid">${t.vocab.map(v=>{ const k=v.w.toLowerCase(); return `<div class="vcard ${STORE.known[k]?"known":""}" data-k="${esc(k)}"><b>${esc(v.w)}</b> <button class="btn ghost sm" data-say="${esc(v.col)}">🔊</button><div>${esc(v.vi)}</div><div class="col">${esc(v.col)}</div>${STORE.known[k]?'<div class="muted">✓ đã thuộc</div>':""}</div>`; }).join("")}</div>
   <div class="card" style="margin-top:14px"><h3>Paraphrase từ khoá</h3>${t.para.map(p=>`<div>${esc(p)}</div>`).join("")}</div>`;
  $("vBody").querySelectorAll(".vcard").forEach(c=>c.onclick=e=>{ if(e.target.closest("[data-say]")) return; const k=c.dataset.k; if(STORE.known[k]) delete STORE.known[k]; else STORE.known[k]=Date.now(); STORE.save("known"); renderVocab(); });
}
TAB_HOOKS.learn=render;
})();
