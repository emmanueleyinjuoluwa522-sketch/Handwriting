const $=s=>document.querySelector(s),M=$('#m');
const LC=[...'abcdefghijklmnopqrstuvwxyz'],UC=LC.map(c=>c.toUpperCase());
const CO='an am ar as at en er in ing on or th he hi sh ch st tr ti ly'.split(' ');
const WD={Short:'my am is to of in and can new job',Medium:'myself family reading hobbies skills person learn career',Long:'opportunity communication independent responsible organization punctuality introduce university',Difficult:'thinking knowledge achieve contribute practical experience positively discipline'};
const SE=['Thank you for giving me this opportunity to introduce myself.','My name is Rahul Kumar. I am from Patna, Bihar.','I like to learn new things and improve my skills regularly.','I believe in discipline, punctuality, and positive thinking.','That\'s all about me. Thank you.'];
const PA='I am a hardworking, honest, and self-motivated person. I like to learn new things and improve my skills regularly. I have good communication skills and I can work well both independently and as part of a team.';
const SG=['See','Trace','Follow guide','Write alone','Test'],REPS=10;
let S=JSON.parse(localStorage.hm||'{"p":{},"log":{},"d":{},"custom":[]}');
const save=()=>localStorage.hm=JSON.stringify(S);
const P=k=>S.p[k]||(S.p[k]={s:[0,0,0,0,0],r:[]});
const mastered=k=>{const p=P(k),r=p.r.slice(-3);return p.s[1]>=REPS&&p.s[2]>=REPS&&p.s[3]>=REPS&&r.length>=3&&r.filter(x=>x==2).length>=2&&!r.includes(0)};
const status=k=>{const p=P(k);return mastered(k)?3:p.s[1]+p.s[2]+p.s[3]>0&&p.s[3]<REPS?2:p.s.some(x=>x)?1:0};
const tile=(k,w)=>`<div class="t s${status(k)} ${w?'w':''}" onclick="lesson('${k.replace(/'/g,"\\'")}')">${k}</div>`;
const grid=(a,w)=>`<div class="g">${a.map(k=>tile(k,w)).join('')}</div>`;
function go(v){clearInterval(T0);({home,prog,day,tools,words})[v]?.call?.();}
function home(){const q=weak().slice(0,6);M.innerHTML=`<h3>Lowercase</h3>${grid(LC)}<h3>Uppercase</h3>${grid(UC)}<h3>Combinations</h3>${grid(CO,1)}
<h3>Words</h3><button onclick="words()">Word practice</button><button onclick="sents()">Sentences &amp; paragraph</button>
<h3>Practice next (weakest first)</h3>${q.length?grid(q,1):'<p>Complete some Test stages to get recommendations.</p>'}`}
function weak(){const all=[...LC,...UC,...CO,...Object.values(WD).join(' ').split(' ')];
 return all.map(k=>{const r=P(k).r;return[k,r.length?r.slice(-5).reduce((a,b)=>a+b,0)/r.slice(-5).length:9]}).filter(x=>x[1]<1.5).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
function words(){M.innerHTML=Object.entries(WD).map(([n,w])=>`<h3>${n}</h3>${grid(w.split(' '),1)}`).join('')+`<h3>Custom</h3>${grid(S.custom,1)}<input id=cw placeholder="add word"><button onclick="S.custom.push($('#cw').value.trim());save();words()">Add</button>`}
function sents(){M.innerHTML='<h3>Sentences</h3>'+grid(SE,1)+'<h3>Paragraph</h3>'+grid([PA],1)}
let cv,cx,strs,cur,col='#1a237e',pw=3,er=0,st,key,gs=1.2,T0;
function lesson(k,s=0){key=k;st=s;const long=k.length>25;
 M.innerHTML=`<h3>${k.length>40?k.slice(0,40)+'…':k}</h3><div>${SG.map((n,i)=>`<button class="${i==st?'p':''}" onclick="lesson(key.length?key:'',${i})">${i+1}. ${n}</button>`).join('')}</div><div class=card id=info></div>
 <div id=ref class=ref style="${long?'font-size:20px;text-align:left':k.length>6?'font-size:36px':''}"></div><canvas id=c></canvas>
 <div class=np><button onclick="undo()">Undo</button><button onclick="clr()">Clear</button><button id=eb onclick="er=!er;this.className=er?'p':''">Eraser</button>
 <input type=color value="#1a237e" onchange="col=this.value"><select onchange="pw=+this.value"><option>2</option><option selected>3</option><option>5</option><option>8</option></select>
 <select onchange="gs=+this.value;fit()"><option value=1.2>Line spacing: normal</option><option value=1.6>wide</option><option value=0.9>narrow</option></select><div id=act></div></div>`;
 $('#ref').textContent=st==4?'?':k;if(st==0)$('#c')&&($('#c').style.display='none');
 cv=$('#c');cx=cv.getContext('2d');if(st>0)setup();info();}
const lines=()=>long2()?5:3;const long2=()=>key.length>25;
function fit(){const w=cv.clientWidth,n=lines(),h=Math.round(120*gs*(long2()?1.1:1));cv.width=w;cv.height=h*n;cv.dataset.h=h;redraw()}
function setup(){fit();let d=0;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);d=1;cur={c:er?'#fff':col,w:er?pw*5:pw,p:[pt(e)]}};
 cv.onpointermove=e=>{if(!d)return;const q=pt(e),a=cur.p[cur.p.length-1];cur.p.push(q);seg(cur,a,q)};
 cv.onpointerup=cv.onpointercancel=()=>{if(d&&cur.p.length>1)strs.push(cur);d=0};strs=[]}
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
function seg(s,a,b){cx.strokeStyle=s.c;cx.lineWidth=s.w;cx.lineCap=cx.lineJoin='round';cx.beginPath();cx.moveTo(...a);cx.lineTo(...b);cx.stroke()}
function redraw(){const h=+cv.dataset.h,n=lines();cx.clearRect(0,0,cv.width,cv.height);cx.lineWidth=1;
 for(let i=0;i<n;i++){const y=i*h;cx.strokeStyle='#9bb';[.25,.5,.75].forEach((f,j)=>{cx.setLineDash(j==1?[4,4]:[]);cx.beginPath();cx.moveTo(0,y+h*f);cx.lineTo(cv.width,y+h*f);cx.stroke()});cx.setLineDash([]);
  const base=y+h*.75;if(st==1||st==2){const alpha=st==1?.22:Math.max(.03,.22-.2*(P(key).s[2]/REPS));cx.fillStyle=`rgba(31,58,110,${alpha})`;cx.font=`${(long2()?h*.28:key.length>6?h*.5:h*.6)}px "Segoe Script","Bradley Hand",cursive`;
   if(!long2()&&n>1&&i==0||long2()&&i==0){}
   const t=long2()?key:key;cx.fillText(t,10,base,cv.width-20);}
  else if(st==2&&0){} if(st==2||st==3){cx.fillStyle='#e33';cx.beginPath();cx.arc(8,base,5,0,7);cx.fill()}}
 (strs||[]).forEach(s=>{for(let i=1;i<s.p.length;i++)seg(s,s.p[i-1],s.p[i])})}
function undo(){strs.pop();redraw()}function clr(){strs=[];redraw()}
function info(){const p=P(key);const t=['Study the model letterform: height, slant, curves. (Shown in a cursive system font — see README for how to compare with your photo.)','Trace the faint model. Red dot = start.','The model fades as you progress. Write over the faint guide, then without it.','No guide. Write it '+REPS+' times.','Write from memory. Press Peek if stuck, then rate your own attempt honestly.'][st];
 $('#info').innerHTML=t+`<div>Reps this stage: ${p.s[st]}/${REPS}${st==4?' · ratings: '+p.r.slice(-5).map(x=>['✗','~','✓'][x]).join(' '):''}</div><div class=bar><i style="width:${Math.min(100,p.s[st]/REPS*100)}%"></i></div>`;
 $('#act').innerHTML=st==0?`<button class=p onclick="lesson(key,1)">Start tracing</button>`:st==4?`<button onclick="$('#ref').textContent=key;setTimeout(()=>$('#ref').textContent='?',2000)">Peek</button>Rate: <button onclick="rate(0)">Poor</button><button onclick="rate(1)">OK</button><button onclick="rate(2)">Good</button>`:`<button class=p onclick="done()">Done – next attempt</button>`}
function done(){if(!strs.length)return;P(key).s[st]++;strs=[];save();redraw();info();if(P(key).s[st]==REPS)alert('Stage complete. You can repeat it any time.')}
function rate(r){if(!strs.length)return alert('Write first.');const p=P(key);p.s[4]++;p.r.push(r);$('#ref').textContent=key;setTimeout(()=>{$('#ref').textContent='?'},2500);strs=[];save();redraw();info();if(mastered(key))alert('Mastered ✓')}
function prog(){const all=[...LC,...UC,...CO],c=all.filter(k=>status(k)==3).length,tot=Object.values(S.log).reduce((a,b)=>a+b,0);
 let streak=0;for(let d=new Date();S.log[d.toISOString().slice(0,10)];d.setDate(d.getDate()-1))streak++;
 const rk=all.filter(k=>P(k).r.length).map(k=>[k,P(k).r.reduce((a,b)=>a+b,0)/P(k).r.length]).sort((a,b)=>a[1]-b[1]);
 M.innerHTML=`<div class=card>Mastered letters/combos: ${c}/${all.length}<div class=bar><i style="width:${c/all.length*100}%"></i></div>Total practice: ${Math.round(tot)} min · Streak: ${streak} days<br>Days done: ${Object.keys(S.d).length}/14</div>
 <div class=card>Weakest: ${rk.slice(0,6).map(x=>x[0]).join(', ')||'—'}<br>Strongest: ${rk.slice(-6).reverse().map(x=>x[0]).join(', ')||'—'}</div>
 <button onclick="exp()">Export backup</button><input type=file accept=.json onchange="imp(this.files[0])">`}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)]));a.download='handwriting-backup.json';a.click()}
function imp(f){f.text().then(t=>{S=JSON.parse(t);save();prog()})}
const DAYS=['Lowercase a–i: See/Trace/Follow/Write','Lowercase j–r','Lowercase s–z + movements','Uppercase A–Z','Combinations','Words','Assessment: Test stage on weak letters','Consistency: repeat weakest letters','Spacing & baseline: words on ruled lines','Rhythm: sentences without lifting needlessly','Sentences','Paragraph','Speed: paragraph under timer','Final assessment: full reference paragraph'];
function day(){M.innerHTML=DAYS.map((t,i)=>`<div class=card><b>Day ${i+1}</b> ${S.d[i]?'✓':''}<br>${t}<br>Goal: 35–45 min <button onclick="S.d[${i}]=!S.d[${i}];save();day()">Toggle done</button></div>`).join('')}
function tools(){M.innerHTML=`<div class=card><h3>Timer</h3>${[3,5,10,15,20].map(m=>`<button onclick="timer(${m})">${m} min</button>`).join('')}<input id=cm type=number placeholder=custom min><button onclick="timer(+$('#cm').value)">Go</button><button onclick="pz()">Pause/Resume</button><button onclick="timer(0)">Reset</button></div>
 <div class=card><h3>Free canvas</h3><button onclick="free()">Open freewriting</button></div><div class=card><h3>Worksheet</h3><button onclick="sheet()">Print / save PDF sheet</button></div>`}
let left=0,run=0;function timer(m){clearInterval(T0);left=m*60;run=!!m;T0=setInterval(()=>{if(run&&left>0){left--;if(left%60==0||left==0)logm(1/60*60/60)}if(left==0&&run){run=0;navigator.vibrate?.(300);alert('Time is up!')}$('#tm').textContent=left?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):''},1000)}
function pz(){run=!run}function logm(){const d=new Date().toISOString().slice(0,10);S.log[d]=(S.log[d]||0)+1;save()}
function free(){key='';lesson(' ',3);$('#info').textContent='Freewriting';$('#ref').style.display='none';$('#act').innerHTML=''}
function sheet(){const k=prompt('Text to practise (letters, word or sentence):','abc');if(!k)return;const rows=[0,1,2,3,4,5,6,7].map(()=>`<div style="font:44px 'Segoe Script',cursive;color:#bbb;border-bottom:1px solid #99a;margin:18px 0;white-space:nowrap;overflow:hidden">${(k+' ').repeat(12)}</div>`).join('');document.body.insertAdjacentHTML('beforeend',`<div id=ws>${rows}</div>`);M.style.display='none';print();M.style.display='';$('#ws').remove()}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
home();
