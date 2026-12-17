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
["急救紀錄22:48抵達；校護22:19接獲匿名來電。","校方公告時間晚於校護通話，不能當作死亡時間。"],
["門鎖沒有撬痕，窗戶由內扣上。","22:07的MASTER-02管理端通行紀錄遭刪除。"],
["林沛妤21:50離開圖書館；陳柏翰22:05離開音樂大樓。","周啟明稱21:55離校；車牌卻顯示22:34才離開。"],
["死者最後訊息要求交出原始帳冊。","訊息收件人是周主任，草稿提到將備份交出去。"],
["鞋印與吳美玲工作鞋底紋相符。","簽到表記錄她22:12曾在三樓走廊補簽。"],
["admin-02在隔日00:41刪除一筆訪客紀錄。","admin-02帳號保管人是總務主任周啟明。"],
["音檔波形在鐘聲前後有明顯剪輯接點。","校鐘當晚21:53曾因測試提早響起。"],
["備用鑰匙K-03在21:40借出、22:26歸還。","歸還欄筆跡與周主任公文簽名相似。"],
["帳冊記載校產報廢款項相差48萬元。","原始銀行資料顯示款項流入周主任親屬公司。"],
["電梯22:02與22:11停靠三樓。","周主任車輛直到22:34才離開校門。"],
["離線影像22:06拍到管理員制服進入舊音樂教室。","制服配發名冊與身形、步態比對後指向周啟明。"],
["完整證據鏈包含門禁、車牌、鑰匙、帳冊與影像。","周啟明承認為掩蓋校產侵占與沈以安發生衝突並犯案。"]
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
