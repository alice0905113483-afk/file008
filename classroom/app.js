(()=>{
const $=s=>document.querySelector(s),root=$("#app"),KEY="file008_classroom_v1";
const fresh=()=>({lv:0,phase:0,hint:0,choices:[],clues:[],flags:{},end:null,settings:{calm:0,lq:innerWidth<700?1:0,m:1,mv:.45,a:1,av:.4,mute:0}});
let state;try{state=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||"{}"));state.settings=Object.assign(fresh().settings,state.settings||{})}catch(e){state=fresh()}
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const card=t=>'<article class="paper">'+esc(t)+'</article>';
const modal=html=>{$("#modal-content").innerHTML=html;$("#modal").hidden=false};
const close=()=>$("#modal").hidden=true;
$("#close-modal").onclick=close;
function applyScene(n){document.body.classList.toggle("calm",!!state.settings.calm);$("#scene").className="bg"+n;Scene3.set(n,state.settings);$("#progress").textContent=state.lv<8?"FILE "+String(state.lv+1).padStart(2,"0")+" / 08":"CASE CLOSED"}
function home(){applyScene(0);root.innerHTML='<p class="kicker">THE QINGYU PORT ARCHIVE · 1962</p><h1>第八份檔案：<br>被抹去的真相</h1><div class="intro"><p class="intro-lead">「歷史並沒有消失，只是有人不希望你看見它。」</p><p>深夜，一封沒有寄件人的郵件送進檔案館。附件裡有七份彼此矛盾的紀錄，而第八份檔案仍是一片空白。</p><p>你將閱讀日記、新聞、證詞、機密公文與錄音，從不同立場的文字中找出被隱藏的真相。你的判斷，將決定這份檔案最後寫下什麼。</p><p class="meta">8 份檔案　／　閱讀推理　／　多重結局</p><p class="story-note">本遊戲人物、地點與事件皆為虛構，並非真實歷史史料。</p></div><button class="primary" id="start">開始調查</button>'+(state.lv||state.end?'<button id="resume" style="margin-left:10px">繼續上次進度</button>':'');
$("#start").onclick=()=>{if((state.lv||state.end)&&!confirm("重新開始會清除這次遊戲進度，確定嗎？"))return;const settings=state.settings;state=fresh();state.settings=settings;save();Aud.init(state.settings);showLevel()};
const r=$("#resume");if(r)r.onclick=()=>{Aud.init(state.settings);state.end?ending():showLevel()};
}
function showLevel(){if(state.end||state.lv>=8)return ending();const L=ST.levels[state.lv];applyScene(L.bg);Aud.level(L.bg);
let h='<p class="kicker">ARCHIVE RECORD　／　'+String(state.lv+1).padStart(2,"0")+' — 08</p><h1>'+esc(L.t)+'</h1>'+card(L.txt+(L.ex?L.ex(state):""));
if(state.phase===0&&!L.pz)state.phase=1;
if(state.phase===0&&L.pz){h+='<section class="task"><h2>檔案判讀任務</h2><p>'+esc(L.pz.q)+'</p><div id="question"></div><div id="wrong"></div><button id="hint">查看提示（'+state.hint+'/3）</button><div id="hints"></div></section>'}
if(state.phase===1){h+='<h2>你打算怎麼做？</h2>'+L.ch.map((o,i)=>'<button class="choice" data-choice="'+i+'"><span class="num">0'+(i+1)+'</span><span class="choice-text">'+esc(o[0])+'</span></button>').join("")}
if(state.phase===2){const o=L.ch[state.choices[state.lv].i];h+='<div class="feedback">'+esc(o[1])+'</div><button class="primary" id="next">'+(state.lv===7?"整理最終檔案":"閱讀下一份檔案")+'</button>'}
root.innerHTML=h;
const q=$("#question");if(q&&L.pz){const p=L.pz;if(p.type==="pick"){p.o.forEach((t,i)=>{const b=document.createElement("button");b.className="choice";b.textContent=t;b.onclick=()=>check(i===p.a);q.appendChild(b)})}else{q.innerHTML='<input class="answer-input" id="answer" type="text" placeholder="輸入你的答案"><button id="submit-answer">確認</button>';$("#submit-answer").onclick=()=>check(p.ans.some(x=>x.toLowerCase()===$("#answer").value.trim().toLowerCase()))}}
const hint=$("#hint");if(hint)hint.onclick=()=>{if(state.hint<3)state.hint++;save();const el=$("#hints");el.innerHTML=L.pz.h.slice(0,state.hint).map((x,i)=>(i+1)+". "+esc(x)).join("<br>");hint.textContent="查看提示（"+state.hint+"/3）"};
root.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>choose(+b.dataset.choice));
const next=$("#next");if(next)next.onclick=()=>{state.lv++;state.phase=0;state.hint=0;save();showLevel();scrollTo(0,0)};save();
}
function check(ok){const p=ST.levels[state.lv].pz;if(ok){Aud.sfx("clue");if(p.clue&&!state.clues.includes(p.clue))state.clues.push(p.clue);state.phase=1;save();showLevel();root.insertAdjacentHTML("afterbegin",'<div class="clue">✓ 推理正確　取得線索：'+esc(ST.clues[p.clue][0])+'</div>')}else{Aud.sfx("no");$("#wrong").innerHTML='<p class="feedback">'+esc(p.no)+'</p>'}}
function choose(i){const o=ST.levels[state.lv].ch[i],e=o[2]||{};state.choices[state.lv]={i};Object.assign(state.flags,e.f||{});if(e.c&&!state.clues.includes(e.c))state.clues.push(e.c);state.phase=2;if(state.lv===7){const acc=state.flags.acc,n=state.clues.length;state.end=acc==="s"||n<3?"bury":acc==="l"?"wrong":n>=10?"true":"part"}save();showLevel();if(e.c)root.insertAdjacentHTML("afterbegin",'<div class="clue">新線索已收錄：'+esc(ST.clues[e.c][0])+'</div>')}
function ending(){const e=ST.endings[state.end||"bury"],missing=Object.keys(ST.clues).filter(k=>!state.clues.includes(k));applyScene(8);Scene3.end(state.end||"bury");Aud.level(({true:9,part:10,wrong:11,bury:12})[state.end||"bury"]);$("#progress").textContent="CASE CLOSED";
root.innerHTML='<span class="ending-mark">FINAL REPORT · 1962</span><h1>結局：'+esc(e[0])+'</h1>'+card(e[1])+'<h2>你找到的線索（'+state.clues.length+'/11）</h2>'+state.clues.map(k=>'<div class="clue">✓ '+esc(ST.clues[k][0])+' <small>／ '+esc(ST.clues[k][1])+'</small></div>').join("")+'<h2>尚未取得的線索</h2>'+missing.map(k=>'<p class="story-note">？ '+esc(ST.clues[k][0])+'（'+esc(ST.clues[k][1])+'）</p>').join("")+'<h2>調查選擇紀錄</h2>'+state.choices.map((c,i)=>'<p class="story-note">'+esc(ST.levels[i].t)+'：'+esc(ST.levels[i].ch[c.i][0])+'</p>').join("")+'<h2>事件完整脈絡</h2><p>1962年青嶼港倉庫起火。經理周明德為節省租金違規存放化學原料，消防設備又長期故障；火災後港務局要求以「守衛疏失」結案並封存資料，記者原稿遭撤下。守衛林阿財其實曾經示警。</p><button class="primary" id="restart">重新開始調查</button>';
$("#restart").onclick=()=>{if(!confirm("確定清除進度並重新開始？"))return;const s=state.settings;state=fresh();state.settings=s;save();home()}}
function cluebook(){let h='<p class="kicker">EVIDENCE INDEX</p><h1 id="modal-title">線索收藏冊</h1>';Object.keys(ST.clues).forEach(k=>h+=state.clues.includes(k)?'<div class="clue">✓ '+esc(ST.clues[k][0])+'<br><small>來源：'+esc(ST.clues[k][1])+'</small></div>':'<div class="clue" style="opacity:.45">？？？　尚未取得</div>');h+='<h2>重讀已開啟的檔案</h2>'+ST.levels.slice(0,Math.min(state.lv+1,8)).map((l,i)=>'<button class="choice" data-read="'+i+'">'+esc(l.t)+'</button>').join("");modal(h);$("#modal-content").querySelectorAll("[data-read]").forEach(b=>b.onclick=()=>{const l=ST.levels[+b.dataset.read];modal('<p class="kicker">ARCHIVE READER</p><h1 id="modal-title">'+esc(l.t)+'</h1>'+card(l.txt))})}
function settings(){const s=state.settings;modal('<p class="kicker">PREFERENCES</p><h1 id="modal-title">調查設定</h1><div class="setting-row"><label><input id="music" type="checkbox" '+(s.m?'checked':'')+'> 背景音樂</label><input id="music-vol" type="range" min="0" max="1" step=".05" value="'+s.mv+'"></div><div class="setting-row"><label><input id="ambience" type="checkbox" '+(s.a?'checked':'')+'> 環境音效</label><input id="ambience-vol" type="range" min="0" max="1" step=".05" value="'+s.av+'"></div><div class="setting-row"><label><input id="mute" type="checkbox" '+(s.mute?'checked':'')+'> 全部靜音</label></div><div class="setting-row"><label><input id="low" type="checkbox" '+(s.lq?'checked':'')+'> 低畫質模式</label></div><div class="setting-row"><label><input id="calm" type="checkbox" '+(s.calm?'checked':'')+'> 減少動畫</label></div>');
const sync=()=>{s.m=+$("#music").checked;s.mv=+$("#music-vol").value;s.a=+$("#ambience").checked;s.av=+$("#ambience-vol").value;s.mute=+$("#mute").checked;s.lq=+$("#low").checked;s.calm=+$("#calm").checked;document.body.classList.toggle("calm",!!s.calm);Aud.apply();save()};
["music","music-vol","ambience","ambience-vol","mute","calm"].forEach(id=>$("#"+id).onchange=sync);$("#low").onchange=()=>{sync();Scene3.refresh()}}
$("#cluebook").onclick=cluebook;$("#settings").onclick=settings;
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("button"))Aud.sfx("click")});
Scene3.load(state.settings);home();
})();