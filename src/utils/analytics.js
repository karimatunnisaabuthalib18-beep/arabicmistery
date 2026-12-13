import {games,chapterQuestions} from '../data/challenges.js';
import {stats,chapterStats} from './rewards.js';
import {rooms} from '../data/story.js';

export const DEFAULT_KKM=70;
export const INACTIVE_DAYS=7;
export const MAX_XP=5500;
export const ranks=[[0,'Novice Explorer'],[1000,'Junior Detective'],[2000,'Mystery Solver'],[3000,'Master Detective'],[4500,'Legendary Guardian']];

/** Hasil satu soal -> status mudah dibaca. XP: 100 mandiri, 90 salah sekali, 80/60/40 memakai bantuan Nuri level 1/2/3. */
export function outcome(r){
  if(!r)return {status:'belum',label:'Belum dikerjakan',hint:0};
  if(r.independent)return {status:'mandiri',label:'Benar mandiri',hint:0};
  const hint={80:1,60:2,40:3}[r.xp]||0;
  if(hint)return {status:'bantuan',label:`Dengan bantuan Nuri (level ${hint})`,hint};
  return {status:'salah',label:'Sempat salah, lalu benar',hint:0};
}

const gameIndex=q=>Number(String(q.id).split('-')[0]);
export const allQuestions=()=>Array.from({length:5},(_,i)=>chapterQuestions(i)).flat();

export function nextRank(xp){
  const cur=[...ranks].reverse().find(r=>xp>=r[0])||ranks[0];
  const next=ranks.find(r=>r[0]>xp);
  return {current:cur[1],next:next?next[1]:null,from:cur[0],to:next?next[0]:null,pct:next?Math.round((xp-cur[0])/(next[0]-cur[0])*100):100};
}

/** Penguasaan per mini game (topik) untuk satu siswa. */
export function gameMastery(p){
  return games.map((g,gi)=>{
    const qs=allQuestions().filter(q=>gameIndex(q)===gi);
    const rs=qs.map(q=>p.gameResults?.[q.id]).filter(Boolean);
    const independent=rs.filter(r=>r.independent).length;
    const helped=rs.filter(r=>outcome(r).status==='bantuan').length;
    const xp=rs.reduce((s,r)=>s+r.xp,0);
    return {index:gi,title:g.title,chapter:g.chapter,total:qs.length,attempted:rs.length,independent,helped,
      pct:rs.length?Math.round(independent/rs.length*100):null,avgXp:rs.length?Math.round(xp/rs.length):null};
  });
}

export function studentStatus(p){
  const s=stats(p);
  if(s.count===0)return 'Belum mulai';
  if(s.count===55)return 'Selesai';
  return 'Sedang berjalan';
}

export const daysSince=(iso,now=Date.now())=>{const t=Date.parse(iso);return Number.isFinite(t)?Math.floor((now-t)/864e5):null;};
export const lastActiveOf=p=>p.lastActive||[...(p.history||[])].map(h=>h.date).sort().at(-1)||p.createdAt||null;

/** Saran belajar untuk siswa. */
export function recommendation(p){
  const s=stats(p),m=gameMastery(p);
  if(s.count===0)return 'Mulai dari Chapter 1: jelajahi ruangan, temukan petunjuk, lalu selesaikan tantangan.';
  if(s.count===55){
    const weak=m.filter(x=>x.pct!==null&&x.pct<70).sort((a,b)=>a.pct-b.pct)[0];
    return weak?`Misi selesai! Ulangi "${weak.title}" supaya nilai mandirimu naik.`:'Hebat, semua materi sudah kamu kuasai. Cetak sertifikatmu!';
  }
  const weak=m.filter(x=>x.attempted>=3&&x.pct<60).sort((a,b)=>a.pct-b.pct)[0];
  if(weak)return `Perlu latihan: "${weak.title}". Dengarkan pelafalan lagi di Buku Kosakata sebelum mengulang.`;
  const ch=s.chapters.findIndex(c=>!c.done);
  return `Lanjutkan ke Chapter ${ch+1}: ${rooms[ch][0]} (${rooms[ch][1]}).`;
}

export const gradeXp=p=>stats(p).xp/MAX_XP*100;

/** Baris ringkas per siswa untuk tabel/CSV. */
export function studentRow(p,kkm=DEFAULT_KKM,now=Date.now()){
  const s=stats(p),last=lastActiveOf(p),idle=daysSince(last,now);
  const done=s.chapters.filter(c=>c.done).length;
  let verdict='-';
  if(s.count>0)verdict=s.grade>=kkm?'Tuntas':(s.count===55?'Remedial':'Belum tuntas');
  return {id:p.id,name:p.name,classroom:p.classroom||'',xp:s.xp,stars:s.stars,grade:s.grade,gradeXp:gradeXp(p),
    chapters:done,count:s.count,independent:s.independent,status:studentStatus(p),verdict,rank:s.rank,last,idle};
}

/** Alasan siswa perlu perhatian guru. */
export function attention(p,kkm=DEFAULT_KKM,now=Date.now()){
  const r=studentRow(p,kkm,now),why=[];
  if(r.count===0&&r.idle!==null&&r.idle>=1)why.push('Belum mengerjakan tantangan apa pun');
  if(r.count>0&&r.count<55&&r.idle!==null&&r.idle>=INACTIVE_DAYS)why.push(`Tidak aktif ${r.idle} hari`);
  if(r.count>=10&&r.grade<kkm*0.7)why.push(`Nilai mandiri rendah (${r.grade.toFixed(0)})`);
  const helpRate=r.count?(r.count-r.independent)/r.count:0;
  if(r.count>=10&&helpRate>0.7)why.push('Sering memakai bantuan Nuri');
  if(r.count===55&&r.grade<kkm)why.push('Selesai tetapi di bawah KKM, butuh remedial');
  return why;
}

export function classSummary(profiles,kkm=DEFAULT_KKM,now=Date.now()){
  const rows=profiles.map(p=>studentRow(p,kkm,now));
  const started=rows.filter(r=>r.count>0),finished=rows.filter(r=>r.count===55);
  const avg=(arr,k)=>arr.length?arr.reduce((s,r)=>s+r[k],0)/arr.length:0;
  const chapterDone=Array.from({length:5},(_,i)=>profiles.filter(p=>chapterStats(p,i).done).length);
  const chapterAvg=Array.from({length:5},(_,i)=>{const cs=profiles.map(p=>chapterStats(p,i)).filter(c=>c.count>0);return cs.length?cs.reduce((s,c)=>s+c.grade,0)/cs.length:null;});
  const bins=[['0–39',0,40],['40–59',40,60],['60–69',60,70],['70–79',70,80],['80–89',80,90],['90–100',90,101]].map(([label,a,b])=>({label,n:started.filter(r=>r.grade>=a&&r.grade<b).length}));
  const rankCount=ranks.map(([,name])=>({name,n:rows.filter(r=>r.rank===name).length}));
  const needAttention=profiles.map(p=>({p,why:attention(p,kkm,now)})).filter(x=>x.why.length);
  return {total:rows.length,started:started.length,notStarted:rows.length-started.length,finished:finished.length,
    avgXp:avg(started,'xp'),avgGrade:avg(started,'grade'),avgStars:avg(started,'stars'),
    tuntas:started.filter(r=>r.grade>=kkm).length,tuntasPct:started.length?started.filter(r=>r.grade>=kkm).length/started.length*100:0,
    chapterDone,chapterAvg,bins,rankCount,needAttention,rows};
}

/** Analisis butir soal lintas siswa. */
export function itemAnalysis(profiles){
  return allQuestions().map(q=>{
    const rs=profiles.map(p=>p.gameResults?.[q.id]).filter(Boolean);
    const n=rs.length,independent=rs.filter(r=>r.independent).length;
    const wrong=rs.filter(r=>outcome(r).status==='salah').length,helped=rs.filter(r=>outcome(r).status==='bantuan').length;
    const pct=n?independent/n*100:null;
    const level=pct===null?'-':pct<40?'Sulit':pct<70?'Sedang':'Mudah';
    return {id:q.id,chapter:q.chapter,game:q.game,type:q.type,prompt:q.prompt,meaning:q.meaning,n,independent,wrong,helped,
      avgXp:n?rs.reduce((s,r)=>s+r.xp,0)/n:null,pct,level};
  });
}

/** Rekap per mini game lintas siswa (topik mana yang lemah di kelas). */
export function topicAnalysis(profiles){
  return games.map((g,gi)=>{
    const ms=profiles.map(p=>gameMastery(p)[gi]).filter(m=>m.attempted>0);
    const att=ms.reduce((s,m)=>s+m.attempted,0),ind=ms.reduce((s,m)=>s+m.independent,0);
    return {index:gi,title:g.title,chapter:g.chapter,students:ms.length,pct:att?ind/att*100:null};
  });
}

/** Detail satu siswa per chapter, per soal. */
export function studentDetail(p){
  return Array.from({length:5},(_,i)=>({chapter:i,title:rooms[i][0],topic:rooms[i][1],stats:chapterStats(p,i),
    questions:chapterQuestions(i).map(q=>({...q,outcome:outcome(p.gameResults?.[q.id]),xp:p.gameResults?.[q.id]?.xp??null}))}));
}

/** Hapus hasil satu chapter (untuk remedial / ulang). */
export function resetChapter(p,i){
  const ids=new Set(chapterQuestions(i).map(q=>q.id));
  const gameResults=Object.fromEntries(Object.entries(p.gameResults||{}).filter(([id])=>!ids.has(id)));
  const attempts={...p.attempts};delete attempts[i];
  const gameDrafts=Object.fromEntries(Object.entries(p.gameDrafts||{}).filter(([id])=>!ids.has(id)));
  return {...p,gameResults,attempts,gameDrafts,xp:stats({gameResults}).xp};
}

/* ---------- CSV ---------- */
const guard=v=>{const s=String(v??'');return /^[=+\-@\t\r]/.test(s)?"'"+s:s;};
export const csvCell=v=>{const s=guard(v);return /[",\n\r;]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;};
export const toCSV=(header,rows)=>'\ufeff'+[header,...rows].map(r=>r.map(csvCell).join(',')).join('\r\n');
export function rekapCSV(profiles,kkm=DEFAULT_KKM,now=Date.now()){
  const head=['Nama','Kelas','Status','XP','Bintang (maks 15)','Tantangan (maks 55)','Benar mandiri','Nilai mandiri','Nilai XP','Chapter selesai (maks 5)','Keterangan KKM '+kkm,'Peringkat','Terakhir aktif'];
  return toCSV(head,profiles.map(p=>{const r=studentRow(p,kkm,now);return [r.name,r.classroom,r.status,r.xp,r.stars,r.count,r.independent,r.grade.toFixed(1),r.gradeXp.toFixed(1),r.chapters,r.verdict,r.rank,r.last?new Date(r.last).toLocaleString('id-ID'):''];}));
}
export function itemCSV(profiles){
  return toCSV(['Chapter','Mini game','Soal','Arti','Jumlah siswa','Benar mandiri','Sempat salah','Pakai bantuan','Rata-rata XP','% mandiri','Tingkat'],
    itemAnalysis(profiles).map(a=>[a.chapter+1,a.game,a.prompt,a.meaning,a.n,a.independent,a.wrong,a.helped,a.avgXp===null?'':a.avgXp.toFixed(0),a.pct===null?'':a.pct.toFixed(0),a.level]));
}
export function detailCSV(profiles){
  const rows=[];
  for(const p of profiles)for(const ch of studentDetail(p))for(const q of ch.questions)
    rows.push([p.name,p.classroom||'',ch.chapter+1,q.game,q.prompt,q.meaning,q.outcome.label,q.xp??'']);
  return toCSV(['Nama','Kelas','Chapter','Mini game','Soal','Arti','Hasil','XP'],rows);
}

/* ---------- Ekspor / impor berkas siswa ---------- */
export const FILE_TYPE='arabic-mystery-profiles';
export const exportEnvelope=profiles=>JSON.stringify({type:FILE_TYPE,version:1,exportedAt:new Date().toISOString(),profiles:profiles.map(({teacherNote,...rest})=>rest)});

const validIds=()=>new Set(allQuestions().map(q=>q.id));
function cleanProfile(raw,ids){
  if(!raw||typeof raw!=='object'||typeof raw.id!=='string'||!raw.id||raw.id.length>80)return null;
  const name=String(raw.name||'').trim().slice(0,30);if(!name)return null;
  const gameResults={};
  for(const [id,r] of Object.entries(raw.gameResults||{})){
    if(!ids.has(id)||!r||typeof r!=='object')continue;
    const xp=Number(r.xp);if(!Number.isFinite(xp)||xp<0||xp>100)continue;
    gameResults[id]={xp,independent:!!r.independent};
  }
  const history=(Array.isArray(raw.history)?raw.history:[]).slice(0,200).map(h=>({chapter:Number(h.chapter),date:String(h.date||''),xp:Number(h.xp)||0,grade:Number(h.grade)||0,stars:Math.max(0,Math.min(3,Number(h.stars)||0))})).filter(h=>Number.isInteger(h.chapter)&&h.chapter>=0&&h.chapter<5);
  const plain=v=>v&&typeof v==='object'&&!Array.isArray(v)?JSON.parse(JSON.stringify(v)):undefined;
  const out={id:raw.id,name,avatar:raw.avatar==='female'?'female':'male',stage:raw.stage==='map'?'map':'prologue',
    scene:Math.max(0,Math.min(3,Number(raw.scene)||0)),createdAt:String(raw.createdAt||new Date().toISOString()),
    lastActive:raw.lastActive?String(raw.lastActive):undefined,classroom:String(raw.classroom||'').slice(0,30),gameResults,history};
  const ex=plain(raw.exploration);if(ex)out.exploration=ex;
  out.xp=stats({gameResults}).xp;
  return out;
}
export function parseImport(text){
  if(typeof text!=='string'||text.length>3e6)return {error:'Berkas terlalu besar atau tidak terbaca.'};
  let j;try{j=JSON.parse(text);}catch{return {error:'Berkas bukan JSON yang valid.'};}
  if(!j||j.type!==FILE_TYPE||!Array.isArray(j.profiles))return {error:'Ini bukan berkas laporan Arabic Mystery.'};
  const ids=validIds();
  const profiles=j.profiles.slice(0,200).map(p=>cleanProfile(p,ids)).filter(Boolean);
  if(!profiles.length)return {error:'Tidak ada data siswa yang valid di berkas ini.'};
  return {profiles};
}
/** Gabungkan: id sama -> pakai yang progresnya lebih banyak, pertahankan kelas & catatan guru. */
export function mergeImported(data,incoming){
  let added=0,updated=0,kept=0;
  let profiles=[...data.profiles];
  for(const inc of incoming){
    const i=profiles.findIndex(p=>p.id===inc.id);
    if(i<0){profiles.push(inc);added++;continue;}
    const cur=profiles[i],a=stats(cur),b=stats(inc);
    if(b.count>a.count||(b.count===a.count&&b.xp>a.xp)||(b.count===a.count&&b.xp===a.xp&&String(inc.lastActive||'')>String(cur.lastActive||''))){
      profiles[i]={...cur,...inc,classroom:cur.classroom||inc.classroom,teacherNote:cur.teacherNote,attempts:cur.attempts,gameDrafts:cur.gameDrafts};updated++;
    }else kept++;
  }
  return {data:{...data,profiles},added,updated,kept};
}

/* ---------- PIN guru (kunci lokal, bukan keamanan server) ---------- */
export async function hashPin(pin,salt){
  const text=`${salt}:${pin}`;
  try{
    if(globalThis.crypto?.subtle){
      const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
      return 'sha256:'+[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
    }
  }catch{/* gunakan cadangan */}
  return 'plain:'+text;
}
export const randomCode=(len=8)=>{
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let out='';
  const bytes=globalThis.crypto?.getRandomValues?globalThis.crypto.getRandomValues(new Uint8Array(len)):Array.from({length:len},()=>Math.floor(Math.random()*256));
  for(const b of bytes)out+=chars[b%chars.length];
  return out;
};
export const validPin=pin=>/^\d{4,8}$/.test(pin);
