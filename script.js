const KEY="file008v2",$=s=>document.querySelector(s),app=$("#app");
const D={lv:0,ph:0,hint:0,ch:[],clues:[],t:{a:0,j:0,r:0},f:{},w:0,set:{calm:0,snd:0,vol:.6},end:null};
let S;try{S=Object.assign({},D,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=JSON.parse(JSON.stringify(D))}
S.set=Object.assign({calm:0,lq:innerWidth<700?1:0,m:1,mv:.5,a:1,av:.5,mute:0},S.set);
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
window.__gameStage=S.lv;
window.__showCoopGame=()=>{S.lv=0;S.ph=0;S.hint=0;S.end=null;save();showGame();};
window.__setSharedPhase=()=>{if(window.MP&&window.MP.active){S.ph=1;save();render();}};
window.__setSharedStage=stage=>{if(!window.MP||!window.MP.active)return;S.lv=stage;S.ph=0;S.hint=0;if(stage>=ST.levels.length&&!S.end)S.end="part";save();render();};
window.__applySharedChoice=choice=>{if(!window.MP||!window.MP.active)return;window.MP.resolving=true;try{pick(choice);}finally{window.MP.resolving=false;}};

const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const el=(h)=>{app.innerHTML=h};
const ART={0:'<circle class="glow" cx="78" cy="14" r="8" fill="#f3e2b0"/><path d="M0 60V38h8v-8h10v10h8V26h12v14h10V34h14v26z" fill="#000"/>',
1:'<rect class="glow" x="30" y="12" width="40" height="26" fill="#6fd0ff" stroke="#000" stroke-width="2"/><rect x="44" y="38" width="12" height="6" fill="#000"/><rect x="20" y="44" width="60" height="4" fill="#000"/>',
2:'<path d="M20 42l30 6 30-6V18L50 24 20 18z" fill="#e8d6a8" stroke="#000"/><path d="M50 24v24" stroke="#000"/><circle class="glow" cx="82" cy="12" r="7" fill="#ffc060"/>',
3:'<rect x="14" y="10" width="34" height="42" fill="#e8e0c8" transform="rotate(-6 31 31)"/><rect x="52" y="12" width="34" height="42" fill="#d8d0b8" transform="rotate(5 69 33)"/><path d="M20 20h22M20 26h22M58 22h22M58 28h22" stroke="#000" stroke-width="1.5"/>',
4:'<circle cx="32" cy="22" r="7" fill="#000"/><rect x="22" y="30" width="20" height="26" fill="#000"/><circle cx="68" cy="22" r="7" fill="#000"/><rect x="58" y="30" width="20" height="26" fill="#000"/><circle class="glow" cx="50" cy="8" r="5" fill="#ffd080"/>',
5:'<rect x="26" y="8" width="48" height="46" fill="#e8e0c0"/><path d="M32 18h36M32 26h36M32 34h24" stroke="#000" stroke-width="1.5"/><circle class="glow" cx="64" cy="44" r="7" fill="none" stroke="#c22" stroke-width="2"/>',
6:'<rect x="20" y="20" width="60" height="34" fill="#e8d6a8"/><path d="M20 20l30 20 30-20" fill="none" stroke="#000" stroke-width="1.5"/><circle class="glow" cx="50" cy="42" r="4" fill="#a22"/>',
7:'<circle cx="34" cy="28" r="14" fill="none" stroke="#c9c9ff" stroke-width="3"/><circle cx="66" cy="28" r="14" fill="none" stroke="#c9c9ff" stroke-width="3"/><circle class="glow" cx="34" cy="28" r="3" fill="#c9c9ff"/><circle class="glow" cx="66" cy="28" r="3" fill="#c9c9ff"/><path d="M34 42h32" stroke="#c9c9ff" stroke-width="2"/>',
8:'<path d="M10 54V14h80v40M10 28h80M10 41h80" fill="none" stroke="#000" stroke-width="2"/><rect class="glow" x="44" y="16" width="12" height="10" fill="#c22"/>'};
function art(n){let a=document.getElementById("art");if(!a){a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.id="art";a.setAttribute("viewBox","0 0 100 60");a.setAttribute("preserveAspectRatio","xMidYMid slice");$("#scene").prepend(a)}a.innerHTML=ART[n]||""}
const HAND='<svg class="hand" viewBox="0 0 300 130" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1c7a0"/><stop offset=".6" stop-color="#d9a073"/><stop offset="1" stop-color="#9a6644"/></linearGradient><radialGradient id="fg" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f8d5b2"/><stop offset="1" stop-color="#c98f63"/></radialGradient></defs><path d="M55 130C55 78 95 56 150 56s95 22 95 74z" fill="url(#sk)"/><rect x="70" y="106" width="160" height="24" fill="#1a1a1f"/><g stroke="#8a5a3a" stroke-width="1.5"><ellipse cx="92" cy="52" rx="20" ry="30" fill="url(#fg)"/><ellipse cx="132" cy="40" rx="21" ry="34" fill="url(#fg)"/><ellipse cx="172" cy="40" rx="21" ry="34" fill="url(#fg)"/><ellipse cx="210" cy="52" rx="19" ry="29" fill="url(#fg)"/><ellipse cx="52" cy="78" rx="16" ry="30" fill="url(#fg)" transform="rotate(-40 52 78)"/></g><g fill="#f4dcc4" opacity=".8"><ellipse cx="92" cy="30" rx="9" ry="6"/><ellipse cx="132" cy="14" rx="9" ry="6"/><ellipse cx="172" cy="14" rx="9" ry="6"/><ellipse cx="210" cy="28" rx="8" ry="5"/></g></svg>';
const held=h=>`<div class="held"><div class="paper">${h}</div>${HAND}</div>`;
document.addEventListener("mousemove",e=>{const h=document.querySelector(".held");if(!h||S.set.calm)return;h.style.setProperty("--ry",((e.clientX/innerWidth-.5)*14).toFixed(1)+"deg");h.style.setProperty("--rx",(4-(e.clientY/innerHeight-.5)*10).toFixed(1)+"deg")});
document.addEventListener("touchmove",e=>{const h=document.querySelector(".held"),t=e.touches[0];if(!h||S.set.calm||!t)return;h.style.setProperty("--ry",((t.clientX/innerWidth-.5)*14).toFixed(1)+"deg")},{passive:true});
function home(){document.body.classList.toggle("calm",!!S.set.calm);$("#scene").className="bg0";art(0);Scene3.set(0,S.set);$("#ttl").textContent="第七分鐘的空白";$("#prog").textContent="";
 el(`<h1>第七分鐘的空白 <small>12關校園懸疑</small></h1><section class="coop-panel" id="coopPanel"><h2>雙人合作調查</h2><p>玩家 A、B 會拿到不同線索。每一關都要各自答對推理題，再討論並選出相同的故事決策。</p><div class="coop-row"><button id="createRoom">建立房間</button><input id="roomInput" inputmode="numeric" maxlength="6" placeholder="輸入六位數房間代碼"><button id="joinRoom">加入房間</button></div><p id="roomCodeDisplay" hidden></p><p id="connectMsg">建立房間後，把代碼傳給另一位玩家。</p><p><button id="configBtn" type="button">連線設定</button></p><div id="configHelp" hidden><p>雙人跨裝置連線需要 Firebase。請建立 Firebase 專案與 Web App、啟用匿名登入及 Realtime Database，將 Firebase Web App 設定貼入 multiplayer.js 的 FIREBASE_CONFIG，再設定資料庫規則。</p></div></section><p class="story">畢業典禮前三天，校園廣播突然播放一段神祕訊息：「如果你還記得第七分鐘，請到舊音樂教室。」監視器剛好缺少七分鐘，畢業典禮的節目也有一段被刪除。你必須從借閱紀錄、錄音、舊校刊與同學證詞中，找出被抹去的名字。</p>
 <p>操作：共12關：閱讀資料→完成推理任務→做出選擇。點右上「線索冊」可重讀資料。<br><small>※ 本遊戲人物、學校與事件皆為虛構。</small></p>
 <p><small>🔊 按下開始或繼續後會啟用音效與 3D 場景，可在「設定」調整或靜音；也可在關卡中按「調查場景」點擊場景物件找補充線索。</small></p><button class="opt" id="go">開始遊戲</button>${S.lv||S.end?'<button class="opt" id="cont">繼續遊戲</button>':""}`);
 $("#go").onclick=()=>{Aud.init(S.set);if(S.lv&&!confirm("將清除目前進度，確定重新開始？"))return;const c=S.set;S=JSON.parse(JSON.stringify(D));S.set=c;save();render()};
 const c=$("#cont");if(c)c.onclick=()=>{Aud.init(S.set);render()}}
function render(){if(S.end||S.lv>=ST.levels.length)return ending();const L=ST.levels[S.lv];
 document.body.classList.toggle("calm",!!S.set.calm);$("#scene").className="bg"+L.bg;art(L.bg);Scene3.set(L.bg,S.set);Aud.level(L.bg);$("#ttl").textContent=L.t;$("#prog").textContent=(S.lv+1)+"/"+ST.levels.length;
 let h=held(esc(L.txt+(L.ex?L.ex(S):"")));
 if(S.ph==0&&L.pz){h+=`<h2>推理任務</h2><p>${L.pz.q}</p><div id="pz"></div><div id="msg"></div><button id="hb">提示（${S.hint}/3）</button><div id="hh" class="hint"></div>`}
 else if(S.ph==0){S.ph=1}
 if(S.ph==1){h+=`<h2>你們的共同選擇</h2><p class="mp-wait">和另一位玩家討論後，選擇相同答案才能繼續。</p>`+L.ch.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o[0])}</button>`).join("")}
 if(S.ph==2){const o=L.ch[S.ch[S.lv].i];h+=`<div class="fb">${esc(o[1])}</div><button class="opt" id="nx">${S.lv===ST.levels.length-1?"查看結局":"前往下一關"}</button>`}
 if(window.MP&&window.MP.active){const clues=window.MP.getClue(S.lv,window.MP.role);h+=`<section class="mp-clue"><strong>你的專屬線索｜玩家 ${window.MP.role}</strong><p>${esc(clues)}</p></section>`;}
 el(h);
 const hh=$("#hh");if(hh&&L.pz)hh.innerHTML=L.pz.h.slice(0,S.hint).map((x,i)=>`${i+1}. ${x}`).join("<br>");
 const hb=$("#hb");if(hb)hb.onclick=()=>{if(S.hint<3)S.hint++;save();render()};
 const pz=$("#pz");if(pz&&L.pz){const p=L.pz;
  if(p.type=="pick")p.o.forEach((t,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=t;b.onclick=()=>chk(i==p.a);pz.appendChild(b)});
  else{pz.innerHTML=`<input type="text" id="in" aria-label="答案"> <button id="sub">送出</button>`;$("#sub").onclick=()=>chk(p.ans.includes($("#in").value.trim()))}}
 document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>pick(+b.dataset.i));
 const nx=$("#nx");if(nx)nx.onclick=()=>{Aud.sfx("trans");S.lv++;S.ph=0;S.hint=0;save();render();scrollTo(0,0)};save()}
function chk(ok){const p=ST.levels[S.lv].pz;if(ok){Aud.sfx("clue");if(window.MP&&window.MP.active){window.MP.submitPuzzle();$("#app").insertAdjacentHTML("afterbegin",`<div class="clue">✔ 答案正確！已送出，等待另一位玩家完成推理。</div>`);return;}addClue(p.clue);S.ph=1;save();render();$("#app").insertAdjacentHTML("afterbegin",`<div class="clue">✔ ${p.ok}　取得線索：${ST.clues[p.clue][0]}</div>`)}
 else{Aud.sfx("no");$("#msg").innerHTML=`<div class="fb">${p.no}</div>`}}
function addClue(c){if(c&&!S.clues.includes(c))S.clues.push(c)}
function pick(i){if(window.MP&&window.MP.active&&!window.MP.resolving){window.MP.submitChoice(i);$("#app").insertAdjacentHTML("afterbegin",`<div class="clue">已送出你的選擇，等待隊友選擇相同答案。</div>`);return;}const o=ST.levels[S.lv].ch[i],e=o[2]||{};S.ch[S.lv]={i};Object.assign(S.f,e.f||{});for(const k in e.t||{})S.t[k]=(S.t[k]||0)+e.t[k];S.w+=e.w||0;addClue(e.c);if(e.c)Aud.sfx("clue");S.ph=2;
 if(S.lv===ST.levels.length-1){const a=S.f.acc,n=S.clues.length;S.end=a==="true"&&n>=8?"true":a==="wrong"?"wrong":a==="bury"?"bury":"part"}
 save();render();if(e.c)app.insertAdjacentHTML("afterbegin",`<div class="clue">取得新線索：${ST.clues[e.c][0]}</div>`)}
function ending(){const e=ST.endings[S.end||"bury"];$("#ttl").textContent="結局";$("#prog").textContent=ST.levels.length+"/"+ST.levels.length;$("#scene").className="bg8";art(8);Scene3.set(8,S.set);Scene3.end(S.end||"bury");Aud.level({true:9,part:10,wrong:11,bury:12}[S.end||"bury"]);
 const miss=Object.keys(ST.clues).filter(c=>!S.clues.includes(c));
 el(`<h1>結局：${e[0]}</h1><div class="paper">${e[1]}</div><h2>你取得的線索（${S.clues.length}/11）</h2>${S.clues.map(c=>`<div>✔ ${ST.clues[c][0]}</div>`).join("")}<h2>遺漏的線索</h2>${miss.map(c=>`<div>？ ${ST.clues[c][0]}（${ST.clues[c][1]}）</div>`).join("")||"無，全部蒐集！"}<h2>選擇紀錄</h2>${S.ch.map((c,i)=>`<div>${ST.levels[i].t}：${ST.levels[i].ch[c.i][0]}</div>`).join("")}<h2>完整真相</h2><p>${esc(ST.truth)}</p><button class="opt" id="rs">重新開始</button>`);
 $("#rs").onclick=()=>{if(!confirm("確定重新開始？"))return;const c=S.set;S=JSON.parse(JSON.stringify(D));S.set=c;save();home()}}
function modal(h){$("#mb").innerHTML=h;$("#modal").hidden=false}
$("#mx").onclick=()=>$("#modal").hidden=true;
$("#bClue").onclick=()=>{let h="<h2>線索收藏冊</h2>";Object.keys(ST.clues).forEach(c=>h+=S.clues.includes(c)?`<div class="clue">✔ ${ST.clues[c][0]}<br><small>來源：${ST.clues[c][1]}</small></div>`:`<div>？？？（尚未取得）</div>`);
 h+="<h2>重讀已閱讀資料</h2>"+ST.levels.slice(0,Math.min(S.lv+1,ST.levels.length)).map((l,i)=>`<button class="opt" data-r="${i}">${l.t}</button>`).join("");modal(h);
 document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const l=ST.levels[+b.dataset.r];modal(`<h2>${l.t}</h2>${held(esc(l.txt))}`)})};
$("#bSet").onclick=()=>{const s=S.set,ck=v=>v?"checked":"";modal(`<h2>設定</h2><label><input type="checkbox" id="m1" ${ck(s.m)}> 背景音樂</label> <input type="range" id="mv" min="0" max="1" step=".05" value="${s.mv}"><br><label><input type="checkbox" id="a1" ${ck(s.a)}> 環境音效</label> <input type="range" id="av" min="0" max="1" step=".05" value="${s.av}"><br><label><input type="checkbox" id="mu" ${ck(s.mute)}> 全部靜音</label><br><label><input type="checkbox" id="lq" ${ck(s.lq)}> 低畫質模式（舊裝置建議勾選）</label><br><label><input type="checkbox" id="cm" ${ck(s.calm)}> 減少動畫</label><br><br><button id="hm">回首頁</button>`);
 const up=()=>{s.m=+$("#m1").checked;s.mv=+$("#mv").value;s.a=+$("#a1").checked;s.av=+$("#av").value;s.mute=+$("#mu").checked;s.lq=+$("#lq").checked;s.calm=+$("#cm").checked;document.body.classList.toggle("calm",!!s.calm);Aud.apply();save()};
 ["m1","mv","a1","av","mu","cm"].forEach(i=>{$("#"+i).oninput=$("#"+i).onchange=up});$("#lq").onchange=()=>{up();Scene3.refresh()};$("#hm").onclick=()=>{$("#modal").hidden=true;home()}};
$("#bInv").onclick=()=>{if(!Scene3.ok()){modal("<p>3D 場景尚未載入（或已改用平面場景）。</p>");return}const b=document.body.classList.toggle("inv");Scene3.inv(b);$("#bInv").textContent=b?"返回閱讀":"調查場景"};
Scene3.hit=t=>{Aud.sfx("page");modal(`<h2>場景線索</h2><div class="paper" style="padding-bottom:20px;margin:0">${esc(t)}</div>`)};
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("button"))Aud.sfx("click")});
Scene3.load(S.set);
home();
