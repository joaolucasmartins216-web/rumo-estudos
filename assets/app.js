(()=>{
'use strict';
/* =========================================================
   UTIL
   ========================================================= */
const KEY='rumo-v2', TKEY='rumo-timer';
const COLORS=['#ffb3c7','#a5d8ff','#d0bfff','#ffe08a','#b2f2bb','#ffc9a3','#bac8ff','#f3b8e6','#99e9f2','#d8f5a2','#ffd8a8','#eebefa'];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const pad=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ds(new Date());
const D=s=>new Date(s+'T12:00:00');
const addDays=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return ds(d)};
const diffDays=(a,b)=>Math.round((D(a)-D(b))/864e5);
const weekStart=s=>{const d=D(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return ds(d)};
const fmtD=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}`:'—';
const fmtDY=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}`:'—';
const fmtDL=s=>D(s).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
const fmtMin=m=>{m=Math.round(m||0);const h=Math.floor(m/60),r=m%60;return h?`${h}h${pad(r)}min`:`${r}min`};
const fmtH=m=>{const h=(m||0)/60;return h>=10?Math.round(h)+'h':(Math.round(h*10)/10).toString().replace('.',',')+'h'};
const fmtHMS=sec=>{sec=Math.max(0,Math.floor(sec));return `${pad(Math.floor(sec/3600))}:${pad(Math.floor(sec/60)%60)}:${pad(sec%60)}`};
const parseHMS=v=>{v=String(v||'').trim();if(!v)return 0;if(!v.includes(':'))return +v.replace(',','.')||0;const p=v.split(':').map(x=>+x||0);return p.length===2?p[0]*60+p[1]:p[0]*60+p[1]+p[2]/60};
const pct=(a,b)=>b?Math.round(a/b*100):0;
const sum=(a,f=x=>x)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const initials=n=>String(n).split(/\s+/).filter(w=>w.length>2||/^[A-ZÀ-Ú]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';
const WD=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

const I={
 home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
 folder:'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
 brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 list:'<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 rev:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
 hist:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
 chart:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
 exam:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5"/>',
 trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 timer:'<path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/>',
 play:'<path d="m6 3 14 9-14 9z" fill="currentColor"/>',
 pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 down:'<path d="m6 9 6 6 6-6"/>', up:'<path d="m18 15-6-6-6 6"/>',
 left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
 skip:'<path d="m5 4 10 8-10 8z"/><path d="M19 5v14"/>',
 cycle:'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
 eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
 dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
 ul:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
};
const ic=(n,st='')=>`<svg class="i" viewBox="0 0 24 24" ${st?`style="${st}"`:''}>${I[n]||''}</svg>`;

/* =========================================================
   STATE
   ========================================================= */
function mkTopic(t){return Array.isArray(t)?{id:uid(),name:t[0],done:false,subs:t[1].map(n=>({id:uid(),name:n,done:false}))}:{id:uid(),name:t,done:false,subs:[]}}
function mkSubject(name,i,ts=[]){return {id:uid(),name,color:COLORS[i%COLORS.length],topics:ts.map(mkTopic)}}
function blankPlan(name,exam,tpl){
  const p={id:uid(),name,created:today(),exam:exam||{name,date:addDays(today(),90)},subjects:[],cycle:{items:[],prog:{},done:0},weeklyHours:12,weights:{},maxSess:90};
  if(tpl)Object.entries(tpl.subjects).forEach(([n,ts],i)=>p.subjects.push(mkSubject(n,i,ts)));
  autoCycle(p,{hours:12,weights:{},max:90});
  return p;
}
function seed(){
  const p=blankPlan('Tribunais — Técnico/Analista',{name:'Concurso Tribunal',date:addDays(today(),60)},window.RUMO_TEMPLATES[0]);
  return {v:2,theme:'dark',active:p.id,plans:[p],sessions:[],reviews:[],mocks:[],reminders:[],library:[],
    categories:['Teoria','Revisão','Questões','Lei seca','Teoria + Questões','Videoaula','Simulado'],
    prefs:{minDay:20,revs:[1,7,30,60],qph:8,pomoF:25,pomoB:5,quote:'Constância vence intensidade. Um passo por dia.'},hint:true};
}
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!==2)S=seed();
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const P=()=>S.plans.find(p=>p.id===S.active)||S.plans[0];
const subj=(id,p=P())=>p.subjects.find(s=>s.id===id);
function findTopic(s,tid){if(!s||!tid)return null;for(const t of s.topics){if(t.id===tid)return t;const u=t.subs.find(x=>x.id===tid);if(u)return u}return null}
function parentOf(s,tid){return s.topics.find(t=>t.subs.some(u=>u.id===tid))}
function leaves(p=P()){const o=[];p.subjects.forEach(s=>s.topics.forEach(t=>{if(t.subs.length)t.subs.forEach(u=>o.push({s,t:u}));else o.push({s,t})}));return o}
const subjLeaves=s=>leaves({subjects:[s]});
const topicIds=t=>[t.id,...(t.subs||[]).map(u=>u.id)];
function setDone(s,t,val,date=today()){
  t.done=val;t.doneAt=val?date:null;
  if(t.subs&&t.subs.length)t.subs.forEach(u=>{u.done=val;u.doneAt=val?date:null});
  const par=parentOf(s,t.id);if(par){par.done=par.subs.every(u=>u.done);par.doneAt=par.done?date:null}
}
const sess=()=>S.sessions.filter(x=>x.plan===P().id);
const qOf=x=>(+x.ok||0)+(+x.err||0);
const pagesOf=x=>(x.pg1>0&&x.pg0>0&&x.pg1>=x.pg0)?x.pg1-x.pg0+1:0;
const videoOf=x=>Math.max(0,parseHMS(x.v1)-parseHMS(x.v0));
function suggestTopic(s){const l=subjLeaves(s).find(l=>!l.t.done);return l?l.t:null}

/* ---------- cycle ---------- */
function cycleState(p=P()){const c=p.cycle;const items=c.items.map(i=>({...i,f:Math.min(c.prog[i.id]||0,i.min)}));const cur=items.findIndex(i=>i.f<i.min-.01);return {items,cur,doneMin:sum(items,i=>i.f),total:sum(items,i=>i.min)}}
function feedCycle(sid,min,p=P()){
  const c=p.cycle,fed=[];if(!c.items.length)return fed;
  const st=cycleState(p);const start=st.cur<0?0:st.cur;let rem=min;const n=c.items.length;
  for(let k=0;k<n&&rem>0;k++){const it=c.items[(start+k)%n];if(it.sid!==sid)continue;const f=c.prog[it.id]||0;if(f>=it.min)continue;const add=Math.min(rem,it.min-f);c.prog[it.id]=f+add;rem-=add;fed.push({id:it.id,add})}
  if(cycleState(p).cur<0&&n){c.done++;c.prog={};toast('🎉 Ciclo completo! Um novo ciclo começou.')}
  return fed;
}
function unfeedCycle(x,p){if(!x.cyc||!p)return;x.cyc.forEach(f=>{if(p.cycle.prog[f.id])p.cycle.prog[f.id]=Math.max(0,p.cycle.prog[f.id]-f.add)})}
function autoCycle(p,o){
  const w=id=>o.weights[id]??2;
  const subs=p.subjects.filter(s=>w(s.id)>0);const W=sum(subs,s=>w(s.id))||1;const total=o.hours*60;
  const qs=subs.map(s=>{const share=total*w(s.id)/W;const n=Math.max(1,Math.ceil(share/o.max));const each=Math.max(10,Math.round(share/n/10)*10);return {w:w(s.id),list:Array.from({length:n},()=>({id:uid(),sid:s.id,min:each}))}}).sort((a,b)=>b.w-a.w);
  const items=[];let any=true;while(any){any=false;qs.forEach(q=>{const x=q.list.shift();if(x){items.push(x);any=true}})}
  p.cycle={items,prog:{},done:p.cycle?.done||0};p.weeklyHours=o.hours;p.weights={...o.weights};p.maxSess=o.max;
}

/* ---------- streak ---------- */
function minByDay(ss=sess()){const m={};ss.forEach(x=>m[x.date]=(m[x.date]||0)+x.min);return m}
function streaks(by=minByDay()){
  const ok=d=>(by[d]||0)>=S.prefs.minDay;
  let cur=0,d=today();if(!ok(d))d=addDays(d,-1);while(ok(d)){cur++;d=addDays(d,-1)}
  const days=Object.keys(by).filter(ok).sort();let best=0,run=0,prev=null;
  days.forEach(x=>{run=(prev&&diffDays(x,prev)===1)?run+1:1;best=Math.max(best,run);prev=x});
  return {cur,best,total:days.length};
}

/* =========================================================
   CHARTS
   ========================================================= */
function niceMax(v){if(v<=0)return 1;const e=Math.pow(10,Math.floor(Math.log10(v)));const f=v/e;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e}
function bars(data,{h=180,axis=v=>v,tip=v=>v,color='var(--acc)'}={}){
  const W=640,L=40,T=10,B=24,ih=h-T-B;const mx=niceMax(Math.max(...data.map(d=>d.v),0)||1);const bw=(W-L)/Math.max(1,data.length);
  let g='';for(let k=0;k<=3;k++){const y=T+ih-ih*k/3;g+=`<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${L-8}" y="${y+3}" text-anchor="end">${axis(mx*k/3)}</text>`}
  const b=data.map((d,i)=>{const hh=d.v/mx*ih;const x=L+i*bw+bw*.2;return `<g><title>${esc(d.l)}: ${tip(d.v)}</title><rect x="${x}" y="${T+ih-hh}" width="${bw*.6}" height="${Math.max(0,hh)}" rx="5" fill="${d.c||color}"/>${data.length<=31?`<text x="${x+bw*.3}" y="${h-7}" text-anchor="middle">${esc(d.l)}</text>`:''}</g>`}).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${h}">${g}${b}</svg>`;
}
function line(data,{h=180,max=100,axis=v=>v+'%',color='var(--pri)'}={}){
  const W=640,L=40,T=12,B=24,ih=h-T-B,iw=W-L-16;const mx=max||niceMax(Math.max(...data.map(d=>d.v),1));
  let g='';for(let k=0;k<=4;k++){const y=T+ih-ih*k/4;g+=`<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${L-8}" y="${y+3}" text-anchor="end">${axis(Math.round(mx*k/4))}</text>`}
  const pts=data.map((d,i)=>[L+8+(data.length>1?iw*i/(data.length-1):iw/2),T+ih-d.v/mx*ih]);
  const path=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const area=pts.length?`${path} L${pts[pts.length-1][0]} ${T+ih} L${pts[0][0]} ${T+ih} Z`:'';
  const step=Math.ceil(data.length/12);
  return `<svg class="chart" viewBox="0 0 ${W} ${h}"><defs><linearGradient id="lg${h}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${g}<path d="${area}" fill="url(#lg${h})"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5"/>${pts.map((p,i)=>`<g><title>${esc(data[i].l)}: ${data[i].v}%</title><circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--card)" stroke="${color}" stroke-width="2"/></g>${i%step===0?`<text x="${p[0]}" y="${h-7}" text-anchor="middle">${esc(data[i].l)}</text>`:''}`).join('')}</svg>`;
}
function donut(data,size=176,th=24,center=''){
  const tot=sum(data,d=>d.v);const r=(size-th)/2,C=2*Math.PI*r,c=size/2;let off=0;
  const arcs=tot?data.filter(d=>d.v>0).map(d=>{const len=d.v/tot*C;const s=`<circle r="${r}" cx="${c}" cy="${c}" fill="none" stroke="${d.c}" stroke-width="${th}" stroke-dasharray="${Math.max(.1,len-(data.filter(x=>x.v>0).length>1?2:0))} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 ${c} ${c})"><title>${esc(d.n||'')}</title></circle>`;off+=len;return s}).join(''):'';
  return `<div style="position:relative;width:${size}px;height:${size}px;margin:0 auto"><svg width="${size}" height="${size}"><circle r="${r}" cx="${c}" cy="${c}" fill="none" stroke="var(--card2)" stroke-width="${th}"/>${arcs}</svg><div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:${th+6}px">${center}</div></div>`;
}
function ring(p,size=40,th=5,color='var(--acc)'){const r=(size-th)/2,C=2*Math.PI*r;return `<svg width="${size}" height="${size}" style="flex:none"><circle r="${r}" cx="${size/2}" cy="${size/2}" fill="none" stroke="var(--card2)" stroke-width="${th}"/><circle r="${r}" cx="${size/2}" cy="${size/2}" fill="none" stroke="${color}" stroke-width="${th}" stroke-linecap="round" stroke-dasharray="${C*Math.min(1,p/100)} ${C}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`}
const sIcon=s=>`<span class="sicon" style="background:${s?.color||'#888'}">${esc(initials(s?.name||'?'))}</span>`;
const pbar=(p,cls='')=>`<div class="bar ${cls}"><i style="width:${Math.min(100,p)}%"></i></div>`;
const perfChip=(ok,q)=>q?`<span class="chip ${pct(ok,q)>=70?'g':pct(ok,q)>=50?'y':'r'}">${pct(ok,q)}%</span>`:'<span class="mut">—</span>';
const empty=(t,s)=>`<div class="empty"><b>${t}</b>${s||''}</div>`;

/* =========================================================
   UI STATE
   ========================================================= */
const U={home:{so:0,wo:0,wm:'t',dn:'d'},ed:{q:'',sort:'nome',show:'todas',open:{},subOpen:{}},rv:{tab:'prog',sid:''},hi:{per:30,sid:'',cat:''},st:{per:30},cc:{q:'',area:''},mk:{open:null}};
let route='home',planMenu=false;

/* =========================================================
   VIEWS
   ========================================================= */
const V={};
const META={home:['Home','Bora manter o ritmo?'],planos:['Planos','Seus planos de estudo'],disciplinas:['Disciplinas','As disciplinas do plano ativo'],concursos:['Provas e Concursos','Escolha um modelo de conteúdo programático para começar'],edital:['Edital Verticalizado','Acompanhe seu progresso tópico a tópico'],planejamento:['Planejamento','Seu ciclo de estudos'],revisoes:['Revisões','Gerencie suas revisões programadas'],historico:['Histórico','Registros detalhados dos seus estudos'],estatisticas:['Estatísticas','Acompanhe sua evolução'],simulados:['Simulados','Registre provas e simulados por disciplina'],biblioteca:['Biblioteca','Guias de estudo e seus materiais'],conquistas:['Conquistas','Medalhas pela sua dedicação'],preferencias:['Preferências','Configure o Rumo do seu jeito']};

/* ---------------- HOME ---------------- */
V.home=()=>{
  const p=P(),ss=sess(),m0=today().slice(0,7),mon=ss.filter(x=>x.date.startsWith(m0));
  const q=sum(ss,qOf),ok=sum(ss,x=>x.ok),qm=sum(mon,qOf),okm=sum(mon,x=>x.ok);
  const L=leaves(),Ld=L.filter(l=>l.t.done),Lm=Ld.filter(l=>(l.t.doneAt||'').startsWith(m0));
  const H=U.home;
  return `
  <div class="grid g4">
    <div class="card kpi"><div class="ch"><h3>Tempo de estudo</h3><span class="grow"></span><span class="ic">${ic('clock')}</span></div><div class="big">${fmtMin(sum(ss,x=>x.min))}</div><div class="sub">Neste mês: <b>${fmtMin(sum(mon,x=>x.min))}</b></div></div>
    <div class="card kpi"><div class="ch"><h3>Desempenho</h3><span class="grow"></span><span class="ic">${ic('target')}</span></div><div class="big">${pct(ok,q)}%<small>(${q} questões)</small></div><div class="sub">Neste mês: <b>${pct(okm,qm)}%</b> (${qm} q)</div></div>
    <div class="card kpi"><div class="ch"><h3>Progresso no edital</h3><span class="grow"></span><span class="ic">${ic('list')}</span></div><div class="big">${pct(Ld.length,L.length)}%<small>(${Ld.length} de ${L.length})</small></div><div class="sub">Neste mês: <b>${Lm.length}</b> tópicos concluídos</div></div>
    <div class="card"><div class="quote">“${esc(S.prefs.quote)}”</div></div>
  </div>
  <div style="height:16px"></div>
  ${streakCard()}
  <div style="height:16px"></div>
  <div class="grid g-home">
    <div class="stack">${dayPlanCard()}${reviewsTodayCard()}${weekChartCard()}</div>
    <div class="stack">${examCard()}${goalsCard()}${remindersCard()}${timeDonutCard()}</div>
  </div>`;
};
function streakCard(){
  const by=minByDay(),H=U.home,end=addDays(today(),-H.so*30),start=addDays(end,-29),st=streaks(by);
  let cells='';for(let i=0;i<30;i++){const d=addDays(start,i),m=by[d]||0;cells+=`<span class="${m>=S.prefs.minDay?'ok':m>0?'part':''} ${d===today()?'td':''}" title="${fmtDY(d)} · ${fmtMin(m)}"></span>`}
  const msg=!st.total?`Nenhum dia de estudo ainda. Bastam <b style="color:var(--acc)">${S.prefs.minDay} minutos</b> para o dia contar.`:`${ic('flame','color:var(--yel);vertical-align:-4px')} Você está há <b>${st.cur} dia(s)</b> sem falhar! Seu recorde é de <b>${st.best} dia(s)</b>.`;
  return `<div class="card"><div class="ch"><h3>Constância nos estudos</h3><span class="grow"></span>
    <button class="iconbtn" style="width:28px;height:28px" data-a="so" data-x="1">${ic('left')}</button><span class="small mut">${fmtD(start)} – ${fmtD(end)}</span><button class="iconbtn" style="width:28px;height:28px" data-a="so" data-x="-1" ${H.so<=0?'disabled':''}>${ic('right')}</button></div>
    <div class="row" style="margin-bottom:12px"><span class="mut" style="flex:1;min-width:200px">${msg}</span><span class="grow"></span><a class="small" style="color:var(--acc);font-weight:700" href="#/estatisticas">Ver detalhes →</a></div>
    <div class="streak">${cells}</div></div>`;
}
function dayPlanCard(){
  const p=P(),st=cycleState(p),cp=pct(st.doneMin,st.total);
  let body;
  if(!st.items.length)body=empty('Seu ciclo está vazio',`<br><button class="btn b-acc" style="margin-top:12px" data-a="replan">${ic('cycle')} Montar ciclo automaticamente</button>`);
  else{
    const n=st.items.length,nx=st.items[st.cur],s=subj(nx.sid),tp=s&&suggestTopic(s);
    const ups=[];for(let k=1;k<n&&ups.length<3;k++){const it=st.items[(st.cur+k)%n];if(it.f<it.min)ups.push(it)}
    body=`${S.hint&&!leaves().some(l=>l.t.done)?`<div class="box row" style="margin-bottom:12px;background:var(--pri-soft);border-color:transparent">${ic('check','color:var(--pri)')}<div class="grow"><b>Já estudou parte do edital?</b><div class="small mut">Marque os assuntos que você já viu e o plano deixa de sugeri-los.</div></div><a class="btn b-gh b-sm" href="#/edital">Marcar no edital</a><button class="iconbtn" style="width:28px;height:28px" data-a="hideHint">${ic('x')}</button></div>`:''}
    <div class="next">${sIcon(s)}<div class="grow" style="position:relative;z-index:1"><span class="tag">PRÓXIMO</span><h4>${esc(s?.name)}</h4><div style="opacity:.85;font-size:12.5px">${tp?esc(tp.name):'A ser definido'} · ${ic('clock','width:13px;height:13px;vertical-align:-2px')} ${fmtMin(nx.min-nx.f)}${nx.f?` restantes de ${fmtMin(nx.min)}`:''}</div></div><button class="btn" data-a="startSubj" data-x="${nx.sid}">${ic('play')} Iniciar estudo</button></div>
    <div class="ch" style="margin:16px 0 4px"><h3>Próximos estudos</h3><span class="grow"></span><a class="small" style="color:var(--acc);font-weight:700" href="#/planejamento">Ver planejamento completo →</a></div>
    ${ups.map(it=>{const s=subj(it.sid);const t=s&&suggestTopic(s);return `<div class="li">${sIcon(s)}<div class="t"><b>${esc(s?.name)}</b><small>${t?esc(t.name):'A ser definido'}</small></div><span class="chip">${fmtMin(it.min-it.f)}</span><button class="iconbtn" data-a="startSubj" data-x="${it.sid}" title="Iniciar">${ic('play')}</button></div>`}).join('')||'<div class="empty">Este é o último estudo do ciclo!</div>'}`;
  }
  return `<div class="card"><div class="ch"><h3>Planejamento do dia</h3><span class="small mut" style="text-transform:capitalize">· ${fmtDL(today())}</span><span class="grow"></span>${ring(cp,34,4)}<span class="small"><b>${cp}%</b> <span class="mut">do ciclo</span></span></div>${body}</div>`;
}
function revItem(r,actions=true){
  const s=subj(r.sid),t=findTopic(s,r.tid),late=r.status==='prog'&&r.date<today();
  return `<div class="li">${sIcon(s)}<div class="t"><b>${esc(s?.name||'Disciplina removida')}</b><small>${esc(t?.name||'—')} · revisão de ${r.days} dia(s) · ${fmtD(r.date)} ${late?`<span class="chip r">${-diffDays(r.date,today())}d atrasada</span>`:''}</small></div>
  ${actions?(r.status==='prog'?`<button class="btn b-gh b-sm" data-a="revStudy" data-x="${r.id}">${ic('play')} Revisar</button><button class="iconbtn" title="Concluir" data-a="revDone" data-x="${r.id}">${ic('check')}</button><button class="iconbtn" title="Ignorar" data-a="revIgn" data-x="${r.id}">${ic('x')}</button>`:`<button class="btn b-gh b-sm" data-a="revReopen" data-x="${r.id}">Reabrir</button>`):''}</div>`;
}
function reviewsTodayCard(){
  const due=S.reviews.filter(r=>r.plan===P().id&&r.status==='prog'&&r.date<=today()).sort((a,b)=>a.date.localeCompare(b.date));
  return `<div class="card"><div class="ch"><h3>Revisões do dia</h3><span class="chip ${due.length?'r':'g'}">${due.length||'Sem revisões'}</span><span class="grow"></span><a class="small" style="color:var(--acc);font-weight:700" href="#/revisoes">Ver todas →</a></div>
  ${due.slice(0,5).map(r=>revItem(r)).join('')||empty('Tudo em dia!','Você não tem revisões para hoje.')}${due.length>5?`<div class="small mut" style="padding-top:8px">+${due.length-5} revisões</div>`:''}</div>`;
}
function weekChartCard(){
  const H=U.home,ws=addDays(weekStart(today()),H.wo*7),ss=sess();
  const data=Array.from({length:7},(_,i)=>{const d=addDays(ws,i),xs=ss.filter(x=>x.date===d);return {l:WD[(i+1)%7].toUpperCase(),v:H.wm==='t'?sum(xs,x=>x.min):sum(xs,qOf)}});
  const tot=sum(data,d=>d.v);
  return `<div class="card"><div class="ch"><h3>Estudo semanal</h3><span class="grow"></span><div class="seg"><button class="${H.wm==='t'?'on':''}" data-a="wm" data-x="t">Tempo</button><button class="${H.wm==='q'?'on':''}" data-a="wm" data-x="q">Questões</button></div>
  <button class="iconbtn" style="width:28px;height:28px" data-a="wo" data-x="-1">${ic('left')}</button><span class="small mut">${fmtD(ws)} – ${fmtD(addDays(ws,6))}</span><button class="iconbtn" style="width:28px;height:28px" data-a="wo" data-x="1" ${H.wo>=0?'disabled':''}>${ic('right')}</button></div>
  ${bars(data,H.wm==='t'?{axis:v=>fmtH(v),tip:fmtMin}:{axis:v=>Math.round(v),color:'var(--pri)'})}
  <div class="row small" style="margin-top:6px"><span class="mut">Total ${H.wm==='t'?'estudado':'de questões'}</span><b>${H.wm==='t'?fmtMin(tot):tot}</b></div></div>`;
}
function examCard(){const e=P().exam,dl=diffDays(e.date,today());
  return `<div class="card row" style="flex-wrap:nowrap;gap:16px"><div class="grow" style="min-width:0"><div class="small mut" style="font-weight:700;letter-spacing:.06em">PROVA</div><div style="font-weight:800;font-size:16px;line-height:1.25;margin:3px 0">${esc(e.name)}</div><div class="small mut" style="text-transform:capitalize">${fmtDL(e.date)} de ${e.date.slice(0,4)}</div></div>
  <div style="text-align:center;border-left:1px solid var(--line);padding-left:16px"><div class="small mut">${dl>=0?'Faltam':'Foi há'}</div><div style="font-size:34px;font-weight:800;color:var(--acc);line-height:1">${Math.abs(dl)}</div><div class="small mut">dias</div></div><button class="iconbtn" data-a="editExam" title="Editar prova">${ic('gear')}</button></div>`}
function weekGoal(){const p=P(),goalMin=cycleState(p).total||p.weeklyHours*60;const ss=sess();const hrs=sum(ss,x=>x.min)/60,q=sum(ss,qOf);const qph=q>20&&hrs>2?Math.round(q/hrs):S.prefs.qph;return {goalMin,qph,goalQ:Math.round(goalMin/60*qph)}}
function goalsCard(){
  const g=weekGoal(),ws=weekStart(today()),ss=sess(),wk=ss.filter(x=>x.date>=ws&&x.date<=addDays(ws,6)),wm=sum(wk,x=>x.min),wq=sum(wk,qOf);
  const weeks=[];for(let k=4;k>=0;k--){const a=addDays(ws,-7*k),b=addDays(a,6);const m=sum(ss.filter(x=>x.date>=a&&x.date<=b),x=>x.min);const p=pct(m,g.goalMin);weeks.push(`<div class="${k===0?'cur':''}"><b class="${p>=100?'ok':k?'no':''}">${p}%</b>${fmtD(a)}</div>`)}
  return `<div class="card"><div class="ch"><h3>Metas semanais</h3><span class="grow"></span><a class="iconbtn" href="#/planejamento" title="Ajustar">${ic('gear')}</a></div>
  <div class="row small" style="margin-bottom:6px"><b>Horas de estudo</b><span class="grow"></span><span class="mut"><b style="color:var(--ink)">${fmtMin(wm)}</b> / ${fmtMin(g.goalMin)}</span><b>${pct(wm,g.goalMin)}%</b></div>${pbar(pct(wm,g.goalMin))}
  <div class="row small" style="margin:14px 0 6px"><b>Questões resolvidas</b><span class="grow"></span><span class="mut"><b style="color:var(--ink)">${wq}</b> / ${g.goalQ} esperadas</span><b>${pct(wq,g.goalQ)}%</b></div>${pbar(pct(wq,g.goalQ),'p')}
  <div class="small mut" style="margin:10px 0 14px">Meta baseada no seu ciclo e na sua média: <b style="color:var(--acc)">${g.qph} questões/hora</b></div>
  <div class="small mut" style="font-weight:700;margin-bottom:8px">SUAS ÚLTIMAS SEMANAS</div><div class="weeks">${weeks.join('')}</div></div>`;
}
function remindersCard(){
  return `<div class="card"><div class="ch"><h3>Lembretes</h3></div>
  ${S.reminders.map(r=>`<div class="li"><input type="checkbox" data-c="remTog" data-x="${r.id}" ${r.done?'checked':''}><div class="t" style="${r.done?'text-decoration:line-through;opacity:.55':''}">${esc(r.text)}</div><button class="iconbtn" data-a="remDel" data-x="${r.id}">${ic('trash')}</button></div>`).join('')}
  <div class="row" style="margin-top:10px;flex-wrap:nowrap"><input class="in" id="remIn" placeholder="Novo lembrete…" data-enter="remAdd"><button class="btn b-gh" data-a="remAdd">${ic('plus')}</button></div></div>`;
}
function timeDonutCard(){
  const H=U.home,ss=sess(),t=today();const f={d:x=>x.date===t,w:x=>x.date>=weekStart(t),m:x=>x.date.startsWith(t.slice(0,7)),t:()=>true}[H.dn];
  const xs=ss.filter(f);const data=P().subjects.map(s=>({c:s.color,n:s.name,v:sum(xs.filter(x=>x.sid===s.id),x=>x.min)})).filter(d=>d.v).sort((a,b)=>b.v-a.v);const tot=sum(data,d=>d.v);
  return `<div class="card"><div class="ch"><h3>Tempo de estudo</h3><span class="grow"></span><div class="seg">${[['d','Hoje'],['w','Semana'],['m','Mês'],['t','Total']].map(([k,l])=>`<button class="${H.dn===k?'on':''}" data-a="dn" data-x="${k}">${l}</button>`).join('')}</div></div>
  ${tot?donut(data,180,26,`<div><b style="font-size:20px">${fmtMin(tot)}</b><div class="small mut">estudados</div></div>`)+`<div class="legend">${data.slice(0,7).map(d=>`<div><span class="dot" style="background:${d.c}"></span>${esc(d.n)}<b>${fmtMin(d.v)}</b></div>`).join('')}</div>`:empty('Nenhum tempo registrado no período.','Que tal começar agora?')}</div>`;
}

/* ---------------- PLANOS ---------------- */
V.planos=()=>`<div class="row" style="margin-bottom:16px"><span class="grow"></span><a class="btn b-acc" href="#/concursos">${ic('plus')} Novo plano</a></div>
<div class="grid g3">${S.plans.map(p=>{const L=leaves(p),d=L.filter(l=>l.t.done).length,on=p.id===S.active,mins=sum(S.sessions.filter(x=>x.plan===p.id),x=>x.min);
 return `<div class="card" style="${on?'border-color:var(--acc)':''}"><div class="row" style="flex-wrap:nowrap"><span class="sicon" style="background:var(--pri-soft);color:var(--pri)">${esc(initials(p.name))}</span><div class="grow" style="min-width:0"><b style="display:block">${esc(p.name)}</b><span class="small mut">Criado em ${fmtDY(p.created)}</span></div>${on?'<span class="chip g">ATIVO</span>':''}</div>
 <div class="grid g3" style="margin:16px 0;gap:8px;text-align:center"><div><b>${p.subjects.length}</b><div class="small mut">disciplinas</div></div><div><b>${L.length}</b><div class="small mut">tópicos</div></div><div><b>${fmtH(mins)}</b><div class="small mut">estudadas</div></div></div>
 <div class="row small" style="margin-bottom:6px"><span class="mut">Avanço no edital</span><span class="grow"></span><b>${pct(d,L.length)}%</b></div>${pbar(pct(d,L.length))}
 <div class="small mut" style="margin-top:12px">${ic('target','width:14px;height:14px;vertical-align:-2px')} ${esc(p.exam.name)} · ${fmtDY(p.exam.date)}</div>
 <div class="row" style="margin-top:14px">${on?'':`<button class="btn b-acc b-sm" data-a="planAct" data-x="${p.id}">Ativar</button>`}<button class="btn b-gh b-sm" data-a="planRen" data-x="${p.id}">${ic('edit')} Renomear</button><span class="grow"></span>${S.plans.length>1?`<button class="btn b-red b-sm" data-a="planDel" data-x="${p.id}">${ic('trash')}</button>`:''}</div></div>`}).join('')}</div>`;

/* ---------------- DISCIPLINAS ---------------- */
function subjStats(s,xs=sess()){const my=xs.filter(x=>x.sid===s.id);const L=subjLeaves(s);return {min:sum(my,x=>x.min),q:sum(my,qOf),ok:sum(my,x=>x.ok),lt:L.length,ld:L.filter(l=>l.t.done).length,n:my.length}}
V.disciplinas=()=>{const p=P(),L=leaves(p),ss=sess(),q=sum(ss,qOf);
 return `<div class="card" style="margin-bottom:16px"><div class="row" style="gap:24px"><div class="row" style="flex-wrap:nowrap"><span class="sicon" style="width:46px;height:46px;background:var(--pri-soft);color:var(--pri)">${esc(initials(p.name))}</span><div><span class="chip g">ATIVO</span><div style="font-weight:800;font-size:17px">${esc(p.name)}</div><div class="small mut">Criado em ${fmtDY(p.created)} · ${p.subjects.length} disciplinas · ${L.length} tópicos</div></div></div><span class="grow"></span>
 ${[['Avanço no edital',pct(L.filter(l=>l.t.done).length,L.length)+'%'],['Horas de estudo',fmtMin(sum(ss,x=>x.min))],['Questões',q||'—'],['Desempenho',q?pct(sum(ss,x=>x.ok),q)+'%':'—']].map(([a,b])=>`<div><div class="small mut" style="font-weight:700">${a.toUpperCase()}</div><div style="font-size:20px;font-weight:800">${b}</div></div>`).join('')}</div></div>
 <div class="card"><div class="ch"><h3>Disciplinas do plano</h3><span class="grow"></span><button class="btn b-acc b-sm" data-a="subjNew">${ic('plus')} Nova disciplina</button></div>
 <div style="overflow:auto"><table><thead><tr><th>Disciplina</th><th style="width:220px">Avanço no edital</th><th class="num">Horas</th><th class="num">Questões</th><th class="num">Desempenho</th><th></th></tr></thead><tbody>
 ${p.subjects.map(s=>{const t=subjStats(s,ss);return `<tr><td><a href="#/edital" data-a="openSubj" data-x="${s.id}" class="row" style="flex-wrap:nowrap">${sIcon(s)}<b>${esc(s.name)}</b></a></td><td><div class="row" style="flex-wrap:nowrap"><div class="grow">${pbar(pct(t.ld,t.lt))}</div><span class="small"><b>${pct(t.ld,t.lt)}%</b> <span class="mut">${t.ld}/${t.lt}</span></span></div></td><td class="num">${t.min?fmtMin(t.min):'—'}</td><td class="num">${t.q||'—'}</td><td class="num">${perfChip(t.ok,t.q)}</td><td class="num" style="white-space:nowrap"><button class="iconbtn" data-a="subjEdit" data-x="${s.id}">${ic('edit')}</button><button class="iconbtn" data-a="subjDel" data-x="${s.id}">${ic('trash')}</button></td></tr>`}).join('')}
 </tbody></table></div>${p.subjects.length?'':empty('Nenhuma disciplina','Adicione disciplinas ou crie um plano a partir de um modelo.')}</div>`;
};

/* ---------------- CONCURSOS (modelos) ---------------- */
V.concursos=()=>{const c=U.cc,areas=[...new Set(RUMO_TEMPLATES.map(t=>t.area))];
 const list=RUMO_TEMPLATES.filter(t=>(!c.area||t.area===c.area)&&(!c.q||t.name.toLowerCase().includes(c.q.toLowerCase())));
 return `<div class="row" style="margin-bottom:16px"><div class="row grow" style="flex-wrap:nowrap;max-width:420px;position:relative"><span style="position:absolute;left:12px;color:var(--mut)">${ic('search')}</span><input class="in" style="padding-left:38px" placeholder="Buscar modelo…" value="${esc(c.q)}" data-i="ccq"></div>
 <div class="seg"><button class="${!c.area?'on':''}" data-a="ccArea" data-x="">Todos</button>${areas.map(a=>`<button class="${c.area===a?'on':''}" data-a="ccArea" data-x="${a}">${a}</button>`).join('')}</div></div>
 <div class="grid g3">
  <div class="card tpl" style="border-style:dashed;justify-content:center;text-align:center;align-items:center"><span class="ic" style="width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:var(--pri-soft);color:var(--pri)">${ic('plus')}</span><b>Não encontrou seu edital?</b><span class="small mut">Crie um plano em branco ou cole o conteúdo programático.</span><button class="btn b-pri b-sm" data-a="planNew" data-x="">Criar plano personalizado</button></div>
  ${list.map(t=>{const ns=Object.keys(t.subjects).length,nt=Object.values(t.subjects).reduce((a,ts)=>a+ts.reduce((b,x)=>b+(Array.isArray(x)?x[1].length:1),0),0);return `<div class="card tpl">${t.tag?`<span class="chip y">${ic('flame','width:12px;height:12px')} ${t.tag}</span>`:`<span class="chip">${t.area}</span>`}<b style="font-size:15px">${esc(t.name)}</b><span class="small mut">${ns} disciplinas · ${nt} tópicos</span><div class="small mut">${Object.keys(t.subjects).slice(0,4).map(esc).join(' · ')}${ns>4?'…':''}</div><button class="btn b-acc b-sm" data-a="planNew" data-x="${t.id}">Usar este modelo</button></div>`}).join('')}
 </div>`;
};

/* ---------------- EDITAL ---------------- */
function topicStats(t,ss){const ids=topicIds(t);const my=ss.filter(x=>ids.includes(x.tid));return {q:sum(my,qOf),ok:sum(my,x=>x.ok),last:my.map(x=>x.date).sort().pop(),n:my.length}}
V.edital=()=>{
  const p=P(),E=U.ed,ss=sess(),L=leaves(p),Ld=L.filter(l=>l.t.done).length;
  let subs=p.subjects.filter(s=>!E.q||s.name.toLowerCase().includes(E.q.toLowerCase())||s.topics.some(t=>t.name.toLowerCase().includes(E.q.toLowerCase())));
  const prog=s=>{const l=subjLeaves(s);return pct(l.filter(x=>x.t.done).length,l.length)};
  if(E.sort==='prog')subs=[...subs].sort((a,b)=>prog(b)-prog(a));else if(E.sort==='perf')subs=[...subs].sort((a,b)=>{const x=subjStats(a,ss),y=subjStats(b,ss);return pct(x.ok,x.q)-pct(y.ok,y.q)});else subs=[...subs].sort((a,b)=>a.name.localeCompare(b.name));
  return `<div class="card" style="margin-bottom:16px"><div class="row"><div><div class="small mut" style="font-weight:800;letter-spacing:.06em">PROGRESSO NO EDITAL</div><div style="margin-top:4px"><b>${Ld}</b> de <b>${L.length}</b> tópicos concluídos em ${p.subjects.length} disciplinas</div></div><span class="grow"></span><div style="width:min(300px,100%)"><div style="text-align:right;font-size:24px;font-weight:800">${pct(Ld,L.length)}%</div>${pbar(pct(Ld,L.length))}</div></div></div>
  <div class="row" style="margin-bottom:14px;align-items:flex-end">
    <label class="f" style="width:260px"><span>Buscar</span><input class="in" placeholder="Disciplina ou tópico…" value="${esc(E.q)}" data-i="edq"></label>
    <label class="f"><span>Ordenar por</span><select class="in" data-c="edSort"><option value="nome" ${E.sort==='nome'?'selected':''}>Nome</option><option value="prog" ${E.sort==='prog'?'selected':''}>Progresso</option><option value="perf" ${E.sort==='perf'?'selected':''}>Pior desempenho</option></select></label>
    <label class="f"><span>Mostrar</span><select class="in" data-c="edShow"><option value="todas">Todos os tópicos</option><option value="pend" ${E.show==='pend'?'selected':''}>Pendentes</option><option value="done" ${E.show==='done'?'selected':''}>Concluídos</option></select></label>
    <span class="grow"></span><button class="btn b-gh b-sm" data-a="edAll">${Object.values(E.open).some(Boolean)?'Recolher todas':'Expandir todas'}</button><button class="btn b-acc b-sm" data-a="subjNew">${ic('plus')} Disciplina</button></div>
  ${subs.map(s=>{const o=E.open[s.id]||(E.q&&s.topics.some(t=>t.name.toLowerCase().includes(E.q.toLowerCase())));const pr=prog(s);
    let ts=s.topics.map((t,i)=>({t,i}));if(E.show==='pend')ts=ts.filter(x=>!x.t.done);if(E.show==='done')ts=ts.filter(x=>x.t.done||x.t.subs.some(u=>u.done));
    return `<div class="acc"><div class="hd" data-a="edTog" data-x="${s.id}">${sIcon(s)}<b class="grow">${esc(s.name)}</b><span class="small mut">${subjLeaves(s).filter(l=>l.t.done).length}/${subjLeaves(s).length}</span><div style="width:140px">${pbar(pr)}</div><b style="width:42px;text-align:right">${pr}%</b><button class="iconbtn" data-a="subjEdit" data-x="${s.id}">${ic('edit')}</button>${ic(o?'up':'down')}</div>
    ${o?`<div class="bd"><div class="trow h"><span></span><span>#</span><span>Tópico</span><span class="hm">Questões</span><span class="hm">Último estudo</span><span class="hm">Estudos</span><span></span></div>
      ${ts.map(({t,i})=>{const st=topicStats(t,ss),so=U.ed.subOpen[t.id];return `<div class="trow"><input type="checkbox" data-c="topTog" data-x="${s.id}|${t.id}" ${t.done?'checked':''}><span class="mut">${i+1}</span><div><span class="nm ${t.done?'done':''}">${esc(t.name)}</span>${t.subs.length?` <button class="chip" data-a="subTog" data-x="${t.id}">${t.subs.filter(u=>u.done).length}/${t.subs.length} subtópicos ${ic(so?'up':'down','width:12px;height:12px')}</button>`:''}</div><span class="hm">${st.q?`${st.ok}/${st.q} ${perfChip(st.ok,st.q)}`:'<span class="mut">—</span>'}</span><span class="hm ${st.last?'':'mut'}">${st.last?fmtDY(st.last):'—'}</span><span class="hm ${st.n?'':'mut'}">${st.n||'—'}</span><span style="text-align:right;white-space:nowrap"><button class="iconbtn" style="width:30px;height:30px" title="Estudar" data-a="studyTopic" data-x="${s.id}|${t.id}">${ic('play')}</button><button class="iconbtn" style="width:30px;height:30px" title="Excluir" data-a="topDel" data-x="${s.id}|${t.id}">${ic('trash')}</button></span></div>
        ${so?t.subs.map((u,j)=>{const su=topicStats(u,ss);return `<div class="trow sub"><input type="checkbox" data-c="topTog" data-x="${s.id}|${u.id}" ${u.done?'checked':''}><span class="mut">${i+1}.${j+1}</span><span class="nm ${u.done?'done':''}">${esc(u.name)}</span><span class="hm">${su.q?`${su.ok}/${su.q}`:'<span class="mut">—</span>'}</span><span class="hm mut">${su.last?fmtDY(su.last):'—'}</span><span class="hm mut">${su.n||'—'}</span><span style="text-align:right"><button class="iconbtn" style="width:30px;height:30px" data-a="topDel" data-x="${s.id}|${u.id}">${ic('trash')}</button></span></div>`}).join('')+`<div class="trow sub"><span></span><span></span><div class="row" style="flex-wrap:nowrap"><input class="in" style="padding:6px 9px" placeholder="Novo subtópico" id="ns-${t.id}" data-enter="subAdd" data-x="${s.id}|${t.id}"><button class="btn b-gh b-sm" data-a="subAdd" data-x="${s.id}|${t.id}">${ic('plus')}</button></div></div>`:''}`}).join('')||'<div class="empty">Nenhum tópico neste filtro.</div>'}
      <div class="row" style="padding:12px 16px;flex-wrap:nowrap"><input class="in" placeholder="Novo tópico…" id="nt-${s.id}" data-enter="topAdd" data-x="${s.id}"><button class="btn b-gh b-sm" data-a="topAdd" data-x="${s.id}">${ic('plus')} Tópico</button><button class="btn b-gh b-sm" data-a="topImport" data-x="${s.id}">Colar lista</button></div></div>`:''}</div>`}).join('')||empty('Nenhuma disciplina encontrada')}`;
};

/* ---------------- PLANEJAMENTO ---------------- */
V.planejamento=()=>{
  const p=P(),st=cycleState(p),n=st.items.length,cp=pct(st.doneMin,st.total);
  const per={};st.items.forEach(i=>{per[i.sid]=per[i.sid]||{n:0,min:0,f:0};per[i.sid].n++;per[i.sid].min+=i.min;per[i.sid].f+=i.f});
  const dist=Object.entries(per).map(([sid,v])=>({s:subj(sid),...v})).filter(x=>x.s).sort((a,b)=>b.min-a.min);
  const order=st.cur<0?st.items.map((x,i)=>i):Array.from({length:n},(_,k)=>(st.cur+k)%n);
  const nx=st.cur>=0?st.items[st.cur]:null,ns=nx&&subj(nx.sid);
  return `<div class="grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)">
  <div class="stack">
    <div class="grid g3">
      <div class="card kpi"><div class="ch"><h3>Ciclos completos</h3><span class="grow"></span><span class="ic">${ic('cycle')}</span></div><div class="big">${p.cycle.done}</div><div class="sub">desde o início do planejamento</div></div>
      <div class="card kpi"><div class="ch"><h3>Progresso do ciclo</h3></div><div class="big">${cp}%</div><div style="margin:8px 0 4px">${pbar(cp)}</div><div class="sub">${fmtMin(st.doneMin)} de ${fmtMin(st.total)}</div></div>
      <div class="card kpi"><div class="ch"><h3>Carga semanal</h3></div><div class="big">${fmtMin(st.total)}</div><div class="sub">${n} sessões · máx. ${p.maxSess||90}min cada</div></div>
    </div>
    <div class="card"><div class="ch"><h3>Sequência dos estudos</h3><span class="grow"></span><button class="btn b-gh b-sm" data-a="cycEdit">${ic('edit')} Editar ciclo</button><button class="btn b-gh b-sm" data-a="replan">${ic('cycle')} Replanejar</button><button class="btn b-gh b-sm" data-a="cycReset" title="Zerar progresso do ciclo atual">Zerar</button></div>
    ${nx?`<div class="next" style="margin-bottom:14px">${sIcon(ns)}<div class="grow" style="position:relative;z-index:1"><span class="tag">PRÓXIMO</span><h4>${esc(ns?.name)}</h4><div style="opacity:.85;font-size:12.5px">${esc(suggestTopic(ns)?.name||'A ser definido')} · ${fmtMin(nx.min-nx.f)}</div></div><button class="btn" data-a="startSubj" data-x="${nx.sid}">${ic('play')} Iniciar estudo</button><button class="btn" style="background:#fff3;color:#fff" title="Pular (marca como feito)" data-a="cycSkip" data-x="${nx.id}">${ic('skip')}</button></div>`:''}
    ${n?order.map((idx,k)=>{const it=st.items[idx],s=subj(it.sid),dn=it.f>=it.min;return `<div class="citem ${dn?'dn':''}"><span class="mut small" style="width:22px">${idx+1}</span>${sIcon(s)}<div class="grow" style="min-width:0"><b>${esc(s?.name)}</b><div class="small mut">${dn?'Concluído':esc(suggestTopic(s)?.name||'A ser definido')}</div></div><div class="pb">${pbar(pct(it.f,it.min))}</div><span class="chip ${dn?'g':''}" style="width:86px;justify-content:center">${dn?ic('check','width:12px;height:12px'):''}${fmtMin(it.min)}</span>${dn||k===0?'<span style="width:38px"></span>':`<button class="iconbtn" data-a="startSubj" data-x="${it.sid}">${ic('play')}</button>`}</div>`}).join(''):empty('Ciclo vazio','Clique em Replanejar para montar automaticamente.')}
    </div>
  </div>
  <div class="card"><div class="ch"><h3>Distribuição do ciclo</h3></div>
    ${donut(dist.map(d=>({c:d.s.color,v:d.min,n:d.s.name})),230,34,`<div><b style="font-size:24px">${cp}%</b><div class="small mut">${fmtMin(st.doneMin)} / ${fmtMin(st.total)}</div></div>`)}
    <div class="legend" style="margin-top:18px">${dist.map(d=>`<div><span class="dot" style="background:${d.s.color}"></span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(d.s.name)}</span>${d.n>1?`<span class="chip">${d.n}×</span>`:''}<b>${fmtMin(d.f)} / ${fmtMin(d.min)}</b></div>`).join('')}</div>
  </div></div>`;
};

/* ---------------- REVISÕES ---------------- */
V.revisoes=()=>{
  const R=U.rv,t=today(),all=S.reviews.filter(r=>r.plan===P().id&&(!R.sid||r.sid===R.sid));
  const g={prog:all.filter(r=>r.status==='prog'&&r.date>=t),late:all.filter(r=>r.status==='prog'&&r.date<t),ign:all.filter(r=>r.status==='ign'),done:all.filter(r=>r.status==='done')};
  const list=[...g[R.tab]].sort((a,b)=>R.tab==='done'||R.tab==='ign'?b.date.localeCompare(a.date):a.date.localeCompare(b.date));
  let html='',last='';list.slice(0,200).forEach(r=>{if(r.date!==last){last=r.date;html+=`<div class="day-h" style="text-transform:capitalize">${r.date===t?'Hoje':fmtDL(r.date)}<span>${fmtDY(r.date)}</span></div>`}html+=`<div class="card" style="padding:4px 14px;margin-bottom:8px">${revItem(r)}</div>`});
  return `<div class="row" style="margin-bottom:4px"><div class="tabs grow" style="margin-bottom:0">${[['prog','Programadas'],['late','Atrasadas'],['ign','Ignoradas'],['done','Concluídas']].map(([k,l])=>`<button class="${R.tab===k?'on':''}" data-a="rvTab" data-x="${k}">${l}<span class="n">${g[k].length}</span></button>`).join('')}</div>
  <select class="in" style="width:220px" data-c="rvSid"><option value="">Todas as disciplinas</option>${P().subjects.map(s=>`<option value="${s.id}" ${R.sid===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select></div>
  ${html||`<div class="card" style="margin-top:16px">${empty({prog:'Nenhuma revisão programada',late:'Nenhuma revisão atrasada 🎉',ign:'Nenhuma revisão ignorada',done:'Nenhuma revisão concluída ainda'}[R.tab],R.tab==='prog'?'Ao registrar um estudo com revisões programadas, elas aparecem aqui na data prevista.':'')}</div>`}`;
};

/* ---------------- HISTÓRICO ---------------- */
function inPeriod(per){const t=today();return x=>per===0||x.date>=addDays(t,-(per-1))}
V.historico=()=>{
  const F=U.hi,xs=sess().filter(inPeriod(F.per)).filter(x=>(!F.sid||x.sid===F.sid)&&(!F.cat||x.cat===F.cat)).sort((a,b)=>b.date.localeCompare(a.date)||b.created-a.created);
  const q=sum(xs,qOf),ok=sum(xs,x=>x.ok),pg=sum(xs,pagesOf),mins=sum(xs,x=>x.min),L=leaves(),Ld=L.filter(l=>l.t.done).length;
  let html='',last='';xs.forEach(x=>{if(x.date!==last){last=x.date;const dm=sum(xs.filter(y=>y.date===x.date),y=>y.min);html+=`<div class="day-h" style="text-transform:capitalize">${fmtDL(x.date)}<span>${fmtDY(x.date)} · ${fmtMin(dm)}</span></div>`}
    const s=subj(x.sid),t=findTopic(s,x.tid);
    html+=`<div class="rec">${sIcon(s)}<div style="min-width:0"><b>${esc(s?.name||'Disciplina removida')}</b> <span class="mut">· ${esc(t?.name||'Sem tópico')}</span>
      <div class="meta"><span class="chip p">${esc(x.cat)}</span><span class="chip">${ic('clock','width:12px;height:12px')} ${fmtMin(x.min)}</span>${qOf(x)?`<span class="chip ${pct(x.ok,qOf(x))>=70?'g':'r'}">${x.ok}/${qOf(x)} questões · ${pct(x.ok,qOf(x))}%</span>`:''}${pagesOf(x)?`<span class="chip">${pagesOf(x)} páginas</span>`:''}${videoOf(x)?`<span class="chip">▶ ${esc(x.vt||'Videoaula')} · ${fmtMin(videoOf(x))}</span>`:''}${x.material?`<span class="chip">${ic('book','width:12px;height:12px')} ${esc(x.material)}</span>`:''}</div>
      ${x.comment?`<div class="small mut" style="margin-top:6px">“${esc(x.comment)}”</div>`:''}</div>
      <div style="white-space:nowrap"><button class="iconbtn" data-a="sesEdit" data-x="${x.id}">${ic('edit')}</button><button class="iconbtn" data-a="sesDel" data-x="${x.id}">${ic('trash')}</button></div></div>`});
  return `<div class="grid g4">
    <div class="card kpi"><div class="ch"><h3>Tempo de estudo</h3></div><div class="big">${fmtMin(mins)}</div><div class="sub">${xs.length} registros</div></div>
    <div class="card kpi"><div class="ch"><h3>Desempenho</h3></div><div class="big">${pct(ok,q)}%<small>(${q} questões)</small></div><div class="sub"><b style="color:var(--acc)">${ok} certas</b> · <b style="color:var(--red)">${q-ok} erradas</b></div></div>
    <div class="card kpi"><div class="ch"><h3>Progresso no edital</h3></div><div class="big">${pct(Ld,L.length)}%<small>(${Ld} de ${L.length})</small></div><div class="sub">${L.length-Ld} tópicos pendentes</div></div>
    <div class="card kpi"><div class="ch"><h3>Páginas lidas</h3></div><div class="big">${pg}<small>(${mins?(pg/(mins/60)).toFixed(1).replace('.',','):'0,0'} por hora)</small></div><div class="sub">no período filtrado</div></div></div>
  <div class="row" style="margin:18px 0 0">${periodSeg('hiPer',F.per)}<span class="grow"></span>
    <select class="in" style="width:220px" data-c="hiSid"><option value="">Todas as disciplinas</option>${P().subjects.map(s=>`<option value="${s.id}" ${F.sid===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>
    <select class="in" style="width:180px" data-c="hiCat"><option value="">Todas as categorias</option>${S.categories.map(c=>`<option ${F.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
  ${html||`<div class="card" style="margin-top:16px">${empty('Nenhum registro no período','Use <b style="display:inline;color:var(--acc)">Adicionar estudo</b> no topo da página. Cada registro aparece aqui agrupado por dia.')}</div>`}`;
};
const periodSeg=(a,v)=>`<div class="seg">${[[7,'7 dias'],[30,'30 dias'],[90,'90 dias'],[0,'Desde o início']].map(([k,l])=>`<button class="${v===k?'on':''}" data-a="${a}" data-x="${k}">${l}</button>`).join('')}</div>`;

/* ---------------- ESTATÍSTICAS ---------------- */
V.estatisticas=()=>{
  const per=U.st.per,t=today(),all=sess(),xs=all.filter(inPeriod(per));
  const first=per?addDays(t,-(per-1)):(all.map(x=>x.date).sort()[0]||t);const nDays=diffDays(t,first)+1;
  const by=minByDay(xs);const studied=Object.keys(by).filter(d=>by[d]>=S.prefs.minDay).length;
  const q=sum(xs,qOf),ok=sum(xs,x=>x.ok),mins=sum(xs,x=>x.min),pg=sum(xs,pagesOf),vid=sum(xs,videoOf);
  const L=leaves(),Ld=L.filter(l=>l.t.done),Lp=Ld.filter(l=>l.t.doneAt&&l.t.doneAt>=first);
  // séries diárias (ou semanais se período longo)
  const weekly=nDays>62;const buckets=[];
  if(weekly){let w=weekStart(first);while(w<=t){buckets.push({a:w,b:addDays(w,6),l:fmtD(w)});w=addDays(w,7)}}else for(let i=0;i<nDays;i++){const d=addDays(first,i);buckets.push({a:d,b:d,l:fmtD(d).slice(0,2)})}
  const inB=b=>xs.filter(x=>x.date>=b.a&&x.date<=b.b);
  const hrs=buckets.map(b=>({l:b.l,v:sum(inB(b),x=>x.min)})),qs=buckets.map(b=>({l:b.l,v:sum(inB(b),qOf)})),perf=buckets.map(b=>{const y=inB(b);return {l:b.l,v:pct(sum(y,x=>x.ok),sum(y,qOf)),q:sum(y,qOf)}}).filter(d=>d.q);
  const subs=P().subjects.map(s=>({s,...subjStats(s,xs)}));
  const rhythm=[1,2,3,4,5,6,0].map(w=>{const d=xs.filter(x=>D(x.date).getDay()===w);return {l:WD[w].toUpperCase(),v:sum(d,x=>x.min)}});
  const cats={};xs.forEach(x=>cats[x.cat]=(cats[x.cat]||0)+x.min);const catData=Object.entries(cats).map(([n,v],i)=>({n,v,c:COLORS[(i*3)%COLORS.length]})).sort((a,b)=>b.v-a.v);
  const tps=[];P().subjects.forEach(s=>s.topics.forEach(tp=>{const st=topicStats(tp,xs);if(st.q)tps.push({s,t:tp,...st})}));tps.sort((a,b)=>pct(a.ok,a.q)-pct(b.ok,b.q));
  const cum=[];{let c=Ld.length-Lp.length;buckets.forEach(b=>{c+=Lp.filter(l=>l.t.doneAt>=b.a&&l.t.doneAt<=b.b).length;cum.push({l:b.l,v:pct(c,L.length)})})}
  const hb=(rows,fmt,max)=>rows.map(r=>`<div class="hb"><span><span class="dot" style="background:${r.s.color};margin-right:6px"></span>${esc(r.s.name)}</span><div class="bar"><i style="width:${max?Math.min(100,r.v/max*100):0}%;background:${r.c||r.s.color}"></i></div><b>${fmt(r)}</b></div>`).join('');
  const maxMin=Math.max(1,...subs.map(s=>s.min));
  return `<div class="row" style="margin-bottom:16px">${periodSeg('stPer',per)}<span class="small mut">${fmtDY(first)} a ${fmtDY(t)}</span></div>
  ${xs.length?'':`<div class="card" style="margin-bottom:16px">${empty('Nenhum registro neste período.','Registre um estudo para acompanhar sua evolução — ou carregue dados de exemplo em Preferências.')}</div>`}
  <div class="grid g3">
    <div class="card"><div class="ch"><h3>Desempenho</h3></div>${q?donut([{c:'var(--acc)',v:ok,n:'Certas'},{c:'var(--red)',v:q-ok,n:'Erradas'}],150,20,`<div><b style="font-size:22px">${pct(ok,q)}%</b><div class="small mut">${q} questões</div></div>`)+`<div class="row small" style="justify-content:center;margin-top:10px"><span class="chip g">${ok} certas</span><span class="chip r">${q-ok} erradas</span></div>`:empty('Nenhuma questão no período')}</div>
    <div class="card kpi"><div class="ch"><h3>Tempo de estudo</h3></div><div class="big">${fmtMin(mins)}</div><div class="sub"><b>${fmtMin(studied?mins/studied:0)}</b> por dia estudado (média)</div><div class="sub"><b>${studied}</b> dias estudados · ${nDays} dias totais</div>
      <div class="ch" style="margin:18px 0 8px"><h3>Constância</h3></div><div class="big">${pct(studied,nDays)}%</div><div class="sub"><b style="color:var(--acc)">${studied}</b> dias estudados · <b style="color:var(--red)">${nDays-studied}</b> dias falhados</div></div>
    <div class="card kpi"><div class="ch"><h3>Páginas lidas</h3></div><div class="big">${pg}</div><div class="sub">${mins?(pg/(mins/60)).toFixed(1).replace('.',','):'0,0'} páginas por hora</div>
      <div class="ch" style="margin:18px 0 8px"><h3>Videoaulas</h3></div><div class="big">${fmtMin(vid)}</div>
      <div class="ch" style="margin:18px 0 8px"><h3>Progresso no edital</h3></div><div class="big">${pct(Ld.length,L.length)}%</div><div class="sub">${Lp.length} concluídos no período · ${L.length-Ld.length} pendentes</div></div>
  </div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card"><div class="ch"><h3>Horas estudadas ao longo do tempo</h3><span class="grow"></span><span class="chip">${weekly?'Por semana':'Por dia'}</span></div>${bars(hrs,{axis:v=>fmtH(v),tip:fmtMin})}</div>
    <div class="card"><div class="ch"><h3>Questões resolvidas ao longo do tempo</h3><span class="grow"></span><span class="chip">${weekly?'Por semana':'Por dia'}</span></div>${bars(qs,{color:'var(--pri)',axis:v=>Math.round(v)})}</div>
    <div class="card"><div class="ch"><h3>Desempenho ao longo do tempo</h3></div>${perf.length?line(perf,{color:'var(--acc)'}):empty('Sem questões no período')}</div>
    <div class="card"><div class="ch"><h3>Avanço no edital ao longo do tempo</h3><span class="grow"></span><span class="chip">Acumulado</span></div>${line(cum,{color:'var(--pri)'})}</div>
    <div class="card"><div class="ch"><h3>Horas por disciplina</h3></div>${hb(subs.filter(s=>s.min).sort((a,b)=>b.min-a.min).map(s=>({...s,v:s.min})),r=>fmtMin(r.v),maxMin)||empty('Sem dados no período')}</div>
    <div class="card"><div class="ch"><h3>Desempenho por disciplina</h3></div>${hb(subs.filter(s=>s.q).sort((a,b)=>pct(b.ok,b.q)-pct(a.ok,a.q)).map(s=>({...s,v:pct(s.ok,s.q),c:pct(s.ok,s.q)>=70?'var(--acc)':pct(s.ok,s.q)>=50?'var(--yel)':'var(--red)'})),r=>r.v+'%',100)||empty('Sem questões no período')}</div>
    <div class="card"><div class="ch"><h3>Avanço no edital por disciplina</h3><span class="grow"></span><span class="chip">Acumulado</span></div>${hb(subs.map(s=>({...s,v:pct(s.ld,s.lt)})).sort((a,b)=>b.v-a.v),r=>r.v+'%',100)}</div>
    <div class="card"><div class="ch"><h3>Ritmo semanal</h3><span class="grow"></span><span class="chip">Total por dia da semana</span></div>${bars(rhythm,{axis:v=>fmtH(v),tip:fmtMin,color:'var(--yel)'})}</div>
    <div class="card"><div class="ch"><h3>Tempo por categoria</h3></div>${catData.length?`<div class="row" style="flex-wrap:nowrap;gap:24px">${donut(catData,170,24,`<b>${fmtMin(mins)}</b>`)}<div class="legend grow">${catData.map(d=>`<div><span class="dot" style="background:${d.c}"></span>${esc(d.n)}<b>${pct(d.v,mins)}%</b></div>`).join('')}</div></div>`:empty('Nenhuma categoria no período')}</div>
    <div class="card"><div class="ch"><h3>Desempenho por tópico</h3><span class="grow"></span><span class="chip r">piores primeiro</span></div>${tps.length?`<div style="max-height:300px;overflow:auto"><table><tbody>${tps.slice(0,25).map(r=>`<tr><td><span class="dot" style="background:${r.s.color};margin-right:6px"></span>${esc(r.t.name)}<div class="small mut">${esc(r.s.name)}</div></td><td class="num">${r.ok}/${r.q}</td><td class="num">${perfChip(r.ok,r.q)}</td></tr>`).join('')}</tbody></table></div>`:empty('Nenhum tópico com questões no período')}</div>
  </div>`;
};

/* ---------------- SIMULADOS ---------------- */
function mockCalc(m){const rows=m.rows.map(r=>{const q=+r.q||0,ok=Math.min(q,+r.ok||0),err=q-ok,w=+r.peso||1;const pts=m.style==='ce'?(ok-err)*w:ok*w;return {...r,q,ok,err,w,pts,max:q*w}});return {rows,q:sum(rows,r=>r.q),ok:sum(rows,r=>r.ok),err:sum(rows,r=>r.err),pts:sum(rows,r=>r.pts),max:sum(rows,r=>r.max)}}
V.simulados=()=>{
  const ms=S.mocks.filter(m=>m.plan===P().id).sort((a,b)=>a.date.localeCompare(b.date));
  if(!ms.length)return `<div class="card">${empty('Você ainda não registrou nenhum simulado','Registrar simulados mostra sua evolução e revela em quais disciplinas você perde mais pontos.<br><button class="btn b-acc" style="margin-top:14px" data-a="mockNew">'+ic('plus')+' Registrar simulado</button>')}</div>`;
  const evo=ms.map(m=>{const c=mockCalc(m);return {l:fmtD(m.date),v:c.max?Math.max(0,pct(c.pts,c.max)):0}});
  const lost={};ms.forEach(m=>mockCalc(m).rows.forEach(r=>{lost[r.sid]=lost[r.sid]||{q:0,ok:0};lost[r.sid].q+=r.q;lost[r.sid].ok+=r.ok}));
  const lostL=Object.entries(lost).filter(([,v])=>v.q).map(([sid,v])=>({s:subj(sid),...v})).filter(x=>x.s).sort((a,b)=>pct(a.ok,a.q)-pct(b.ok,b.q));
  return `<div class="row" style="margin-bottom:16px"><span class="grow"></span><button class="btn b-acc" data-a="mockNew">${ic('plus')} Novo simulado</button></div>
  <div class="grid g2"><div class="card"><div class="ch"><h3>Evolução nos simulados</h3><span class="grow"></span><span class="chip">% dos pontos</span></div>${line(evo,{color:'var(--acc)'})}</div>
  <div class="card"><div class="ch"><h3>Onde você perde mais pontos</h3></div>${lostL.map(x=>`<div class="hb"><span><span class="dot" style="background:${x.s.color};margin-right:6px"></span>${esc(x.s.name)}</span><div class="bar"><i style="width:${pct(x.ok,x.q)}%;background:${pct(x.ok,x.q)>=70?'var(--acc)':pct(x.ok,x.q)>=50?'var(--yel)':'var(--red)'}"></i></div><b>${pct(x.ok,x.q)}%</b></div>`).join('')}</div></div>
  <div class="card" style="margin-top:16px"><div class="ch"><h3>Simulados registrados</h3></div><div style="overflow:auto"><table><thead><tr><th>Data</th><th>Simulado</th><th>Banca</th><th>Estilo</th><th class="num">Questões</th><th class="num">Certas</th><th class="num">Erradas</th><th class="num">Pontos</th><th class="num">Desempenho</th><th></th></tr></thead><tbody>
  ${[...ms].reverse().map(m=>{const c=mockCalc(m),o=U.mk.open===m.id;return `<tr style="cursor:pointer" data-a="mockOpen" data-x="${m.id}"><td>${fmtDY(m.date)}</td><td><b>${esc(m.name)}</b></td><td class="mut">${esc(m.banca||'—')}</td><td><span class="chip">${m.style==='ce'?'Certo/Errado':'Múltipla escolha'}</span></td><td class="num">${c.q}</td><td class="num" style="color:var(--acc)">${c.ok}</td><td class="num" style="color:var(--red)">${c.err}</td><td class="num"><b>${c.pts}</b>/${c.max}</td><td class="num">${perfChip(Math.max(0,c.pts),c.max)}</td><td class="num" style="white-space:nowrap"><button class="iconbtn" data-a="mockEdit" data-x="${m.id}">${ic('edit')}</button><button class="iconbtn" data-a="mockDel" data-x="${m.id}">${ic('trash')}</button></td></tr>
  ${o?`<tr><td colspan="10" style="background:var(--card2)"><table><thead><tr><th>Disciplina</th><th class="num">Peso</th><th class="num">Questões</th><th class="num">Certas</th><th class="num">Erradas</th><th class="num">Pontos</th><th class="num">Desempenho</th></tr></thead><tbody>${c.rows.filter(r=>r.q).map(r=>{const s=subj(r.sid);return `<tr><td><span class="dot" style="background:${s?.color};margin-right:6px"></span>${esc(s?.name||'—')}</td><td class="num">${r.w}</td><td class="num">${r.q}</td><td class="num">${r.ok}</td><td class="num">${r.err}</td><td class="num">${r.pts}</td><td class="num">${perfChip(Math.max(0,r.pts),r.max)}</td></tr>`}).join('')}</tbody></table>${m.time?`<div class="small mut" style="padding:8px 10px">Tempo gasto: ${esc(m.time)}</div>`:''}</td></tr>`:''}`}).join('')}
  </tbody></table></div></div>`;
};

/* ---------------- BIBLIOTECA ---------------- */
const GUIDES=[
 {t:'Revisão espaçada sem mistério',d:'Por que revisar em 1, 7, 30 e 60 dias funciona — e como não acumular.',b:`<p>A memória decai rápido nas primeiras horas após o estudo. Cada revisão feita perto do momento de esquecer "reinicia" a curva com uma queda mais lenta.</p><h4>Como usar no Rumo</h4><ul><li>Ao registrar um estudo, deixe <b>Programar revisões</b> marcado. As datas padrão podem ser ajustadas em Preferências.</li><li>Revisões curtas: 15 a 25 minutos, com questões ou flashcards, não releitura completa.</li><li>Registre a revisão com a categoria <b>Revisão</b> e o mesmo tópico — a revisão pendente é concluída automaticamente.</li><li>Atrasou? Faça a mais antiga primeiro e ignore as que já perderam sentido.</li></ul>`},
 {t:'Ciclo de estudos x cronograma fixo',d:'Estude na ordem certa mesmo quando a semana sai do roteiro.',b:`<p>No cronograma fixo, perder a terça desorganiza a semana inteira. No ciclo, você segue uma <b>sequência</b>: terminou uma sessão, passa para a próxima, não importa o dia.</p><h4>Montando um bom ciclo</h4><ul><li>Dê peso maior às disciplinas que mais caem na prova e às que você tem mais dificuldade.</li><li>Sessões de 50 a 90 minutos equilibram profundidade e variedade.</li><li>Ao fechar o ciclo, avalie as estatísticas e replaneje os pesos.</li></ul>`},
 {t:'Questões como ferramenta de aprendizado',d:'Teste ativo, análise de erros e a regra dos 70%.',b:`<p>Resolver questões não é só medir — é aprender. Buscar a resposta na memória fortalece a lembrança mais do que reler.</p><h4>Rotina sugerida</h4><ul><li>Depois da teoria, resolva um bloco curto (10 a 20) do mesmo tópico.</li><li>Abaixo de 70% de acerto: volte à teoria do ponto específico que errou.</li><li>Use o painel <b>Desempenho por tópico</b> para escolher o que reforçar.</li><li>Anote no comentário do registro o motivo dos erros (falta de atenção, conteúdo, interpretação).</li></ul>`},
 {t:'Simulados: quando e como fazer',d:'Do primeiro simulado à reta final.',b:`<p>Simulados treinam gestão de tempo, resistência e estratégia de prova.</p><ul><li>Comece cedo, mesmo sem ter visto tudo: ele mostra o tamanho do caminho.</li><li>Na reta final, faça um por semana, no mesmo horário da prova.</li><li>Registre por disciplina e com peso: o Rumo mostra onde você perde mais pontos.</li></ul>`}
];
V.biblioteca=()=>`<div class="ch"><h3>Guias de estudo</h3></div><div class="grid g2">${GUIDES.map((g,i)=>`<div class="card row" style="flex-wrap:nowrap;cursor:pointer" data-a="guide" data-x="${i}"><span class="ic" style="width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:var(--pri-soft);color:var(--pri)">${ic('book')}</span><div class="grow"><b>${g.t}</b><div class="small mut">${g.d}</div></div>${ic('right')}</div>`).join('')}</div>
<div class="ch" style="margin-top:28px"><h3>Meus materiais</h3><span class="grow"></span><button class="btn b-acc b-sm" data-a="libNew">${ic('plus')} Adicionar material</button></div>
<div class="card">${S.library.filter(m=>m.plan===P().id).map(m=>{const s=subj(m.sid);return `<div class="li">${s?sIcon(s):`<span class="sicon" style="background:var(--card2);color:var(--mut)">${ic('link')}</span>`}<div class="t"><b>${esc(m.title)}</b><small>${esc(m.type)}${s?' · '+esc(s.name):''}</small></div>${m.url?`<a class="btn b-gh b-sm" href="${esc(m.url)}" target="_blank" rel="noopener">${ic('link')} Abrir</a>`:''}<button class="iconbtn" data-a="libDel" data-x="${m.id}">${ic('trash')}</button></div>`}).join('')||empty('Nenhum material ainda','Guarde links de PDFs, videoaulas, cadernos e apostilas por disciplina.')}</div>`;

/* ---------------- CONQUISTAS ---------------- */
function medals(){
  const ss=S.sessions,st=streaks(minByDay(ss)),hrs=sum(ss,x=>x.min)/60,q=sum(ss,qOf),ok=sum(ss,x=>x.ok),revs=S.reviews.filter(r=>r.status==='done').length;
  const L=leaves(),ed=pct(L.filter(l=>l.t.done).length,L.length),mk=S.mocks.length;
  let pw=0;{const g=weekGoal().goalMin;const ws=weekStart(today());for(let k=1;k<=52;k++){const a=addDays(ws,-7*k);if(sum(ss.filter(x=>x.date>=a&&x.date<=addDays(a,6)),x=>x.min)>=g)pw++}}
  const M=(e,n,d,v,lv,unit)=>{const lvl=lv.filter(x=>v>=x).length;const nxt=lv[lvl];return {e,n,d,lvl,max:lv.length,v,nxt,unit}};
  return [
    M('🚀','Primeiro passo','Registre seu primeiro estudo.',ss.length,[1],'estudo'),
    M('🔥','Constância','Dias seguidos estudando (recorde).',st.best,[3,7,15,30,60],'dias'),
    M('⏱️','Maratonista','Horas totais de estudo.',Math.floor(hrs),[10,50,100,250,500],'horas'),
    M('✍️','Resolvedor','Questões resolvidas.',q,[100,500,1000,5000,10000],'questões'),
    M('🎯','Precisão','Acerto geral (mínimo de 100 questões).',q>=100?pct(ok,q):0,[60,70,80,85,90],'%'),
    M('🏆','Semana perfeita','Semanas com a meta do ciclo batida.',pw,[1,4,8,16,32],'semanas'),
    M('🔁','Revisor','Revisões concluídas.',revs,[10,50,100,250,500],'revisões'),
    M('🗺️','Explorador do edital','Progresso no edital do plano ativo.',ed,[25,50,75,90,100],'%'),
    M('📝','Simulador','Simulados registrados.',mk,[1,5,10,20,40],'simulados'),
  ];
}
V.conquistas=()=>`<div class="grid g3">${medals().map(m=>`<div class="card medal ${m.lvl?'on':''}"><div class="m">${m.e}</div><div class="grow"><b>${m.n}</b><div class="small mut">${m.d}</div><div class="row small" style="margin-top:8px"><span class="chip ${m.lvl?'y':''}">Nível ${m.lvl}/${m.max}</span><span class="mut">${m.nxt!==undefined?`Faltam ${m.nxt-m.v} ${m.unit} para o nível ${m.lvl+1}`:'Nível máximo!'}</span></div>${m.nxt!==undefined?`<div style="margin-top:8px">${pbar(pct(m.v,m.nxt),'p')}</div>`:''}</div></div>`).join('')}</div>`;

/* ---------------- PREFERÊNCIAS ---------------- */
V.preferencias=()=>{const p=S.prefs;return `<div class="grid g2">
 <div class="card stack"><div class="ch" style="margin:0"><h3>Aparência</h3></div><div class="seg"><button class="${S.theme==='dark'?'on':''}" data-a="theme" data-x="dark">${'Escuro'}</button><button class="${S.theme==='light'?'on':''}" data-a="theme" data-x="light">Claro</button></div>
 <label class="f"><span>Frase motivacional da Home</span><input class="in" data-p="quote" value="${esc(p.quote)}"></label></div>
 <div class="card stack"><div class="ch" style="margin:0"><h3>Estudo</h3></div>
 <div class="grid g2"><label class="f"><span>Minutos para o dia contar na constância</span><input class="in" type="number" min="1" data-p="minDay" value="${p.minDay}"></label>
 <label class="f"><span>Meta padrão de questões por hora</span><input class="in" type="number" min="1" data-p="qph" value="${p.qph}"></label>
 <label class="f"><span>Pomodoro — foco (min)</span><input class="in" type="number" min="5" data-p="pomoF" value="${p.pomoF}"></label>
 <label class="f"><span>Pomodoro — pausa (min)</span><input class="in" type="number" min="1" data-p="pomoB" value="${p.pomoB}"></label></div>
 <label class="f"><span>Revisões padrão (dias, separados por vírgula)</span><input class="in" data-p="revs" value="${p.revs.join(', ')}"></label></div>
 <div class="card stack"><div class="ch" style="margin:0"><h3>Categorias de estudo</h3></div><div class="revchips">${S.categories.map((c,i)=>`<span class="chip p">${esc(c)} <button data-a="catDel" data-x="${i}">${ic('x','width:12px;height:12px')}</button></span>`).join('')}</div><div class="row" style="flex-wrap:nowrap"><input class="in" id="catIn" placeholder="Nova categoria" data-enter="catAdd"><button class="btn b-gh" data-a="catAdd">${ic('plus')}</button></div></div>
 <div class="card stack"><div class="ch" style="margin:0"><h3>Dados</h3></div><p class="small mut">Seus dados ficam salvos neste navegador. Exporte um backup para levar para outro dispositivo.</p>
 <div class="row"><button class="btn b-gh" data-a="export">${ic('dl')} Exportar backup</button><label class="btn b-gh">${ic('ul')} Importar backup<input type="file" accept=".json" hidden data-c="import"></label></div>
 <div class="row"><button class="btn b-pri" data-a="demo">Carregar dados de exemplo</button><button class="btn b-red" data-a="wipe">${ic('trash')} Apagar tudo</button></div></div></div>`};

/* =========================================================
   MODALS
   ========================================================= */
let MODAL=null;
function openModal(html,cls=''){MODAL=true;$('#modal').innerHTML=`<div class="ov" data-ov="1"><div class="modal ${cls}">${html}</div></div>`;setTimeout(()=>{const f=$('#modal [autofocus]');f&&f.focus()},30)}
function closeModal(){MODAL=null;$('#modal').innerHTML=''}
const mHead=(t,s)=>`<div class="mh"><div class="grow"><h2>${t}</h2>${s?`<p>${s}</p>`:''}</div><button class="iconbtn" data-a="close">${ic('x')}</button></div>`;
/* generic form */
let FORM=null;
function form(title,fields,onSave,sub='',btn='Salvar'){
  FORM={fields,onSave};
  openModal(mHead(title,sub)+`<div class="mb stack">${fields.map((f,i)=>`<label class="f"><span>${f.label}</span>${
    f.type==='select'?`<select class="in" id="ff${i}">${f.options.map(o=>`<option value="${esc(o[0])}" ${o[0]===f.value?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`:
    f.type==='textarea'?`<textarea class="in" id="ff${i}" rows="${f.rows||6}" placeholder="${esc(f.ph||'')}">${esc(f.value||'')}</textarea>`:
    f.type==='color'?`<div class="row">${COLORS.map(c=>`<button type="button" data-a="pickColor" data-x="${c}" style="width:28px;height:28px;border-radius:8px;background:${c};outline:${c===f.value?'3px solid var(--ink)':'none'};outline-offset:2px"></button>`).join('')}<input type="hidden" id="ff${i}" value="${f.value}"></div>`:
    `<input class="in" id="ff${i}" type="${f.type||'text'}" value="${esc(f.value??'')}" placeholder="${esc(f.ph||'')}" ${i===0?'autofocus':''}>`}${f.help?`<em class="small mut" style="font-style:normal;font-weight:500">${f.help}</em>`:''}</label>`).join('')}</div>
  <div class="mf"><button class="btn b-gh" data-a="close">Cancelar</button><button class="btn b-acc" data-a="formSave">${btn}</button></div>`);
}

/* ---------- Registro de estudo ---------- */
let RM=null;
function openRegister(o={}){
  const p=P(),x=o.edit?S.sessions.find(s=>s.id===o.edit):null;
  const sid=x?.sid??o.sid??'',s=subj(sid);
  RM={edit:x?.id||null,fromTimer:!!o.fromTimer,revId:o.revId||null,
    date:x?.date||today(),dm:x?(x.date===today()?'h':x.date===addDays(today(),-1)?'o':'x'):'h',
    revs:[...S.prefs.revs]};
  const tid=x?.tid??o.tid??(s&&suggestTopic(s)?.id)??'';
  const minutes=x?x.min:(o.min||0);
  openModal(mHead(x?'Editar registro':'Registro de estudo',x?'':'Preencha os detalhes para registrar seu tempo e avanço')+`<div class="mb stack">
   <div class="row"><span class="mut">${ic('cal')}</span><div class="seg" id="rdm">${regDateSeg()}</div><input type="date" class="in ${RM.dm==='x'?'':'hidden'}" id="rDate" style="width:170px" value="${RM.date}"></div>
   <div class="grid" style="grid-template-columns:1fr 1.6fr 1fr">
     <label class="f"><span>Categoria</span><select class="in" id="rCat" data-c="rCat">${S.categories.map(c=>`<option ${c===(x?.cat||o.cat||'Teoria')?'selected':''}>${esc(c)}</option>`).join('')}<option value="__new">+ Nova categoria</option></select></label>
     <label class="f"><span>Disciplina</span><select class="in" id="rSid" data-c="rSid"><option value="">Selecione…</option>${p.subjects.map(z=>`<option value="${z.id}" ${z.id===sid?'selected':''}>${esc(z.name)}</option>`).join('')}</select></label>
     <label class="f"><span>Tempo de estudo</span><input class="in" id="rTime" value="${fmtHMS(minutes*60)}" placeholder="hh:mm:ss"></label>
   </div>
   <div class="grid" style="grid-template-columns:1.6fr 1fr">
     <label class="f"><span>Tópico</span><select class="in" id="rTid">${topicOpts(s,tid)}</select></label>
     <label class="f"><span>Material <em>(opcional)</em></span><input class="in" id="rMat" value="${esc(x?.material||'')}" placeholder="Ex.: Aula 01, PDF cap. 3"></label>
   </div>
   <div class="row" style="gap:20px">
     <label class="ck"><input type="checkbox" id="rDone" ${x?'':'checked'}> Marcar tópico como concluído no edital</label>
     ${x?'':`<label class="ck"><input type="checkbox" id="rRev" data-c="rRev" checked> Programar revisões</label>`}
     <label class="ck"><input type="checkbox" id="rPlan" ${x?(x.countPlan?'checked':''):'checked'} ${x?'disabled':''}> Contabilizar no planejamento</label>
   </div>
   ${x?'':`<div class="revchips" id="rRevs">${revChips()}</div>`}
   <div class="grid" style="grid-template-columns:1fr 1fr 2fr">
     <div class="box"><h5>Questões <em class="mut" style="font-weight:500">(opcional)</em></h5><div class="row" style="flex-wrap:nowrap"><label class="f"><span style="color:var(--acc)">Acertos</span><input class="in" type="number" min="0" id="rOk" value="${x?.ok||0}"></label><label class="f"><span style="color:var(--red)">Erros</span><input class="in" type="number" min="0" id="rErr" value="${x?.err||0}"></label></div></div>
     <div class="box"><h5>Páginas <em class="mut" style="font-weight:500">(opcional)</em></h5><div class="row" style="flex-wrap:nowrap"><label class="f"><span>Início</span><input class="in" type="number" min="0" id="rPg0" value="${x?.pg0||0}"></label><label class="f"><span>Fim</span><input class="in" type="number" min="0" id="rPg1" value="${x?.pg1||0}"></label></div></div>
     <div class="box"><h5>Videoaula <em class="mut" style="font-weight:500">(opcional)</em></h5><div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:2"><span>Título</span><input class="in" id="rVt" value="${esc(x?.vt||'')}" placeholder="Nome da aula"></label><label class="f" style="flex:1"><span>Início</span><input class="in" id="rV0" value="${esc(x?.v0||'')}" placeholder="00:00:00"></label><label class="f" style="flex:1"><span>Fim</span><input class="in" id="rV1" value="${esc(x?.v1||'')}" placeholder="00:00:00"></label></div></div>
   </div>
   <label class="f"><span>Comentários <em>(opcional)</em></span><textarea class="in" id="rCom" maxlength="500" rows="3" placeholder="Observações, motivos dos erros, o que revisar…" data-i="rCom">${esc(x?.comment||'')}</textarea><em class="small mut" style="font-style:normal;text-align:right" id="rComN">${(x?.comment||'').length}/500</em></label>
  </div><div class="mf"><button class="btn b-gh" data-a="close">Cancelar</button><button class="btn b-acc" data-a="regSave">${ic('check')} ${x?'Salvar alterações':'Salvar estudo'}</button></div>`,'wide');
}
const regDateSeg=()=>[['h','Hoje'],['o','Ontem'],['x','Outro']].map(([k,l])=>`<button class="${RM.dm===k?'on':''}" data-a="rDm" data-x="${k}">${l}</button>`).join('');
const revChips=()=>RM.revs.map((d,i)=>`<span class="chip g">${d}d <button data-a="rRevDel" data-x="${i}">${ic('x','width:11px;height:11px')}</button></span>`).join('')+`<input class="in" style="width:80px;padding:4px 8px" id="rRevAdd" placeholder="+ dias" data-enter="rRevAdd">`;
function topicOpts(s,sel){if(!s)return '<option value="">Selecione a disciplina primeiro</option>';return '<option value="">— Sem tópico específico —</option>'+s.topics.map(t=>`<option value="${t.id}" ${t.id===sel?'selected':''}>${t.done?'✓ ':''}${esc(t.name)}</option>`+t.subs.map(u=>`<option value="${u.id}" ${u.id===sel?'selected':''}>&nbsp;&nbsp;&nbsp;↳ ${u.done?'✓ ':''}${esc(u.name)}</option>`).join('')).join('')}
function regSave(){
  const p=P(),g=id=>$('#'+id);const sid=g('rSid').value;const min=parseHMS(g('rTime').value);const ok=+g('rOk').value||0,err=+g('rErr').value||0;
  if(!sid)return toast('Escolha a disciplina');
  if(min<=0&&!(ok+err))return toast('Informe o tempo de estudo ou as questões');
  const date=RM.dm==='h'?today():RM.dm==='o'?addDays(today(),-1):(g('rDate').value||today());
  const data={date,cat:g('rCat').value==='__new'?'Teoria':g('rCat').value,sid,tid:g('rTid').value,min:Math.round(min*100)/100,material:g('rMat').value.trim(),ok,err,pg0:+g('rPg0').value||0,pg1:+g('rPg1').value||0,vt:g('rVt').value.trim(),v0:g('rV0').value.trim(),v1:g('rV1').value.trim(),comment:g('rCom').value.trim()};
  const s=subj(sid),t=findTopic(s,data.tid);
  if(RM.edit){const x=S.sessions.find(y=>y.id===RM.edit);
    if(x.countPlan&&(x.sid!==sid||x.min!==data.min)){unfeedCycle(x,p);x.cyc=feedCycle(sid,data.min,p)}
    Object.assign(x,data);
  }else{
    const x={id:uid(),plan:p.id,created:Date.now(),countPlan:g('rPlan').checked,...data};
    if(x.countPlan)x.cyc=feedCycle(sid,x.min,p);
    S.sessions.push(x);
    if(t&&g('rRev').checked)RM.revs.forEach(d=>S.reviews.push({id:uid(),plan:p.id,sid,tid:t.id,date:addDays(date,d),days:d,status:'prog',ses:x.id}));
    // concluir revisão pendente deste tópico
    if(RM.revId){const r=S.reviews.find(r=>r.id===RM.revId);if(r)r.status='done'}
    else if(t&&/revis/i.test(x.cat)){const r=S.reviews.filter(r=>r.status==='prog'&&r.tid===t.id&&r.date<=today()).sort((a,b)=>a.date.localeCompare(b.date))[0];if(r)r.status='done'}
    if(RM.fromTimer)timerReset();
  }
  if(t&&g('rDone').checked&&!t.done)setDone(s,t,true,date);
  save();closeModal();toast(RM.edit?'Registro atualizado':'Estudo registrado ✓');render();
}

/* ---------- Simulado ---------- */
let SM=null;
function openMock(id){
  const p=P(),m=id&&S.mocks.find(x=>x.id===id);
  SM=m?JSON.parse(JSON.stringify(m)):{id:null,date:today(),name:'',style:'me',banca:'',time:'',rows:p.subjects.map(s=>({sid:s.id,peso:1,q:0,ok:0}))};
  p.subjects.forEach(s=>{if(!SM.rows.some(r=>r.sid===s.id))SM.rows.push({sid:s.id,peso:1,q:0,ok:0})});
  openModal(mHead(m?'Editar simulado':'Novo simulado','Registre o resultado de cada disciplina para acompanhar sua evolução')+`<div class="mb stack">
   <div class="grid" style="grid-template-columns:150px 1.5fr 1fr 1fr 120px">
    <label class="f"><span>Data</span><input class="in" type="date" id="mDate" value="${SM.date}"></label>
    <label class="f"><span>Nome</span><input class="in" id="mName" value="${esc(SM.name)}" placeholder="Ex.: Simulado 03" autofocus></label>
    <label class="f"><span>Estilo de prova</span><select class="in" id="mStyle" data-c="mStyle"><option value="me" ${SM.style==='me'?'selected':''}>Múltipla escolha</option><option value="ce" ${SM.style==='ce'?'selected':''}>Certo/Errado (1 erro anula 1 acerto)</option></select></label>
    <label class="f"><span>Banca</span><input class="in" id="mBanca" value="${esc(SM.banca)}" placeholder="Opcional"></label>
    <label class="f"><span>Tempo gasto</span><input class="in" id="mTime" value="${esc(SM.time)}" placeholder="hh:mm"></label></div>
   <div style="max-height:46vh;overflow:auto;border:1px solid var(--line);border-radius:12px"><table><thead style="position:sticky;top:0;background:var(--card2)"><tr><th>Disciplina</th><th class="num">Peso</th><th class="num">Questões</th><th class="num">Certas</th><th class="num">Erradas</th><th class="num">Pontos</th><th class="num">Desempenho</th></tr></thead>
   <tbody>${SM.rows.map((r,i)=>{const s=subj(r.sid);return s?`<tr><td><span class="dot" style="background:${s.color};margin-right:6px"></span>${esc(s.name)}</td><td class="num"><input class="tin" type="number" min="0" step="0.5" value="${r.peso}" data-m="${i}|peso"></td><td class="num"><input class="tin" type="number" min="0" value="${r.q}" data-m="${i}|q"></td><td class="num"><input class="tin" type="number" min="0" value="${r.ok}" data-m="${i}|ok"></td><td class="num" style="color:var(--red)" id="me${i}"></td><td class="num" id="mp${i}"></td><td class="num" id="md${i}"></td></tr>`:''}).join('')}</tbody>
   <tfoot><tr style="background:var(--card2);font-weight:800"><td>Total</td><td></td><td class="num" id="mtq"></td><td class="num" id="mto" style="color:var(--acc)"></td><td class="num" id="mte" style="color:var(--red)"></td><td class="num" id="mtp"></td><td class="num" id="mtd"></td></tr></tfoot></table></div>
  </div><div class="mf"><button class="btn b-gh" data-a="close">Cancelar</button><button class="btn b-acc" data-a="mockSave">${ic('check')} Salvar simulado</button></div>`,'wide');
  mockRefresh();
}
function mockRefresh(){const c=mockCalc(SM);c.rows.forEach((r,i)=>{const e=$('#me'+i);if(!e)return;e.textContent=r.err;$('#mp'+i).textContent=r.pts;$('#md'+i).innerHTML=r.q?perfChip(Math.max(0,r.pts),r.max):'—'});$('#mtq').textContent=c.q;$('#mto').textContent=c.ok;$('#mte').textContent=c.err;$('#mtp').textContent=`${c.pts}/${c.max}`;$('#mtd').innerHTML=c.max?perfChip(Math.max(0,c.pts),c.max):'—'}
function mockSave(){
  SM.date=$('#mDate').value||today();SM.name=$('#mName').value.trim()||'Simulado';SM.style=$('#mStyle').value;SM.banca=$('#mBanca').value.trim();SM.time=$('#mTime').value.trim();
  if(!sum(SM.rows,r=>+r.q))return toast('Informe as questões de pelo menos uma disciplina');
  SM.rows=SM.rows.map(r=>({...r,peso:+r.peso||1,q:+r.q||0,ok:Math.min(+r.q||0,+r.ok||0)}));
  if(SM.id){const i=S.mocks.findIndex(m=>m.id===SM.id);S.mocks[i]={...S.mocks[i],...SM}}else S.mocks.push({...SM,id:uid(),plan:P().id});
  save();closeModal();toast('Simulado salvo ✓');render();
}

/* ---------- Ciclo ---------- */
let EC=null;
function openCycleEdit(){EC=P().cycle.items.map(i=>({...i}));renderCycleEdit()}
function renderCycleEdit(){const p=P();
  openModal(mHead('Editar ciclo','Defina a sequência das sessões e o tempo de cada uma')+`<div class="mb"><div style="max-height:56vh;overflow:auto">${EC.map((it,i)=>`<div class="row" style="flex-wrap:nowrap;padding:5px 0"><span class="mut small" style="width:24px">${i+1}</span><select class="in" data-e="${i}|sid">${p.subjects.map(s=>`<option value="${s.id}" ${s.id===it.sid?'selected':''}>${esc(s.name)}</option>`).join('')}</select><input class="in" type="number" min="5" step="5" style="width:96px" value="${it.min}" data-e="${i}|min"><span class="small mut">min</span><button class="iconbtn" data-a="ecMove" data-x="${i}|-1" ${i?'':'disabled'}>${ic('up')}</button><button class="iconbtn" data-a="ecMove" data-x="${i}|1" ${i<EC.length-1?'':'disabled'}>${ic('down')}</button><button class="iconbtn" data-a="ecDel" data-x="${i}">${ic('trash')}</button></div>`).join('')}</div>
  <button class="btn b-gh b-sm" style="margin-top:10px" data-a="ecAdd">${ic('plus')} Adicionar sessão</button><div class="small mut" style="margin-top:10px">Total: <b id="ecTot">${fmtMin(sum(EC,i=>i.min))}</b> por ciclo</div></div>
  <div class="mf"><button class="btn b-gh" data-a="close">Cancelar</button><button class="btn b-acc" data-a="ecSave">Salvar ciclo</button></div>`)}
function openReplan(){const p=P();
  openModal(mHead('Replanejar ciclo','O Rumo distribui o tempo semanal entre as disciplinas conforme o peso de cada uma')+`<div class="mb stack">
  <div class="grid g2"><label class="f"><span>Horas de estudo por semana</span><input class="in" type="number" min="1" id="rpH" value="${p.weeklyHours||12}"></label>
  <label class="f"><span>Duração máxima de cada sessão</span><select class="in" id="rpM">${[30,45,60,90,120].map(m=>`<option value="${m}" ${(p.maxSess||90)===m?'selected':''}>${m} minutos</option>`).join('')}</select></label></div>
  <div class="small mut" style="font-weight:700">PESO DE CADA DISCIPLINA <span style="font-weight:500">(0 = fora do ciclo · 5 = prioridade máxima)</span></div>
  <div style="max-height:40vh;overflow:auto">${p.subjects.map(s=>{const w=p.weights?.[s.id]??2;return `<div class="row" style="flex-wrap:nowrap;padding:6px 0">${sIcon(s)}<span class="grow">${esc(s.name)}</span><input type="range" min="0" max="5" value="${w}" data-w="${s.id}" style="accent-color:var(--acc);width:160px"><b id="wv-${s.id}" style="width:16px">${w}</b></div>`}).join('')}</div>
  <div class="small mut">⚠️ Replanejar zera o progresso do ciclo atual (os registros de estudo são mantidos).</div></div>
  <div class="mf"><button class="btn b-gh" data-a="close">Cancelar</button><button class="btn b-acc" data-a="replanSave">${ic('cycle')} Gerar ciclo</button></div>`)}

/* =========================================================
   TIMER (FAB)
   ========================================================= */
let T=(()=>{try{return JSON.parse(localStorage.getItem(TKEY))}catch(e){return null}})()||{};
T={mode:'sw',run:false,start:0,acc:0,sid:'',tid:'',phase:'f',pf0:0,bStart:0,open:false,pomos:0,...T};
const tSave=()=>localStorage.setItem(TKEY,JSON.stringify(T));
const tEl=()=>T.acc+(T.run?Date.now()-T.start:0);
function timerReset(){T={...T,run:false,start:0,acc:0,phase:'f',pf0:0,bStart:0,pomos:0};tSave();renderFab()}
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.2,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.2);o.start(a.currentTime+t);o.stop(a.currentTime+t+.22)})}catch(e){}}
function tick(){
  if(T.mode==='pomo'){
    const F=S.prefs.pomoF*60000,B=S.prefs.pomoB*60000;
    if(T.phase==='f'&&T.run&&tEl()-T.pf0>=F){T.acc+=Date.now()-T.start;T.run=false;T.phase='b';T.bStart=Date.now();T.pomos++;beep();toast('🍅 Pomodoro concluído! Hora da pausa.');tSave();renderFab()}
    else if(T.phase==='b'&&T.bStart&&Date.now()-T.bStart>=B){T.phase='f';T.bStart=0;T.pf0=T.acc;T.run=true;T.start=Date.now();beep();toast('De volta ao foco!');tSave();renderFab()}
  }
  const el=tEl(),txt=fmtHMS(el/1000);let disp=txt;
  if(T.mode==='pomo'){disp=T.phase==='b'?fmtHMS((S.prefs.pomoB*60000-(Date.now()-T.bStart))/1000):fmtHMS((S.prefs.pomoF*60000-(el-T.pf0))/1000)}
  const c=$('#tclock');if(c)c.textContent=disp;const pl=$('#tpill');if(pl)pl.textContent=(T.phase==='b'&&T.mode==='pomo'?'☕ ':'')+disp;
  const tt=$('#ttot');if(tt)tt.textContent=txt;
  document.title=(T.run||T.bStart)?`${disp} · Rumo`:'Rumo — App';
}
setInterval(tick,500);
function renderFab(){
  const p=P(),s=subj(T.sid);const active=T.run||T.acc>0||T.bStart;
  $('#fab').innerHTML=(T.open?`<div class="tpanel"><div class="row" style="flex-wrap:nowrap"><b class="grow">Cronômetro</b><div class="seg"><button class="${T.mode==='sw'?'on':''}" data-a="tMode" data-x="sw">Livre</button><button class="${T.mode==='pomo'?'on':''}" data-a="tMode" data-x="pomo">Pomodoro</button></div><button class="iconbtn" data-a="tOpen">${ic('x')}</button></div>
    <label class="f" style="margin-top:12px"><span>Disciplina</span><select class="in" data-c="tSid"><option value="">Selecione…</option>${p.subjects.map(z=>`<option value="${z.id}" ${z.id===T.sid?'selected':''}>${esc(z.name)}</option>`).join('')}</select></label>
    <label class="f" style="margin-top:8px"><span>Tópico</span><select class="in" data-c="tTid">${topicOpts(s,T.tid)}</select></label>
    ${T.mode==='pomo'?`<div class="small mut" style="text-align:center;margin-top:12px">${T.phase==='b'?'☕ Pausa':'🎯 Foco'} · ${T.pomos} pomodoro(s)</div>`:''}
    <div class="clock" id="tclock">00:00:00</div>${T.mode==='pomo'?`<div class="small mut" style="text-align:center">Tempo líquido: <b id="ttot"></b></div>`:''}
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn ${T.run?'b-gh':'b-acc'}" data-a="tPlay">${T.run?ic('pause')+' Pausar':ic('play')+(T.acc?' Continuar':' Iniciar')}</button><button class="btn b-gh" data-a="tReset">Zerar</button></div>
    <button class="btn b-pri" style="width:100%;margin-top:10px" data-a="tFinish" ${T.acc||T.run?'':'disabled'}>${ic('check')} Finalizar e registrar</button></div>`:'')+
    `${!T.open&&active?`<div class="pill" data-a="tOpen" id="tpill"></div>`:''}<button class="main" data-a="tOpen" title="Cronômetro">${ic('timer')}</button>`;
  tick();
}

/* =========================================================
   RENDER
   ========================================================= */
function navLink(k,icon,label,badge=''){return `<a class="navl ${route===k?'on':''}" href="#/${k}">${ic(icon)}<span class="grow">${label}</span>${badge}</a>`}
function renderSide(){
  const p=P(),due=S.reviews.filter(r=>r.plan===p.id&&r.status==='prog'&&r.date<=today()).length;
  $('#side').innerHTML=`<a class="brand" href="index.html"><span class="mk"><svg class="i" viewBox="0 0 24 24">${I.check}</svg></span><span>ru<b>mo</b></span></a>
  <div class="drop"><button class="plansw" data-a="planMenu"><span class="av">${esc(initials(p.name))}</span><span class="grow" style="min-width:0"><b>${esc(p.name)}</b><small>Criado em ${fmtDY(p.created)}</small></span>${ic('down')}</button>
  ${planMenu?`<div class="menu">${S.plans.map(x=>`<button data-a="planAct" data-x="${x.id}">${x.id===p.id?ic('check','color:var(--acc)'):'<span style="width:18px"></span>'}<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.name)}</span></button>`).join('')}<button data-a="go" data-x="concursos">${ic('plus')} Novo plano</button></div>`:''}</div>
  ${navLink('home','home','Home')}${navLink('planos','folder','Planos')}${navLink('disciplinas','layers','Disciplinas')}${navLink('concursos','brief','Provas e Concursos')}${navLink('edital','list','Edital Verticalizado')}${navLink('planejamento','cal','Planejamento')}
  ${navLink('revisoes','rev','Revisões',due?`<span class="chip r">${due}</span>`:'')}${navLink('historico','hist','Histórico')}${navLink('estatisticas','chart','Estatísticas')}${navLink('simulados','exam','Simulados')}${navLink('biblioteca','book','Biblioteca')}
  <div class="sec">Você</div>${navLink('conquistas','trophy','Conquistas')}${navLink('preferencias','gear','Preferências')}<span class="grow"></span>
  <a class="navl" href="index.html">${ic('back')} Voltar ao site</a>`;
}
function render(){
  document.documentElement.dataset.theme=S.theme;
  const r=(location.hash.match(/#\/(\w+)/)||[])[1];route=V[r]?r:'home';
  renderSide();
  const [t,sub]=META[route];const h=new Date().getHours();
  $('#top').innerHTML=`<button class="iconbtn mobonly" data-a="sideTog">${ic('menu')}</button><div><h1>${route==='home'?(h<12?'Bom dia!':h<18?'Boa tarde!':'Boa noite!'):t}</h1><p>${sub}</p></div><span class="grow"></span>
  <button class="btn b-acc" data-a="register">${ic("plus")}<span class="lbl"> Adicionar estudo</span></button><button class="iconbtn" data-a="themeTog" title="Alternar tema">${ic(S.theme==='dark'?'sun':'moon')}</button>`;
  $('#page').innerHTML=V[route]();
  renderFab();
}

/* =========================================================
   ACTIONS
   ========================================================= */
let toastT;function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.remove('hidden');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.add('hidden'),2600)}
const go=r=>{location.hash='#/'+r};
const A={
  close:closeModal, go:x=>{planMenu=false;go(x)},
  sideTog:()=>$('#side').classList.toggle('open'),
  register:()=>openRegister(),
  themeTog:()=>{S.theme=S.theme==='dark'?'light':'dark';save();render()},
  theme:x=>{S.theme=x;save();render()},
  so:x=>{U.home.so=Math.max(0,U.home.so+ +x);render()}, wo:x=>{U.home.wo=Math.min(0,U.home.wo+ +x);render()},
  wm:x=>{U.home.wm=x;render()}, dn:x=>{U.home.dn=x;render()},
  hideHint:()=>{S.hint=false;save();render()},
  startSubj:x=>{const s=subj(x);T.sid=x;T.tid=suggestTopic(s)?.id||'';T.open=true;if(!T.run){T.start=Date.now();T.run=true;if(T.mode==='pomo'&&T.phase==='f'&&!T.acc)T.pf0=0}tSave();renderFab();toast(`Cronômetro iniciado: ${s?.name}`)},
  editExam:()=>{const p=P();form('Prova do plano',[{label:'Nome da prova/concurso',value:p.exam.name},{label:'Data da prova',type:'date',value:p.exam.date}],v=>{p.exam={name:v[0]||p.exam.name,date:v[1]||p.exam.date}})},
  remAdd:()=>{const i=$('#remIn');if(!i.value.trim())return;S.reminders.push({id:uid(),text:i.value.trim(),done:false});save();render()},
  remDel:x=>{S.reminders=S.reminders.filter(r=>r.id!==x);save();render()},
  /* plans */
  planMenu:()=>{planMenu=!planMenu;renderSide()},
  planAct:x=>{S.active=x;planMenu=false;save();toast('Plano ativado');render()},
  planRen:x=>{const p=S.plans.find(y=>y.id===x);form('Renomear plano',[{label:'Nome',value:p.name}],v=>{p.name=v[0]||p.name})},
  planDel:x=>{const p=S.plans.find(y=>y.id===x);if(!confirm(`Excluir o plano "${p.name}" e todos os registros dele? Isso não pode ser desfeito.`))return;S.plans=S.plans.filter(y=>y.id!==x);['sessions','reviews','mocks','library'].forEach(k=>S[k]=S[k].filter(y=>y.plan!==x));if(S.active===x)S.active=S.plans[0].id;save();render()},
  planNew:x=>{const t=RUMO_TEMPLATES.find(y=>y.id===x);form(t?'Criar plano a partir do modelo':'Criar plano personalizado',[{label:'Nome do plano',value:t?t.name:''},{label:'Nome da prova',value:'',ph:'Ex.: Concurso TJ 2027'},{label:'Data da prova',type:'date',value:addDays(today(),90)},...(t?[]:[{label:'Conteúdo programático (opcional)',type:'textarea',ph:'Uma disciplina por linha:\nPortuguês: Crase; Regência; Pontuação\nMatemática: Frações; Porcentagem',help:'Formato: <b>Disciplina: tópico; tópico; tópico</b>'}])],v=>{
    const p=blankPlan(v[0]||'Novo plano',{name:v[1]||v[0]||'Minha prova',date:v[2]||addDays(today(),90)},t);
    if(!t&&v[3])parseImport(v[3]).forEach(([n,ts],i)=>p.subjects.push(mkSubject(n,i,ts)));
    if(!t)autoCycle(p,{hours:12,weights:{},max:90});
    S.plans.push(p);S.active=p.id;setTimeout(()=>go('home'),0);toast('Plano criado e ativado ✓')},'','Criar plano')},
  ccArea:x=>{U.cc.area=x;render()},
  /* subjects */
  subjNew:()=>form('Nova disciplina',[{label:'Nome',value:''},{label:'Cor',type:'color',value:COLORS[P().subjects.length%COLORS.length]},{label:'Tópicos (opcional)',type:'textarea',rows:4,ph:'Um tópico por linha\n- linhas com hífen viram subtópicos do tópico acima'}],v=>{if(!v[0])return false;const p=P();const s=mkSubject(v[0],0,[]);s.color=v[1];s.topics=parseLines(v[2]);p.subjects.push(s);p.cycle.items.push({id:uid(),sid:s.id,min:60})}),
  subjEdit:(x,el,e)=>{e&&e.stopPropagation();const s=subj(x);form('Editar disciplina',[{label:'Nome',value:s.name},{label:'Cor',type:'color',value:s.color}],v=>{s.name=v[0]||s.name;s.color=v[1]})},
  subjDel:x=>{const s=subj(x);if(!confirm(`Excluir "${s.name}"? Registros de estudo dessa disciplina continuam no histórico.`))return;const p=P();p.subjects=p.subjects.filter(y=>y.id!==x);p.cycle.items=p.cycle.items.filter(i=>i.sid!==x);save();render()},
  openSubj:x=>{U.ed.open[x]=true},
  pickColor:(x,el)=>{el.parentElement.querySelectorAll('button').forEach(b=>b.style.outline='none');el.style.outline='3px solid var(--ink)';el.parentElement.querySelector('input').value=x},
  /* edital */
  edTog:(x,el,e)=>{if(e.target.closest('[data-a="subjEdit"]'))return;U.ed.open[x]=!U.ed.open[x];render()},
  edAll:()=>{const any=Object.values(U.ed.open).some(Boolean);P().subjects.forEach(s=>U.ed.open[s.id]=!any);render()},
  subTog:(x,el,e)=>{U.ed.subOpen[x]=!U.ed.subOpen[x];render()},
  topAdd:x=>{const i=$('#nt-'+x);if(!i.value.trim())return;subj(x).topics.push(mkTopic(i.value.trim()));save();render();setTimeout(()=>$('#nt-'+x)?.focus(),0)},
  subAdd:x=>{const [s,t]=x.split('|');const i=$('#ns-'+t);if(!i.value.trim())return;const tp=findTopic(subj(s),t);tp.subs.push({id:uid(),name:i.value.trim(),done:false});tp.done=false;save();render();setTimeout(()=>$('#ns-'+t)?.focus(),0)},
  topDel:x=>{const [sid,tid]=x.split('|');const s=subj(sid);const par=parentOf(s,tid);if(par)par.subs=par.subs.filter(u=>u.id!==tid);else s.topics=s.topics.filter(t=>t.id!==tid);save();render()},
  topImport:x=>form('Colar lista de tópicos',[{label:'Tópicos',type:'textarea',rows:10,ph:'Um tópico por linha\n- linhas com hífen viram subtópicos',help:'Dica: copie o conteúdo do edital e ajuste as linhas.'}],v=>{subj(x).topics.push(...parseLines(v[0]))}),
  studyTopic:x=>{const [sid,tid]=x.split('|');openRegister({sid,tid})},
  /* cycle */
  replan:openReplan,
  replanSave:()=>{const p=P(),w={};document.querySelectorAll('[data-w]').forEach(i=>w[i.dataset.w]=+i.value);if(!Object.values(w).some(Boolean))return toast('Dê peso a pelo menos uma disciplina');autoCycle(p,{hours:+$('#rpH').value||12,weights:w,max:+$('#rpM').value});save();closeModal();toast('Ciclo gerado ✓');render()},
  cycEdit:openCycleEdit,
  ecMove:x=>{const [i,d]=x.split('|').map(Number);[EC[i],EC[i+d]]=[EC[i+d],EC[i]];renderCycleEdit()},
  ecDel:x=>{EC.splice(+x,1);renderCycleEdit()},
  ecAdd:()=>{EC.push({id:uid(),sid:P().subjects[0]?.id,min:60});renderCycleEdit()},
  ecSave:()=>{const p=P();const ids=new Set(EC.map(i=>i.id));Object.keys(p.cycle.prog).forEach(k=>{if(!ids.has(k))delete p.cycle.prog[k]});p.cycle.items=EC.filter(i=>i.sid&&i.min>0);save();closeModal();toast('Ciclo salvo');render()},
  cycSkip:x=>{const p=P();const it=p.cycle.items.find(i=>i.id===x);p.cycle.prog[x]=it.min;if(cycleState(p).cur<0){p.cycle.done++;p.cycle.prog={}}save();render()},
  cycReset:()=>{if(!confirm('Zerar o progresso do ciclo atual?'))return;P().cycle.prog={};save();render()},
  /* reviews */
  rvTab:x=>{U.rv.tab=x;render()},
  revDone:x=>{S.reviews.find(r=>r.id===x).status='done';save();toast('Revisão concluída ✓');render()},
  revIgn:x=>{S.reviews.find(r=>r.id===x).status='ign';save();render()},
  revReopen:x=>{S.reviews.find(r=>r.id===x).status='prog';save();render()},
  revStudy:x=>{const r=S.reviews.find(y=>y.id===x);openRegister({sid:r.sid,tid:r.tid,cat:'Revisão',revId:r.id});const c=$('#rRev');if(c){c.checked=false;$('#rRevs').classList.add('hidden')}},
  /* history */
  hiPer:x=>{U.hi.per=+x;render()}, stPer:x=>{U.st.per=+x;render()},
  sesEdit:x=>openRegister({edit:x}),
  sesDel:x=>{if(!confirm('Excluir este registro de estudo?'))return;const s=S.sessions.find(y=>y.id===x);unfeedCycle(s,S.plans.find(p=>p.id===s.plan));S.sessions=S.sessions.filter(y=>y.id!==x);S.reviews=S.reviews.filter(r=>r.ses!==x||r.status!=='prog');save();render()},
  /* register modal */
  rDm:x=>{RM.dm=x;$('#rdm').innerHTML=regDateSeg();$('#rDate').classList.toggle('hidden',x!=='x')},
  rRevDel:x=>{RM.revs.splice(+x,1);$('#rRevs').innerHTML=revChips()},
  rRevAdd:()=>{const v=+$('#rRevAdd').value;if(v>0&&!RM.revs.includes(v)){RM.revs.push(v);RM.revs.sort((a,b)=>a-b)}$('#rRevs').innerHTML=revChips();$('#rRevAdd').focus()},
  regSave,
  /* mocks */
  mockNew:()=>openMock(), mockEdit:(x,el,e)=>{e.stopPropagation();openMock(x)}, mockSave,
  mockDel:(x,el,e)=>{e.stopPropagation();if(!confirm('Excluir este simulado?'))return;S.mocks=S.mocks.filter(m=>m.id!==x);save();render()},
  mockOpen:(x,el,e)=>{if(e.target.closest('button'))return;U.mk.open=U.mk.open===x?null:x;render()},
  /* library */
  guide:x=>{const g=GUIDES[x];openModal(mHead(g.t,g.d)+`<div class="mb guide" style="line-height:1.7">${g.b}</div><div class="mf"><button class="btn b-acc" data-a="close">Entendi</button></div>`)},
  libNew:()=>form('Adicionar material',[{label:'Título',value:''},{label:'Link (opcional)',value:'',ph:'https://…'},{label:'Tipo',type:'select',value:'PDF',options:['PDF','Videoaula','Livro','Caderno','Questões','Outro'].map(x=>[x,x])},{label:'Disciplina',type:'select',value:'',options:[['','Geral'],...P().subjects.map(s=>[s.id,s.name])]}],v=>{if(!v[0])return false;S.library.push({id:uid(),plan:P().id,title:v[0],url:/^https?:\/\//.test(v[1])?v[1]:(v[1]?'https://'+v[1]:''),type:v[2],sid:v[3]})}),
  libDel:x=>{S.library=S.library.filter(m=>m.id!==x);save();render()},
  /* prefs */
  catAdd:()=>{const v=$('#catIn').value.trim();if(v&&!S.categories.includes(v))S.categories.push(v);save();render()},
  catDel:x=>{if(S.categories.length<=1)return;S.categories.splice(+x,1);save();render()},
  export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download=`rumo-backup-${today()}.json`;a.click()},
  demo:()=>{if(!confirm('Adicionar dados de exemplo (40 dias de estudos, revisões e simulados) ao plano ativo?'))return;demo();toast('Dados de exemplo carregados');go('home');render()},
  wipe:()=>{if(!confirm('Apagar TODOS os dados do Rumo neste navegador? Isso não pode ser desfeito.'))return;localStorage.removeItem(KEY);localStorage.removeItem(TKEY);S=seed();save();timerReset();go('home');render()},
  /* timer */
  tOpen:()=>{T.open=!T.open;tSave();renderFab()},
  tMode:x=>{if(T.run||T.acc){if(!confirm('Trocar o modo zera o cronômetro atual. Continuar?'))return}T.mode=x;timerReset()},
  tPlay:()=>{if(T.run){T.acc+=Date.now()-T.start;T.run=false}else{if(T.mode==='pomo'&&T.phase==='b'){T.phase='f';T.bStart=0;T.pf0=T.acc}T.start=Date.now();T.run=true}tSave();renderFab()},
  tReset:()=>{if(tEl()>60000&&!confirm('Zerar o cronômetro sem registrar?'))return;timerReset()},
  tFinish:()=>{if(T.run){T.acc+=Date.now()-T.start;T.run=false}T.bStart=0;tSave();openRegister({sid:T.sid,tid:T.tid,min:tEl()/60000,fromTimer:true});renderFab()},
  formSave:()=>{const v=FORM.fields.map((f,i)=>{const e=$('#ff'+i);return e?e.value.trim():''});if(FORM.onSave(v)===false)return toast('Preencha os campos obrigatórios');save();closeModal();render()},
};
function parseLines(txt){const out=[];String(txt||'').split('\n').forEach(l=>{const m=l.match(/^\s*[-–•*]\s*(.+)/);if(m&&out.length){out[out.length-1].subs.push({id:uid(),name:m[1].trim(),done:false})}else if(l.trim())out.push(mkTopic(l.trim().replace(/^\d+[.)]\s*/,'')))});return out}
function parseImport(txt){return String(txt).split('\n').map(l=>l.split(':')).filter(p=>p[0].trim()&&p[1]).map(([n,...r])=>[n.trim(),r.join(':').split(/;/).map(x=>x.trim()).filter(Boolean)])}
function demo(){
  const p=P(),cats=['Teoria','Questões','Teoria + Questões','Revisão','Lei seca','Videoaula'],rnd=n=>Math.floor(Math.random()*n);
  for(let i=40;i>=0;i--){if(Math.random()<.18)continue;const d=addDays(today(),-i);const n=1+rnd(3);
    for(let k=0;k<n;k++){const s=p.subjects[rnd(p.subjects.length)];const L=subjLeaves(s).filter(l=>!l.t.done);const lf=L[0]||subjLeaves(s)[0];const min=30+rnd(7)*10;const cat=cats[rnd(cats.length)];
      const q=/Quest/.test(cat)||Math.random()<.4?8+rnd(30):0;const ok=Math.round(q*(.5+Math.random()*.45));
      const x={id:uid(),plan:p.id,date:d,created:Date.now()-i*864e5+k,cat,sid:s.id,tid:lf?.t.id||'',min,ok,err:q-ok,pg0:cat==='Teoria'?10+rnd(50):0,pg1:0,vt:cat==='Videoaula'?'Aula '+(1+rnd(20)):'',v0:cat==='Videoaula'?'00:00:00':'',v1:cat==='Videoaula'?`00:${pad(20+rnd(30))}:00`:'',material:Math.random()<.4?'PDF aula '+(1+rnd(12)):'',comment:Math.random()<.15?'Errei por falta de atenção nos detalhes da letra da lei.':'',countPlan:i<4};
      if(x.pg0)x.pg1=x.pg0+5+rnd(25);
      if(x.countPlan)x.cyc=feedCycle(s.id,min,p);
      S.sessions.push(x);
      if(lf&&Math.random()<.6){setDone(s,lf.t,true,d);S.prefs.revs.forEach(r=>{const rd=addDays(d,r);S.reviews.push({id:uid(),plan:p.id,sid:s.id,tid:lf.t.id,date:rd,days:r,status:rd<today()?(Math.random()<.7?'done':Math.random()<.5?'ign':'prog'):'prog',ses:x.id})})}
    }}
  [28,14,3].forEach((ago,j)=>S.mocks.push({id:uid(),plan:p.id,date:addDays(today(),-ago),name:`Simulado ${pad(j+1)}`,style:j===1?'ce':'me',banca:['FCC','Cebraspe','FGV'][j],time:'03:30',rows:p.subjects.map(s=>{const q=5+rnd(10);return {sid:s.id,peso:1,q,ok:Math.round(q*(.45+j*.1+Math.random()*.25))}}).map(r=>({...r,ok:Math.min(r.q,r.ok)}))}));
  S.reminders.push({id:uid(),text:'Baixar o edital atualizado',done:false},{id:uid(),text:'Separar 2h no sábado para simulado',done:false});
  save();
}

/* =========================================================
   EVENTS
   ========================================================= */
document.addEventListener('click',e=>{
  if(e.target.dataset&&e.target.dataset.ov){closeModal();return}
  const el=e.target.closest('[data-a]');
  if(!el){if(planMenu&&!e.target.closest('.drop')){planMenu=false;renderSide()}if(!e.target.closest('.side')&&!e.target.closest('[data-a="sideTog"]'))$('#side').classList.remove('open');return}
  const fn=A[el.dataset.a];if(!fn)return;
  if(el.tagName==='BUTTON')e.preventDefault();
  fn(el.dataset.x,el,e);
});
document.addEventListener('change',e=>{
  const el=e.target,c=el.dataset.c,x=el.dataset.x;
  if(el.dataset.p){const k=el.dataset.p;S.prefs[k]=k==='quote'?el.value:k==='revs'?el.value.split(/[,; ]+/).map(Number).filter(n=>n>0).sort((a,b)=>a-b):Math.max(1,+el.value||1);save();toast('Preferência salva');return}
  if(el.dataset.e){const [i,k]=el.dataset.e.split('|');EC[+i][k]=k==='min'?+el.value:el.value;$('#ecTot').textContent=fmtMin(sum(EC,i=>i.min));return}
  if(!c)return;
  switch(c){
    case 'remTog':{const r=S.reminders.find(y=>y.id===x);r.done=el.checked;save();render();break}
    case 'topTog':{const [sid,tid]=x.split('|');const s=subj(sid);setDone(s,findTopic(s,tid),el.checked);if(el.checked)S.hint=false;save();render();break}
    case 'edSort':U.ed.sort=el.value;render();break;
    case 'edShow':U.ed.show=el.value;render();break;
    case 'rvSid':U.rv.sid=el.value;render();break;
    case 'hiSid':U.hi.sid=el.value;render();break;
    case 'hiCat':U.hi.cat=el.value;render();break;
    case 'rSid':{const s=subj(el.value);$('#rTid').innerHTML=topicOpts(s,s&&suggestTopic(s)?.id);break}
    case 'rCat':if(el.value==='__new'){const n=prompt('Nome da nova categoria:');if(n&&n.trim()){if(!S.categories.includes(n.trim()))S.categories.push(n.trim());save();el.insertAdjacentHTML('afterbegin',`<option>${esc(n.trim())}</option>`);el.value=n.trim()}else el.selectedIndex=0}break;
    case 'rRev':$('#rRevs').classList.toggle('hidden',!el.checked);break;
    case 'mStyle':SM.style=el.value;mockRefresh();break;
    case 'tSid':{T.sid=el.value;const s=subj(T.sid);T.tid=s&&suggestTopic(s)?.id||'';tSave();renderFab();break}
    case 'tTid':T.tid=el.value;tSave();break;
    case 'import':{const f=el.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(d.v!==2||!d.plans)throw 0;S=d;save();toast('Backup importado ✓');render()}catch(_){toast('Arquivo de backup inválido')}});break}
  }
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset.w){$('#wv-'+el.dataset.w).textContent=el.value;return}
  if(el.dataset.m){const [i,k]=el.dataset.m.split('|');SM.rows[+i][k]=el.value;mockRefresh();return}
  const k=el.dataset.i;if(!k)return;
  if(k==='rCom'){$('#rComN').textContent=el.value.length+'/500';return}
  const pos=el.selectionStart;
  if(k==='edq')U.ed.q=el.value;if(k==='ccq')U.cc.q=el.value;
  render();const n=document.querySelector(`[data-i="${k}"]`);if(n){n.focus();n.setSelectionRange(pos,pos)}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&MODAL)closeModal();
  if(e.key==='Enter'&&e.target.dataset.enter){e.preventDefault();A[e.target.dataset.enter](e.target.dataset.x,e.target,e)}
});
window.addEventListener('hashchange',()=>{$('#side').classList.remove('open');render();window.scrollTo(0,0)});
render();
})();
