import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, runTransaction, update, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
const FIREBASE_CONFIG = {
 apiKey:"YOUR_API_KEY",
 authDomain:"YOUR_PROJECT.firebaseapp.com",
 databaseURL:"https://YOUR_PROJECT-default-rtdb.firebaseio.com",
 projectId:"YOUR_PROJECT",
 appId:"YOUR_APP_ID"
};
const roleClues=[
["廣播紀錄顯示語音前一天已排程。","便條紙上的16:17是手寫，與廣播稿字跡不同。"],
["監視器索引缺少16:17至16:24。","維修單顯示該鏡頭上週曾出現時間錯亂。"],
["使用表記錄校刊社當天使用舊音樂教室。","門卡紀錄顯示門卡由指導老師保管。"],
["許知夏借閱聲音採集、校刊與剪輯相關書籍。","三本書都在校慶作品送件前一週借出。"],
["借用人是許知夏，歸還確認人是林沛妤。","兩欄筆跡不同，歸還時間晚了兩天。"],
["初版流程有三人共同製作的聲音作品。","公告版刪除十分鐘節目，卻沒有修改理由。"],
["音檔背景有校鐘聲與雨聲。","當天下午曾短暫降雨，校鐘固定時間響起。"],
["留言要求尋找未剪輯的原始檔。","便條紙是校刊社常用的裁切便條紙。"],
["最初作者欄有三人，後來改成校刊社。","修改時間在典禮前一天，使用公用帳號。"],
["柏翰說明三人的工作分配。","沛妤說當時有人承諾之後會補回作者姓名。"],
["舊校刊已刊出三人共同採集聲音的照片。","照片背面手寫句與許知夏筆跡相同。"],
["信件要求更正共同作者，不公開私人原因。","現有證據能證明共同創作，不能推論誰有惡意。"]
];
let app=null,auth=null,db=null,roomCode="",role="",unsub=null;
const $=id=>document.getElementById(id);
const status=m=>{const n=$("connectMsg");if(n)n.textContent=m;};
async function connect(){
 if(FIREBASE_CONFIG.apiKey==="YOUR_API_KEY"||FIREBASE_CONFIG.projectId==="YOUR_PROJECT")throw Error("尚未設定 Firebase。請先點「連線設定」，完成 Firebase 設定後貼入設定值。");
 if(!app)app=getApps().length?getApps()[0]:initializeApp(FIREBASE_CONFIG);
 if(!auth){auth=getAuth(app);await signInAnonymously(auth);}
 if(!db)db=getDatabase(app);
}
const roomRef=()=>ref(db,"readingRooms/"+roomCode);
function listen(){
 if(unsub)unsub();
 unsub=onValue(roomRef(),snap=>{
  const d=snap.val();if(!d)return;
  if(d.players&&d.players.B&&$("playerLabel"))$("playerLabel").textContent="你是玩家 "+role+"｜隊友已加入";
  if(d.stage!==window.__gameStage)window.__mpStage(d.stage,d.lastChoice);
  else if(d.puzzle&&d.puzzle.A&&d.puzzle.B)window.__mpPuzzleReady();
  if(d.mismatch&&d.mismatch!==window.__lastMismatch){window.__lastMismatch=d.mismatch;window.__mpMismatch();}
 });
}
async function createRoom(){
 await connect();
 for(let i=0;i<10;i++){
  const code=String(Math.floor(100000+Math.random()*900000));
  const r=ref(db,"readingRooms/"+code);
  const tx=await runTransaction(r,current=>current===null?{stage:0,players:{A:auth.currentUser.uid,B:null},puzzle:{A:false,B:false},choices:{A:null,B:null},createdAt:Date.now()}:undefined);
  if(tx.committed){roomCode=code;role="A";activate();status("房間建立成功！請把六位數代碼傳給隊友。");$("roomCodeDisplay").textContent=code;$("roomCodeDisplay").hidden=false;return;}
 }
 throw Error("暫時無法建立房間，請再試一次。");
}
async function joinRoom(){
 await connect();
 const code=$("roomInput").value.trim();
 if(!/^\d{6}$/.test(code))throw Error("請輸入六位數房間代碼。");
 roomCode=code;
 const tx=await runTransaction(roomRef(),d=>{
  if(!d||!d.players||d.players.A===auth.currentUser.uid||d.players.B)return;
  d.players.B=auth.currentUser.uid;return d;
 });
 if(!tx.committed)throw Error("房間不存在、已滿，或你已經是房間建立者。");
 role="B";activate();status("成功加入房間！");
}
function activate(){
 window.MP.active=true;window.MP.role=role;window.MP.roomCode=roomCode;
 const rl=$("roomLabel"),pl=$("playerLabel");if(rl)rl.textContent="房間 "+roomCode;if(pl)pl.textContent="你是玩家 "+role;
 window.__gameStage=0;window.__lastMismatch=0;
 const panel=$("coopPanel");if(panel)panel.hidden=true;
 window.__showCoopGame();listen();
}
window.MP={
 active:false,role:"",roomCode:"",resolving:false,
 getClue(stage,r){const c=roleClues[stage]||["",""];return r==="A"?c[0]:c[1];},
 async submitPuzzle(){await update(roomRef(),{["puzzle/"+role]:true});status("你已答對！等待隊友完成推理。");},
 async submitChoice(choice){
  const tx=await runTransaction(roomRef(),d=>{
   if(!d||d.stage!==window.__gameStage||!d.puzzle||!d.puzzle.A||!d.puzzle.B)return;
   if(!d.choices)d.choices={A:null,B:null};
   if(d.choices[role]!==null)return;
   d.choices[role]=choice;
   if(d.choices.A!==null&&d.choices.B!==null){
    if(d.choices.A===d.choices.B){d.lastChoice=choice;d.stage++;d.puzzle={A:false,B:false};d.choices={A:null,B:null};d.mismatch=0;}
    else{d.choices={A:null,B:null};d.mismatch=Date.now();}
   }
   return d;
  });
  if(tx.committed)status("已送出，等隊友選擇相同的決定。");
 },
};
window.__mpStage=(stage,lastChoice)=>{
 const old=window.__gameStage??0;if(stage===old)return;
 if(lastChoice!==undefined&&lastChoice!==null&&window.__applySharedChoice)window.__applySharedChoice(lastChoice);
 window.__gameStage=stage;if(window.__setSharedStage)window.__setSharedStage(stage);
};
window.__mpPuzzleReady=()=>{if(window.__setSharedPhase)window.__setSharedPhase();};
window.__mpMismatch=()=>{const node=$("app");if(node)node.insertAdjacentHTML("afterbegin",'<div class="clue">你們選了不同答案！先討論，再重新選擇相同的選項。</div>');};
function bind(){
 const c=$("createRoom"),j=$("joinRoom"),h=$("configBtn");
 if(c)c.onclick=async()=>{try{c.disabled=true;await createRoom();}catch(e){status(e.message);}finally{c.disabled=false;}};
 if(j)j.onclick=async()=>{try{j.disabled=true;await joinRoom();}catch(e){status(e.message);}finally{j.disabled=false;}};
 if(h)h.onclick=()=>{$("configHelp").hidden=!$("configHelp").hidden;};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bind);else bind();
