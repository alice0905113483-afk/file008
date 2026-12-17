// 全程式合成的原創音樂與音效（Web Audio），不使用任何外部音檔。
const Aud=(()=>{let c,mb,ab,mg,NB,S={},cur=null,want=null;
const CF=[{ch:[110,164.8,220],sc:[220,262,330],amb:'wind'},
{ch:[110,130.8,164.8],sc:[220,262,330,392],amb:'rain',w:'sine'},{ch:[98,146.8,185],sc:[196,233,293],amb:'paper'},
{ch:[82.4,123.5,164.8],sc:[165,196,247],amb:'type'},{ch:[73.4,110,87.3],sc:[147],amb:'heart',tm:6000},
{ch:[65.4,98,130.8],sc:[131,164,196],amb:'stamp',w:'sawtooth'},{ch:[130.8,196,261.6],sc:[262,330,392,523],amb:'wind',w:'sine'},
{ch:[55,82.4,110],sc:[110,130],amb:'tape',w:'sawtooth'},{ch:[98,123.5,146.8,196],sc:[196,247,294,392],amb:'hum'},
{ch:[130.8,164.8,196],sc:[392,523,659],amb:'wind',w:'sine'},{ch:[110,130.8,164.8],sc:[220,330],amb:'hum'},
{ch:[110,116.5,164.8],sc:[233,247],amb:'heart'},{ch:[49,73.4],sc:[98],amb:'stamp',tm:7000}];
const nz=()=>{const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
function ns(dest,type,f,v){const s=c.createBufferSource();s.buffer=NB;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=c.createGain();g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(dest);s.start();return s}
function tone(d,f,t,v,w){const o=c.createOscillator(),g=c.createGain(),n=c.currentTime;o.type=w||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.04);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g);g.connect(d);o.start();o.stop(n+t+.1)}
function burst(d,type,f,t,v){const s=c.createBufferSource(),n=c.currentTime;s.buffer=NB;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(fl);fl.connect(g);g.connect(d);s.start(n,Math.random());s.stop(n+t)}
function apply(){if(!c)return;mg.gain.value=S.mute?0:1;mb.gain.value=S.m?S.mv:0;ab.gain.value=S.a?S.av:0}
function level(n){want=n;if(!c||(cur&&cur.n==n))return;const now=c.currentTime;
 if(cur){const o=cur;o.T.forEach(clearInterval);[o.gm,o.ga].forEach(g=>{g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+1.5)});setTimeout(()=>o.N.forEach(x=>{try{x.stop()}catch(e){}}),1700)}
 const gm=c.createGain(),ga=c.createGain(),T=[],N=[],k=CF[n]||CF[0];[gm,ga].forEach(g=>{g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(1,now+2.5)});gm.connect(mb);ga.connect(ab);
 k.ch.forEach(f=>{const o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();o.type=k.w||'triangle';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=600;g.gain.value=.07;o.connect(fl);fl.connect(g);g.connect(gm);o.start();N.push(o)});
 T.push(setInterval(()=>tone(gm,k.sc[Math.floor(Math.random()*k.sc.length)],3,.12),k.tm||4200));const a=k.amb;
 if(a=='rain'){N.push(ns(ga,'highpass',1800,.18));T.push(setInterval(()=>tone(ga,1400,.06,.05,'square'),1000))}
 else if(a=='wind')N.push(ns(ga,'lowpass',450,.3));else if(a=='paper')T.push(setInterval(()=>burst(ga,'bandpass',3500,.18,.25),2200));
 else if(a=='type')T.push(setInterval(()=>burst(ga,'highpass',2500,.04,.3),260));
 else if(a=='heart')T.push(setInterval(()=>{tone(ga,60,.2,.6);setTimeout(()=>tone(ga,50,.18,.5),260)},1100));
 else if(a=='stamp'){N.push(ns(ga,'lowpass',200,.15));T.push(setInterval(()=>tone(ga,45,.4,.7),4500))}
 else if(a=='tape'){N.push(ns(ga,'highpass',5000,.1));const o=c.createOscillator(),g=c.createGain();o.frequency.value=90;g.gain.value=.05;o.connect(g);g.connect(ga);o.start();N.push(o)}
 else N.push(ns(ga,'lowpass',250,.12));cur={n,gm,ga,T,N}}
function sfx(n){if(!c||S.mute)return;const d=mg,F={click:()=>tone(d,700,.08,.12,'square'),clue:()=>{tone(d,523,.3,.25);setTimeout(()=>tone(d,784,.5,.25),120)},ok:()=>tone(d,660,.3,.2),
 no:()=>tone(d,110,.4,.3,'sawtooth'),page:()=>burst(d,'bandpass',2500,.25,.35),trans:()=>{tone(d,80,1,.3);burst(d,'lowpass',400,.8,.3)}};(F[n]||(()=>0))()}
return{init(s){S=s;if(c){c.resume();return}c=new (window.AudioContext||window.webkitAudioContext)();NB=nz();mg=c.createGain();mg.connect(c.destination);mb=c.createGain();ab=c.createGain();mb.connect(mg);ab.connect(mg);apply();if(want!=null)level(want)},apply,level,sfx}})();
