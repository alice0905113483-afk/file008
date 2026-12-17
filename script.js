const KEY="file008v1",$=s=>document.querySelector(s),app=$("#app");
const D={lv:0,ph:0,hint:0,ch:[],clues:[],t:{a:0,j:0,r:0},f:{},w:0,set:{calm:0,snd:0,vol:.3},end:null};
let S;try{S=Object.assign({},D,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=JSON.parse(JSON.stringify(D))}
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const el=(h)=>{app.innerHTML=h};
function home(){document.body.className=S.set.calm?"calm":"";$("#scene").className="bg0";$("#ttl").textContent="第八份檔案";$("#prog").textContent="";
 el(`<h1>第八份檔案：被抹去的真相</h1><p class="story">深夜，一封沒有寄件人的郵件：「歷史並沒有消失，只是有人不希望你看見它。」附件是編號008的機密檔案。你必須閱讀八份檔案，找出被抹去的真相。你的每個選擇都會影響後續劇情與結局。</p>
 <p>操作：閱讀文本→完成推理任務（可用分階段提示）→做出選擇。點右上「線索冊」可重讀資料。<br><small>※ 本遊戲人物、事件、文件皆為虛構（青嶼港為虛構地點）。</small></p>
 <button class="opt" id="go">開始遊戲</button>${S.lv||S.end?'<button class="opt" id="cont">繼續遊戲</button>':""}`);
 $("#go").onclick=()=>{if(S.lv&&!confirm("將清除舊進度，確定重新開始？"))return;const c=S.set;S=JSON.parse(JSON.stringify(D));S.set=c;save();render()};
 const c=$("#cont");if(c)c.onclick=render}
function render(){if(S.end||S.lv>=8)return ending();const L=ST.levels[S.lv];
 document.body.className=S.set.calm?"calm":"";$("#scene").className="bg"+L.bg;$("#ttl").textContent=L.t;$("#prog").textContent=(S.lv+1)+"/8";
 let h=`<div class="paper">${esc(L.txt+(L.ex?L.ex(S):""))}</div>`;
 if(S.ph==0&&L.pz){h+=`<h2>推理任務</h2><p>${L.pz.q}</p><div id="pz"></div><div id="msg"></div><button id="hb">提示（${S.hint}/3）</button><div id="hh" class="hint"></div>`}
 else if(S.ph==0){S.ph=1}
 if(S.ph==1){h+=`<h2>你的選擇</h2>`+L.ch.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o[0])}</button>`).join("")}
 if(S.ph==2){const o=L.ch[S.ch[S.lv].i];h+=`<div class="fb">${esc(o[1])}</div><button class="opt" id="nx">${S.lv==7?"查看結局":"前往下一關"}</button>`}
 el(h);
 const hh=$("#hh");if(hh&&L.pz)hh.innerHTML=L.pz.h.slice(0,S.hint).map((x,i)=>`${i+1}. ${x}`).join("<br>");
 const hb=$("#hb");if(hb)hb.onclick=()=>{if(S.hint<3)S.hint++;save();render()};
 const pz=$("#pz");if(pz&&L.pz){const p=L.pz;
  if(p.type=="pick")p.o.forEach((t,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=t;b.onclick=()=>chk(i==p.a);pz.appendChild(b)});
  else{pz.innerHTML=`<input type="text" id="in" aria-label="答案"> <button id="sub">送出</button>`;$("#sub").onclick=()=>chk(p.ans.includes($("#in").value.trim()))}}
 document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>pick(+b.dataset.i));
 const nx=$("#nx");if(nx)nx.onclick=()=>{S.lv++;S.ph=0;S.hint=0;save();render();scrollTo(0,0)};save()}
function chk(ok){const p=ST.levels[S.lv].pz;if(ok){addClue(p.clue);S.ph=1;save();render();$("#app").insertAdjacentHTML("afterbegin",`<div class="clue">✔ ${p.ok}　取得線索：${ST.clues[p.clue][0]}</div>`)}
 else{$("#msg").innerHTML=`<div class="fb">${p.no}</div>`}}
function addClue(c){if(c&&!S.clues.includes(c))S.clues.push(c)}
function pick(i){const o=ST.levels[S.lv].ch[i],e=o[2]||{};S.ch[S.lv]={i};Object.assign(S.f,e.f||{});for(const k in e.t||{})S.t[k]=(S.t[k]||0)+e.t[k];S.w+=e.w||0;addClue(e.c);S.ph=2;
 if(S.lv==7){const a=S.f.acc,n=S.clues.length;S.end=a=="s"||n<3?"bury":a=="l"?"wrong":(n>=10?"true":"part")}
 save();render();if(e.c)app.insertAdjacentHTML("afterbegin",`<div class="clue">取得新線索：${ST.clues[e.c][0]}</div>`)}
function ending(){const e=ST.endings[S.end||"bury"];$("#ttl").textContent="結局";$("#prog").textContent="8/8";$("#scene").className="bg8";
 const miss=Object.keys(ST.clues).filter(c=>!S.clues.includes(c));
 el(`<h1>結局：${e[0]}</h1><div class="paper">${e[1]}</div><h2>你取得的線索（${S.clues.length}/11）</h2>${S.clues.map(c=>`<div>✔ ${ST.clues[c][0]}</div>`).join("")}<h2>遺漏的線索</h2>${miss.map(c=>`<div>？ ${ST.clues[c][0]}（${ST.clues[c][1]}）</div>`).join("")||"無，全部蒐集！"}<h2>選擇紀錄</h2>${S.ch.map((c,i)=>`<div>${ST.levels[i].t}：${ST.levels[i].ch[c.i][0]}</div>`).join("")}<h2>完整真相</h2><p>1962年青嶼港倉庫起火。經理周明德為省租金違規存放化學原料，消防設備又長期故障；火災後港務局要求以『守衛疏失』結案並封存資料，記者原稿被撤下。守衛林阿財其實曾示警。</p><button class="opt" id="rs">重新開始</button>`);
 $("#rs").onclick=()=>{if(!confirm("確定重新開始？"))return;const c=S.set;S=JSON.parse(JSON.stringify(D));S.set=c;save();home()}}
function modal(h){$("#mb").innerHTML=h;$("#modal").hidden=false}
$("#mx").onclick=()=>$("#modal").hidden=true;
$("#bClue").onclick=()=>{let h="<h2>線索收藏冊</h2>";Object.keys(ST.clues).forEach(c=>h+=S.clues.includes(c)?`<div class="clue">✔ ${ST.clues[c][0]}<br><small>來源：${ST.clues[c][1]}</small></div>`:`<div>？？？（尚未取得）</div>`);
 h+="<h2>重讀已閱讀資料</h2>"+ST.levels.slice(0,Math.min(S.lv+1,8)).map((l,i)=>`<button class="opt" data-r="${i}">${l.t}</button>`).join("");modal(h);
 document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const l=ST.levels[+b.dataset.r];modal(`<h2>${l.t}</h2><div class="paper">${esc(l.txt)}</div>`)})};
$("#bSet").onclick=()=>{modal(`<h2>設定</h2><label><input type="checkbox" id="sn" ${S.set.snd?"checked":""}> 背景音效</label><br><label>音量 <input type="range" id="vl" min="0" max="1" step=".05" value="${S.set.vol}"></label><br><label><input type="checkbox" id="cm" ${S.set.calm?"checked":""}> 減少動畫</label><br><br><button id="hm">回首頁</button>`);
 $("#sn").onchange=e=>{S.set.snd=+e.target.checked;snd();save()};$("#vl").oninput=e=>{S.set.vol=+e.target.value;snd();save()};
 $("#cm").onchange=e=>{S.set.calm=+e.target.checked;document.body.className=S.set.calm?"calm":"";save()};$("#hm").onclick=()=>{$("#modal").hidden=true;home()}};
let ac,osc,g;function snd(){if(!S.set.snd){if(g)g.gain.value=0;return}
 if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();osc=ac.createOscillator();g=ac.createGain();osc.type="sine";osc.frequency.value=55;osc.connect(g);g.connect(ac.destination);osc.start()}
 ac.resume();g.gain.value=S.set.vol*.3}
home();
