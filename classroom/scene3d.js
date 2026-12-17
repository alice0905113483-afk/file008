// 3D 場景（Three.js r128，MIT，由 cdnjs 載入；載入失敗時自動改用平面場景）。模型皆為程式生成。
const Scene3=(()=>{
const ASSET_ROOT=new URL('../assets/backgrounds/',document.querySelector('script[src*="scene3d.js"]').src).href;let R,sc,cam,cv,clk,A=[],pts,rain,cur=-1,want=-1,t0=0,so={},ok=0,pend=null;
const M=(sh,s,p,col,o={})=>{const g=sh=='b'?new THREE.BoxGeometry(...s):sh=='c'?new THREE.CylinderGeometry(s[0],s[0],s[1],20):sh=='s'?new THREE.SphereGeometry(s[0],14,10):new THREE.PlaneGeometry(...s);
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:col,roughness:.85,metalness:.1,emissive:o.e||0,emissiveIntensity:o.e?1:0,side:2}));
 m.position.set(...p);if(o.r)m.rotation.set(...o.r);m.userData.y0=p[1];m.userData.z0=p[2];sc.add(m);
 if(o.a)A.push([m,o.a,Math.random()*6,o.s||1]);return m};
const Lt=(col,i,x,y,z,a,p)=>{const l=new THREE.PointLight(col,i,24);l.position.set(x,y,z);l.userData.b=i;sc.add(l);if(a)A.push([l,a,p||0,1]);return l};
const room=(w,f,b)=>{M('p',[40,30],[0,2,-8],b);M('p',[40,30],[0,-2,-2],f,{r:[-Math.PI/2,0,0]})};
const PI=Math.PI,cab=(xs,col,c)=>xs.forEach((x,i)=>M('b',[1.8,7,1.2],[x,1.5,-5.5],col,{c:i==1?c:0}));
const B={
0:()=>{room(0x241a14,0x120e0b,0x1a1410);cab([-5,5],0x3a2a1e);M('b',[2.5,1.2,.1],[0,1,-4],0xd8c9a0,{e:0x201408,a:'bob'});Lt(0xff9a50,1.4,0,2,-1,'flick')},
1:()=>{room(0x1d2228,0x14110e,0x1a1f26);cab([-6,-3.5,3.5,6],0x3a3328,'檔案櫃編號 1962-03 的抽屜是空的，標籤被人刮掉了。');
 M('b',[5,.25,2.2],[0,-.9,-2.2],0x4a3220);[-2.2,2.2].forEach(x=>M('b',[.2,1.1,.2],[x,-1.5,-2.2],0x4a3220));
 M('b',[1.6,1,.1],[0,.1,-2.6],0x111111,{e:0x2a7ab0,a:'blink',c:'螢幕角落顯示：收件匣第008封，寄件地點標記為「三樓」。'});
 M('p',[6,4],[0,2.2,-7.9],0x0a141c,{e:0x0a1a28});Lt(0x6fb8e8,1.3,0,1.5,-1,'flick');Lt(0xffc880,.5,-5,3,-3,'flick',2)},
2:()=>{room(0x2a1e14,0x1a120b,0x2a1c12);[-5,5].forEach(x=>{M('b',[2,7,1],[x,1.5,-5.5],0x3a2614);for(let i=0;i<6;i++)M('b',[.25,.9,.6],[x-.7+i*.28,1+(i%3)*1.6,-4.9],[0x5a2a1a,0x2a3a2a,0x4a3a1a][i%3])});
 M('b',[5,.25,2.4],[0,-.9,-2.4],0x4a2e18);M('b',[1.2,.08,.9],[-.7,-.7,-2.4],0xd8c8a0,{r:[0,0,.1],c:'日記撕毀處的紙邊整齊，是用尺壓著撕下的，不是意外扯破。'});
 M('b',[1.2,.08,.9],[.5,-.7,-2.4],0xe0d0a8,{a:'sway',s:1.2});M('c',[.12,.6],[1.8,-.45,-2.2],0xe8e0c0);M('s',[.1],[1.8,-.05,-2.2],0xffaa33,{e:0xff8820,a:'flick'});Lt(0xff9a40,1.6,1.8,.2,-1.8,'flick')},
3:()=>{room(0x24231f,0x14120f,0x2a2924);M('b',[3,1.6,1.6],[-2.2,-1,-3.5],0x2e2e2e,{c:'印刷機旁的校樣上，第三段被紅筆圈起，旁邊寫著「刪」。'});M('c',[.4,1.8],[-2.2,-.1,-3.5],0x666666,{r:[0,0,PI/2],a:'spin'});
 M('b',[1.2,.7,.9],[2.5,-1.4,-2.5],0xd8d0b8);M('b',[1.2,.05,.9],[2.5,-.98,-2.5],0xece4cc,{a:'slide',s:1.5});M('b',[.9,.4,.6],[.2,-1.4,-2],0x1a1a1a);
 for(let i=0;i<9;i++)M('p',[1,1.3],[-5.6+i*1.4,2+(i%2)*.8,-7.8],0xd8d0b8,{r:[0,0,(i%3-1)*.08],c:i==4?'剪報被剪掉一角，缺的正是「倉庫存放什麼」那一段。':0});Lt(0xe8d8a8,1.2,0,3,-1,'flick')},
4:()=>{room(0x1e1414,0x0f0b0b,0x261818);M('b',[4,.2,2],[0,-.8,-3],0x3a2a22);[-2.6,2.6].forEach(x=>M('b',[1,1.6,1],[x,-1.2,-3],0x5a1a1a));
 M('b',[.7,.3,.5],[0,-.55,-3],0x181818);M('s',[.07],[.2,-.35,-3],0xff2020,{e:0xff2020,a:'blink',c:'錄音機的計時器停在 22:31，比周經理說的離開時間晚。'});
 M('b',[.9,.02,.6],[-1.2,-.69,-3],0xe0d8c0);M('b',[.9,.02,.6],[1.2,-.69,-3],0xe0d8c0);Lt(0xffe0b0,2.2,-4,4,-1,'alt',0);Lt(0xffe0b0,2.2,4,4,-1,'alt',3.14)},
5:()=>{room(0x2a2412,0x17130a,0x2e2814);for(let r=0;r<5;r++){M('b',[2,7,1.2],[-6+r*3,1.5,-5.5],0x4a3a1e);for(let d=0;d<3;d++)M('b',[1.6,.9,.1],[-6+r*3,-.5+d*1.8,-4.85],0x6a5228,{a:r==2&&d==1?'slide':0,s:.6})}
 M('b',[3,.2,1.6],[0,-.9,-2.2],0x4a3a22);M('c',[.35,.5],[.8,-.55,-2.2],0x8a1a1a,{c:'公文右下角的印章顏色偏新，似乎是事後補蓋。'});M('p',[1,1.3],[-.6,-.75,-2.2],0xe8dcc0,{r:[-PI/2,0,0],a:'bob'});Lt(0xffcf70,1.5,0,2.5,-1,'flick')},
6:()=>{room(0x1a1a24,0x120f0d,0x1f1d28);M('p',[3,4.5],[3,2,-7.8],0x6a80a8,{e:0x6a80a8});M('p',[1.3,4.8],[1.2,2,-7.5],0x4a1a22,{a:'sway',s:.8});
 M('b',[5,.25,2.2],[-1,-.9,-2.4],0x3a2616);M('p',[1.2,.8],[-1,-.76,-2.4],0xe8dcc0,{r:[-PI/2,0,.2],c:'信紙邊緣有被水氣暈開的痕跡，最後一行字寫到一半就停了。'});
 M('c',[.15,.3],[-2.4,-.62,-2.6],0x111111);M('b',[.8,1,.08],[-3.5,.8,-5.8],0x5a4a2a,{c:'相框裡是兩個人的合照，其中一人的臉被手指磨得模糊。'});M('p',[.6,.8],[-3.5,.8,-5.75],0xb8b0a0,{a:'bob',s:.6});Lt(0x9ab0e0,1.1,3,2,-4);Lt(0xffb060,.6,-1,.4,-2,'flick',1)},
7:()=>{room(0x14141c,0x0c0c10,0x181820);M('b',[3.4,1.2,1.4],[0,-1.2,-3],0x25252e);[-.9,.9].forEach(x=>M('c',[.6,.1],[x,-.35,-2.3],0xb8b8c8,{r:[PI/2,0,0],a:'spin',c:x<0?'磁帶側標籤寫著：3月20日，僅此一份。':0}));
 M('s',[.08],[1.5,-.7,-2.3],0xff1a1a,{e:0xff1a1a,a:'blink'});for(let i=0;i<9;i++)M('b',[.22,.8,.1],[-2.4+i*.6,1.6,-5],0x6a6aa8,{e:0x3a3a88,a:'wave'});
 for(let i=0;i<4;i++)M('p',[1,1.3],[-6+i*1.5,2.4,-7.8],0xb0a898,{r:[0,0,(i-1.5)*.06]});Lt(0xff3030,1.2,1.5,-.2,-1.5,'blink',0);Lt(0x7a7ad8,.8,0,3,-1)},
8:()=>{room(0x18121a,0x0e0a0f,0x1a1018);M('b',[6,.3,3],[0,-1,-3],0x2a2018);
 for(let i=0;i<8;i++)M('p',[.9,1.2],[-4.2+i*1.2,.3+Math.sin(i)*.4,-3.8],0xe0d8c0,{r:[0,(i-3.5)*.08,0],a:'pop',s:i*1.1+.5});
 [-4,0,4].forEach(x=>M('p',[3,2],[x,3,-7.8],0x1a3a5a,{e:0x1a3a5a}));M('b',[.9,.6,.9],[0,-.6,-3],0xd8b868,{e:0xd8a838,a:'blink',c:'第八份檔案的封面沒有署名，只寫著：由你完成。'});Lt(0xff4030,1.2,-3,3,-1,'flick',1);Lt(0x80a0ff,1,3,3,-1,'flick',3)}};
function P(n,fz,size,col,op){const g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*(fz?7:16);a[i*3+1]=Math.random()*8-2;a[i*3+2]=fz||(Math.random()*12-8)}
 g.setAttribute('position',new THREE.BufferAttribute(a,3));const p=new THREE.Points(g,new THREE.PointsMaterial({size,color:col,transparent:true,opacity:op}));sc.add(p);return p}
const HS={1:[[.5,.6,'螢幕角落顯示：收件匣第008封，寄件地點標記為「三樓」。'],[.2,.45,'檔案櫃編號 1962-03 的抽屜是空的，標籤被人刮掉了。']],
2:[[.43,.7,'日記撕毀處的紙邊整齊，是用尺壓著撕下的，不是意外扯破。']],3:[[.22,.6,'印刷機旁的校樣上，第三段被紅筆圈起，旁邊寫著「刪」。'],[.65,.3,'剪報被剪掉一角，缺的正是「倉庫存放什麼」那一段。']],
4:[[.5,.66,'錄音機的計時器停在 22:31，比周經理說的離開時間晚。']],5:[[.6,.72,'公文右下角的印章顏色偏新，似乎是事後補蓋。']],
6:[[.45,.74,'信紙邊緣有被水氣暈開的痕跡，最後一行字寫到一半就停了。'],[.15,.36,'相框裡是兩個人的合照，其中一人的臉被手指磨得模糊。']],
7:[[.5,.6,'磁帶側標籤寫著：3月20日，僅此一份。']],8:[[.5,.6,'第八份檔案的封面沒有署名，只寫著：由你完成。']]};
const FL=[.04,.14,.1,.08,.06,.07,.05,.12,.05],TINT={true:0xffe6a8,wrong:0xff7a7a,bury:0x555555,part:0xffffff};let plt;
function soft(c0,c1){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,c0);r.addColorStop(1,c1);g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function fallbackTexture(n){
 const c=document.createElement('canvas');c.width=1280;c.height=720;const x=c.getContext('2d');
 const palettes=[['#765238','#17100b'],['#5c4934','#111018'],['#493326','#120d0a'],['#55483a','#11100e'],['#493b2d','#100c0b'],['#51452b','#100e08'],['#344154','#0a0e17'],['#302e4c','#090a12'],['#604052','#100b12']];
 const p=palettes[n]||palettes[0],g=x.createLinearGradient(0,0,0,720);g.addColorStop(0,p[0]);g.addColorStop(.58,p[1]);g.addColorStop(1,'#050403');x.fillStyle=g;x.fillRect(0,0,1280,720);
 const glow=x.createRadialGradient(640,220,15,640,260,620);glow.addColorStop(0,'rgba(255,205,135,.32)');glow.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=glow;x.fillRect(0,0,1280,720);
 x.fillStyle='rgba(8,6,5,.48)';for(let i=0;i<8;i++){x.fillRect(55+i*165,95,92,390);x.fillStyle='rgba(190,145,90,.13)';x.fillRect(65+i*165,110,72,4);x.fillStyle='rgba(8,6,5,.48)';}
 x.strokeStyle='rgba(220,190,145,.16)';x.lineWidth=3;for(let y=520;y<720;y+=34){x.beginPath();x.moveTo(0,y);x.lineTo(1280,y);x.stroke()}
 x.fillStyle='rgba(5,4,3,.72)';
 if(n===1||n===2||n===5||n===8){x.fillRect(160,510,960,32);x.fillRect(210,542,35,150);x.fillRect(1035,542,35,150);for(let i=0;i<7;i++){x.fillStyle='rgba(210,174,119,.16)';x.fillRect(245+i*112,465-(i%3)*18,82,42+(i%3)*18);x.fillStyle='rgba(5,4,3,.72)';}}
 if(n===3){x.fillRect(180,380,340,170);x.fillRect(700,440,390,110);x.fillStyle='rgba(170,55,38,.32)';x.fillRect(230,420,220,8)}
 if(n===4){x.fillRect(230,470,820,65);x.fillRect(280,535,38,145);x.fillRect(980,535,38,145)}
 if(n===6){x.fillStyle='rgba(120,155,205,.22)';x.fillRect(820,90,280,360);x.strokeStyle='rgba(190,210,235,.35)';x.lineWidth=8;x.strokeRect(820,90,280,360);for(let i=0;i<18;i++){x.strokeStyle='rgba(180,205,230,.18)';x.beginPath();x.moveTo(820+i*17,90);x.lineTo(760+i*19,470);x.stroke()}}
 if(n===7){x.fillRect(320,450,640,95);x.fillStyle='rgba(180,165,145,.3)';x.fillRect(420,465,440,12);x.fillStyle='rgba(180,35,35,.5)';x.fillRect(910,470,18,18)}
 const vignette=x.createRadialGradient(640,350,180,640,350,720);vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,'rgba(0,0,0,.7)');x.fillStyle=vignette;x.fillRect(0,0,1280,720);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t
}
function plate(n){const url=new URL('bg'+n+'.jpg',ASSET_ROOT).href;const m=new THREE.MeshBasicMaterial({color:0xffffff});plt=new THREE.Mesh(new THREE.PlaneGeometry(27,15.2),m);const plane=plt;new THREE.TextureLoader().load(url,tx=>{plane.material.map=tx;plane.material.needsUpdate=true},undefined,()=>{plane.material.map=fallbackTexture(n);plane.material.needsUpdate=true});plt.position.z=-9;
 plt.userData.tint=new THREE.Color(pend?TINT[pend]:0xffffff);plt.userData.fl=FL[n]||.05;sc.add(plt);A.push([plt,'plt',0,1]);
 if(!so.lq){const ft=soft('rgba(180,170,150,.35)','rgba(0,0,0,0)');[[-3,-4],[4,-5.5]].forEach(([x,z],i)=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(16,7),new THREE.MeshBasicMaterial({map:ft,transparent:true,opacity:.5,depthWrite:false}));f.position.set(x,-.5,z);f.userData.x0=x;sc.add(f);A.push([f,'fog',i*2,1])})}
 const sp=soft('rgba(255,190,125,1)','rgba(255,190,125,0)');(HS[n]||[]).forEach(([u,v,t],i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:sp,transparent:true,depthWrite:false}));s.position.set((u-.5)*27,(.5-v)*15.2,-8.8);sc.add(s);A.push([s,'pulse',i*2,1])})}
function build(n){while(sc.children.length)sc.remove(sc.children[0]);A=[];pts=rain=null;if(n!=8)pend=null;
 sc.background=new THREE.Color(0x0b0907);sc.fog=new THREE.FogExp2(0x0b0907,so.lq?.1:.06);sc.add(new THREE.AmbientLight(0x6a5a4a,.8));plate(n);if(B[n])B[n]();
 if(!so.lq){pts=P(150,0,.05,0xe8dcc4,.5);if(n==1)rain=P(220,-7.5,.07,0x9ac0d8,.7)}
 t0=clk.getElapsedTime();if(n==8&&pend)end(pend)}
function an(m,a,p,s,t){const u=m.userData;if(a=='plt'){m.material.color.copy(u.tint).multiplyScalar(1-u.fl*(.5+.5*Math.sin(t*2.3)*Math.random()));return}if(a=='pulse'){m.scale.setScalar(.8+.3*Math.sin(t*3+p));return}if(a=='fog'){m.position.x=u.x0+Math.sin(t*.15+p)*2.5;return}if(a=='spin')m.rotateY(.03*s);else if(a=='blink')m.material.emissiveIntensity=m.isLight?0:.3+.7*Math.abs(Math.sin(t*3*s+p));
 else if(a=='flick'){if(m.isLight)m.intensity=u.b*(.8+.2*Math.sin(t*11+p)*Math.random());else m.material.emissiveIntensity=.6+Math.random()*.6}
 else if(a=='alt')m.intensity=u.b*(.4+.6*Math.max(0,Math.sin(t*.8+p)));else if(a=='sway')m.rotation.z=Math.sin(t*s+p)*.1;
 else if(a=='bob')m.position.y=u.y0+Math.sin(t*s+p)*.15;else if(a=='slide')m.position.z=u.z0+(Math.sin(t*s+p)+1)*.3;
 else if(a=='wave')m.scale.y=.3+Math.abs(Math.sin(t*5+p*3))*1.5;else if(a=='pop')m.scale.setScalar(.001+Math.min(1,Math.max(0,(t-s)/1)))}
function loop(){requestAnimationFrame(loop);if(!R||document.hidden)return;const t=clk.getElapsedTime()-t0;
 if(!so.calm){A.forEach(([m,a,p,s])=>an(m,a,p,s,t));if(rain){const q=rain.geometry.attributes.position;for(let i=0;i<q.count;i++){let y=q.getY(i)-.1;if(y<-2)y=6;q.setY(i,y)}q.needsUpdate=true}
  if(pts)pts.rotation.y+=.0006;cam.position.set(Math.sin(t*.1)*.5,.4,6.5-Math.min(t*.05,1.2))}else cam.position.set(0,.6,5.5);
 cam.lookAt(0,0,-3);R.render(sc,cam)}
function end(k){pend=k;if(plt)plt.userData.tint.set(TINT[k]||0xffffff)}
function init(){sc=new THREE.Scene();cv=document.getElementById('gl');R=new THREE.WebGLRenderer({canvas:cv,antialias:!so.lq,alpha:false});R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setPixelRatio(so.lq?1:Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);
 cam=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,60);clk=new THREE.Clock();
 addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});ok=1;loop()}
const api={
 set(n,o){so=o||so;want=n;if(!ok||n==cur)return;cur=n;cv.style.opacity=0;setTimeout(()=>{build(n);cv.style.opacity=1},350)},
 refresh(){if(!ok)return;R.setPixelRatio(so.lq?1:Math.min(devicePixelRatio,2));cur=-1;api.set(want)},end,
 load(o){so=o;const l=document.getElementById('load'),s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload=()=>{try{init();document.body.classList.add('gl');l.remove();if(want>=0)api.set(want,so)}catch(e){l.textContent='使用平面場景'}};s.onerror=()=>{l.textContent='3D 載入失敗，已改用平面場景'};document.head.appendChild(s)}};
return api})();
