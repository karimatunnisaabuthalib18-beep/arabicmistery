import React,{useState,useMemo} from 'react';
import {stats} from '../utils/rewards.js';
import {rooms} from '../data/story.js';
import {patchProfile} from '../utils/storage.js';
import {DEFAULT_KKM,classSummary,studentRow,studentDetail,gameMastery,itemAnalysis,topicAnalysis,attention,resetChapter,rekapCSV,itemCSV,detailCSV,exportEnvelope,parseImport,mergeImported,hashPin,randomCode,validPin,recommendation} from '../utils/analytics.js';
import {downloadText,safeName,dateStamp} from '../utils/download.js';
import {Metric,Stars,Bar,fmt,dateTime,idleText,tone} from '../components/DashboardBits.jsx';

const TABS=[['ringkasan','📊 Ringkasan'],['siswa','👥 Siswa'],['soal','🧩 Analisis soal'],['data','📁 Ekspor & impor'],['atur','⚙ Pengaturan']];
const sortFns={nama:(a,b)=>a.name.localeCompare(b.name,'id'),xp:(a,b)=>b.xp-a.xp,nilai:(a,b)=>b.grade-a.grade,aktif:(a,b)=>(a.idle??9999)-(b.idle??9999)};

/* ---------- Gerbang PIN ---------- */
function Gate({teacher,setData,onUnlock,onBack}){
  const [mode,setMode]=useState(teacher?'login':'setup');
  const [f,setF]=useState({teacherName:'',className:'',pin:'',pin2:'',pinNow:'',code:''});
  const [err,setErr]=useState(''),[recovery,setRecovery]=useState('');
  const set=k=>e=>setF({...f,[k]:e.target.value});

  async function create(e){
    e.preventDefault();setErr('');
    if(!validPin(f.pin))return setErr('PIN harus 4–8 angka.');
    if(f.pin!==f.pin2)return setErr('Konfirmasi PIN tidak sama.');
    const salt=randomCode(10),code=randomCode(8);
    const t={salt,pinHash:await hashPin(f.pin,salt),recoveryHash:await hashPin(code,salt),teacherName:f.teacherName.trim().slice(0,40),className:f.className.trim().slice(0,30),kkm:DEFAULT_KKM};
    setData(d=>({...d,teacher:t}));setRecovery(code);
  }
  async function login(e){
    e.preventDefault();setErr('');
    if(await hashPin(f.pinNow,teacher.salt)===teacher.pinHash)onUnlock();else setErr('PIN salah.');
  }
  async function reset(e){
    e.preventDefault();setErr('');
    if(!validPin(f.pin)||f.pin!==f.pin2)return setErr('PIN baru harus 4–8 angka dan konfirmasinya sama.');
    if(await hashPin(f.code.trim().toUpperCase(),teacher.salt)!==teacher.recoveryHash)return setErr('Kode pemulihan salah.');
    const pinHash=await hashPin(f.pin,teacher.salt);
    setData(d=>({...d,teacher:{...d.teacher,pinHash}}));onUnlock();
  }

  if(recovery)return <section className="panel narrow"><span className="eyebrow">DASBOR GURU</span><h2>PIN dibuat ✓</h2>
    <p>Simpan <b>kode pemulihan</b> ini di tempat aman. Kode hanya ditampilkan sekali dan dipakai jika Anda lupa PIN.</p>
    <p className="arabic dash-code" dir="ltr">{recovery}</p>
    <div className="actions"><button className="primary" onClick={onUnlock}>Saya sudah menyimpan, buka dasbor</button></div></section>;

  return <section className="panel narrow"><span className="eyebrow">DASBOR GURU</span>
    {mode==='setup'&&<><h2>Buat PIN Guru</h2><p className="muted">Dasbor guru berisi data seluruh siswa di perangkat ini. Buat PIN agar siswa tidak membukanya.</p>
      <form onSubmit={create}>
        <label htmlFor="tn">Nama guru</label><input id="tn" value={f.teacherName} onChange={set('teacherName')} maxLength={40} placeholder="Contoh: Bu Karimatun"/>
        <label htmlFor="tc">Nama kelas / mata pelajaran</label><input id="tc" value={f.className} onChange={set('className')} maxLength={30} placeholder="Contoh: VII-A"/>
        <label htmlFor="tp">PIN (4–8 angka)</label><input id="tp" type="password" inputMode="numeric" autoComplete="new-password" value={f.pin} onChange={set('pin')} maxLength={8}/>
        <label htmlFor="tp2">Ulangi PIN</label><input id="tp2" type="password" inputMode="numeric" autoComplete="new-password" value={f.pin2} onChange={set('pin2')} maxLength={8}/>
        {err&&<p role="alert" className="hint-text">{err}</p>}
        <div className="actions"><button type="button" onClick={onBack}>Kembali</button><button className="primary">Buat PIN & masuk</button></div>
      </form></>}
    {mode==='login'&&<><h2>Masuk Dasbor Guru</h2>{teacher.teacherName&&<p className="muted">{teacher.teacherName}{teacher.className?` • ${teacher.className}`:''}</p>}
      <form onSubmit={login}><label htmlFor="tl">PIN</label>
        <input id="tl" type="password" inputMode="numeric" autoComplete="current-password" autoFocus value={f.pinNow} onChange={set('pinNow')} maxLength={8}/>
        {err&&<p role="alert" className="hint-text">{err}</p>}
        <div className="actions"><button type="button" onClick={onBack}>Kembali</button><button type="button" onClick={()=>{setErr('');setMode('reset')}}>Lupa PIN</button><button className="primary">Masuk</button></div></form></>}
    {mode==='reset'&&<><h2>Atur Ulang PIN</h2><form onSubmit={reset}>
      <label htmlFor="rc">Kode pemulihan</label><input id="rc" value={f.code} onChange={set('code')} maxLength={8} autoCapitalize="characters"/>
      <label htmlFor="rp">PIN baru</label><input id="rp" type="password" inputMode="numeric" value={f.pin} onChange={set('pin')} maxLength={8}/>
      <label htmlFor="rp2">Ulangi PIN baru</label><input id="rp2" type="password" inputMode="numeric" value={f.pin2} onChange={set('pin2')} maxLength={8}/>
      {err&&<p role="alert" className="hint-text">{err}</p>}
      <div className="actions"><button type="button" onClick={()=>setMode('login')}>Batal</button><button className="primary">Simpan PIN baru</button></div></form></>}
    <p className="version-note">PIN ini adalah kunci lokal di browser, bukan sistem keamanan server. Cadangkan data secara berkala lewat menu Ekspor & impor.</p>
  </section>;
}

/* ---------- Tab Ringkasan ---------- */
function Overview({profiles,kkm,open}){
  const c=useMemo(()=>classSummary(profiles,kkm),[profiles,kkm]);
  const topics=useMemo(()=>topicAnalysis(profiles).filter(t=>t.pct!==null).sort((a,b)=>a.pct-b.pct),[profiles]);
  const maxBin=Math.max(1,...c.bins.map(b=>b.n));
  if(!profiles.length)return <p className="muted">Belum ada siswa. Siswa muncul di sini setelah memulai permainan di perangkat ini, atau setelah Anda mengimpor berkas laporan mereka.</p>;
  return <>
    <div className="reward-grid">
      <Metric label="Jumlah siswa" value={c.total}/><Metric label="Sudah mulai" value={c.started} note={`${c.notStarted} belum`}/>
      <Metric label="Menamatkan 55 soal" value={c.finished}/><Metric label="Rata-rata nilai mandiri" value={fmt(c.avgGrade,1)}/>
      <Metric label={`Tuntas (KKM ${kkm})`} value={`${fmt(c.tuntasPct)}%`} note={`${c.tuntas} dari ${c.started} siswa`}/><Metric label="Rata-rata XP" value={fmt(c.avgXp)}/>
    </div>
    <h3>Ketuntasan per chapter</h3>
    {rooms.map((r,i)=><div className="dash-row" key={i}>
      <div className="dash-row-label"><b>{i+1}. {r[0]}</b><small>{r[1]} • rata-rata nilai {fmt(c.chapterAvg[i],0)}</small></div>
      <Bar pct={c.total?c.chapterDone[i]/c.total*100:0} tone="good" label={`Chapter ${i+1}`}/><strong className="dash-pct">{c.chapterDone[i]}/{c.total}</strong></div>)}
    <h3>Sebaran nilai mandiri</h3>
    <div className="dash-hist" role="img" aria-label="Histogram sebaran nilai">{c.bins.map(b=><div key={b.label}><span style={{height:`${b.n/maxBin*100}%`}} className={b.label==='0–39'||b.label==='40–59'?'low':b.label==='60–69'?'mid':'good'}>{b.n}</span><small>{b.label}</small></div>)}</div>
    <h3>Materi paling lemah di kelas</h3>
    {topics.length?topics.slice(0,5).map(t=><div className="dash-row" key={t.index}><div className="dash-row-label"><b>{t.title}</b><small>Chapter {t.chapter+1} • {t.students} siswa</small></div><Bar pct={t.pct} label={t.title}/><strong className="dash-pct">{fmt(t.pct)}%</strong></div>):<p className="muted">Belum ada data.</p>}
    <h3>Siswa perlu perhatian ({c.needAttention.length})</h3>
    {c.needAttention.length?c.needAttention.map(({p,why})=><div className="room dash-alert" key={p.id}><div><b>{p.name}{p.classroom?` (${p.classroom})`:''}</b><small>{why.join(' • ')}</small></div><button onClick={()=>open(p.id)}>Lihat</button></div>):<p className="muted">Tidak ada siswa yang perlu perhatian khusus saat ini. 🎉</p>}
    <h3>Sebaran peringkat</h3>
    <div className="dash-badges">{c.rankCount.map(r=><span key={r.name} className={r.n?'got':'nope'}>{r.name}: {r.n}</span>)}</div>
  </>;
}

/* ---------- Tab Siswa + detail ---------- */
function Students({data,setData,kkm,selected,setSelected}){
  const [q,setQ]=useState(''),[cls,setCls]=useState(''),[sort,setSort]=useState('nama');
  const rows=useMemo(()=>data.profiles.map(p=>studentRow(p,kkm)),[data.profiles,kkm]);
  const classes=[...new Set(data.profiles.map(p=>p.classroom).filter(Boolean))].sort();
  const list=rows.filter(r=>(!cls||r.classroom===cls)&&r.name.toLowerCase().includes(q.trim().toLowerCase())).sort(sortFns[sort]);
  const p=data.profiles.find(x=>x.id===selected);
  if(p)return <Detail key={p.id} p={p} data={data} setData={setData} kkm={kkm} onBack={()=>setSelected(null)}/>;
  return <>
    <div className="dash-filters no-print">
      <input aria-label="Cari nama siswa" placeholder="Cari nama…" value={q} onChange={e=>setQ(e.target.value)}/>
      <select aria-label="Filter kelas" value={cls} onChange={e=>setCls(e.target.value)}><option value="">Semua kelas</option>{classes.map(c=><option key={c}>{c}</option>)}</select>
      <select aria-label="Urutkan" value={sort} onChange={e=>setSort(e.target.value)}><option value="nama">Urut nama</option><option value="xp">XP tertinggi</option><option value="nilai">Nilai tertinggi</option><option value="aktif">Terakhir aktif</option></select>
    </div>
    {list.length?<div className="dash-table-wrap"><table className="dash-table"><thead><tr><th>Nama</th><th>Kelas</th><th>Status</th><th>XP</th><th>Nilai</th><th>★</th><th>Soal</th><th>Terakhir aktif</th><th>KKM {kkm}</th></tr></thead>
      <tbody>{list.map(r=><tr key={r.id}><td><button className="link-btn" onClick={()=>setSelected(r.id)}>{r.name}</button></td><td>{r.classroom||'–'}</td><td>{r.status}</td><td>{r.xp}</td><td><b className={'pill '+tone(r.count?r.grade:null)}>{r.count?fmt(r.grade,0):'–'}</b></td><td>{r.stars}/15</td><td>{r.count}/55</td><td>{idleText(r.idle)}</td><td>{r.verdict}</td></tr>)}</tbody></table></div>
      :<p className="muted">Tidak ada siswa yang cocok.</p>}
  </>;
}

function Detail({p,data,setData,kkm,onBack}){
  const s=stats(p),row=studentRow(p,kkm),ch=studentDetail(p),m=gameMastery(p);
  const [cls,setCls]=useState(p.classroom||''),[note,setNote]=useState(p.teacherNote||''),[ask,setAsk]=useState(''),[saved,setSaved]=useState(false);
  const why=attention(p,kkm);
  const save=()=>{setData(d=>patchProfile(d,p.id,{classroom:cls.trim().slice(0,30),teacherNote:note.trim().slice(0,600)}));setSaved(true);setTimeout(()=>setSaved(false),1800);};
  const dot={mandiri:'🟢',salah:'🟡',bantuan:'🟠',belum:'⚪'};
  return <div className="dash-report">
    <div className="actions no-print"><button onClick={onBack}>← Daftar siswa</button><button onClick={()=>window.print()}>Cetak laporan siswa</button>
      <button onClick={()=>downloadText(`laporan-${safeName(p.name)}-${dateStamp()}.json`,exportEnvelope([p]),'application/json')}>Unduh berkas</button></div>
    <div className="dash-head"><img className="thumb" src={'/assets/characters/'+p.avatar+'.svg'} alt=""/><div><span className="eyebrow">DETAIL SISWA</span><h2>{p.name}</h2><p className="muted">{p.classroom?`Kelas ${p.classroom} • `:''}{row.status} • ♛ {s.rank} • aktif {idleText(row.idle).toLowerCase()}</p></div></div>
    {why.length>0&&<div className="version-note dash-alert-box"><b>⚠ Perlu perhatian</b><p>{why.join(' • ')}</p></div>}
    <p className="dash-reco">💡 Saran untuk siswa: {recommendation(p)}</p>
    <div className="reward-grid"><Metric label="XP / 5.500" value={s.xp}/><Metric label="Nilai mandiri" value={fmt(s.grade,1)} note={row.verdict==='-'?'':`${row.verdict} (KKM ${kkm})`}/><Metric label="Nilai XP" value={fmt(row.gradeXp,1)}/><Metric label="Bintang / 15" value={s.stars}/><Metric label="Soal dikerjakan" value={`${s.count}/55`}/></div>

    <h3>Penguasaan per materi</h3>
    {m.map(x=><div className="dash-row" key={x.index}><div className="dash-row-label"><b>{x.title}</b><small>{x.independent} mandiri • {x.helped} dibantu • {x.attempted}/{x.total}</small></div><Bar pct={x.pct} label={x.title}/><strong className="dash-pct">{x.pct===null?'–':x.pct+'%'}</strong></div>)}

    <h3>Jawaban per soal</h3>
    <p className="muted">🟢 benar mandiri &nbsp; 🟡 sempat salah &nbsp; 🟠 memakai bantuan Nuri &nbsp; ⚪ belum dikerjakan</p>
    {ch.map(c=><details key={c.chapter} className="dash-acc">
      <summary><b>Chapter {c.chapter+1}: {c.title}</b> <small>{c.stats.count}/{c.stats.total} soal • nilai {fmt(c.stats.grade,0)} • </small>{c.stats.done?<Stars n={c.stats.stars}/>:<small>belum selesai</small>}</summary>
      <div className="dash-table-wrap"><table className="dash-table"><thead><tr><th>Mini game</th><th>Soal</th><th>Arti</th><th>Hasil</th><th>XP</th></tr></thead>
        <tbody>{c.questions.map(q=><tr key={q.id}><td>{q.game}</td><td lang="ar" dir="rtl" className="arabic small-ar">{q.prompt}</td><td>{q.meaning}</td><td>{dot[q.outcome.status]} {q.outcome.label}</td><td>{q.xp??'–'}</td></tr>)}</tbody></table></div>
      <div className="actions no-print">{ask===String(c.chapter)?<><span>Hapus semua hasil Chapter {c.chapter+1} untuk diulang?</span><button onClick={()=>setAsk('')}>Batal</button><button className="danger" onClick={()=>{setData(d=>patchProfile(d,p.id,resetChapter(d.profiles.find(x=>x.id===p.id),c.chapter)));setAsk('')}}>Ya, reset</button></>:<button disabled={!c.stats.count} onClick={()=>setAsk(String(c.chapter))}>Reset chapter ini (remedial)</button>}</div>
    </details>)}

    <h3>Riwayat penyelesaian</h3>
    {(p.history||[]).length?[...p.history].reverse().map((h,i)=><div className="room" key={i}><div><b>Chapter {h.chapter+1}</b><small>{dateTime(h.date)} • {h.xp} XP • Nilai {fmt(h.grade,1)}</small></div><Stars n={h.stars}/></div>):<p className="muted">Belum ada riwayat.</p>}

    <div className="no-print"><h3>Kelas & catatan guru</h3>
      <label htmlFor="cl">Kelas</label><input id="cl" value={cls} onChange={e=>setCls(e.target.value)} maxLength={30} placeholder="Contoh: VII-A"/>
      <label htmlFor="nt">Catatan pribadi (terlihat siswa di Dasbor Siswa)</label><textarea id="nt" value={note} onChange={e=>setNote(e.target.value)} maxLength={600} rows={3} placeholder="Contoh: Perbanyak latihan arah dan letak benda."/>
      <div className="actions"><button className="primary" onClick={save}>Simpan</button>{saved&&<span role="status" className="correct-msg">Tersimpan ✓</span>}
        {ask==='hapus'?<><span>Hapus {p.name} permanen?</span><button onClick={()=>setAsk('')}>Batal</button><button className="danger" onClick={()=>{setData(d=>({...d,profiles:d.profiles.filter(x=>x.id!==p.id),activeId:d.activeId===p.id?null:d.activeId}));onBack();}}>Ya, hapus</button></>:<button className="danger" onClick={()=>setAsk('hapus')}>Hapus siswa</button>}</div></div>
  </div>;
}

/* ---------- Tab Analisis soal ---------- */
function Items({profiles}){
  const [level,setLevel]=useState(''),[chapter,setChapter]=useState('');
  const all=useMemo(()=>itemAnalysis(profiles),[profiles]);
  const rows=all.filter(a=>a.n>0&&(!level||a.level===level)&&(chapter===''||a.chapter===Number(chapter))).sort((a,b)=>a.pct-b.pct);
  const hard=all.filter(a=>a.n>0&&a.level==='Sulit').length;
  return <>
    <p className="muted">Tingkat kesulitan dihitung dari persentase siswa yang menjawab benar secara mandiri (tanpa salah & tanpa bantuan). Sulit &lt; 40%, Sedang 40–69%, Mudah ≥ 70%. Soal diurutkan dari yang paling sulit.</p>
    <div className="reward-grid"><Metric label="Soal sudah dijawab" value={all.filter(a=>a.n>0).length}/><Metric label="Soal sulit" value={hard}/><Metric label="Total siswa" value={profiles.length}/></div>
    <div className="dash-filters no-print"><select aria-label="Filter tingkat" value={level} onChange={e=>setLevel(e.target.value)}><option value="">Semua tingkat</option><option>Sulit</option><option>Sedang</option><option>Mudah</option></select>
      <select aria-label="Filter chapter" value={chapter} onChange={e=>setChapter(e.target.value)}><option value="">Semua chapter</option>{rooms.map((r,i)=><option key={i} value={i}>Chapter {i+1}</option>)}</select></div>
    {rows.length?<div className="dash-table-wrap"><table className="dash-table"><thead><tr><th>Ch</th><th>Mini game</th><th>Soal</th><th>Arti</th><th>n</th><th>Mandiri</th><th>Salah</th><th>Bantuan</th><th>Tingkat</th></tr></thead>
      <tbody>{rows.map(a=><tr key={a.id}><td>{a.chapter+1}</td><td>{a.game}</td><td lang="ar" dir="rtl" className="arabic small-ar">{a.prompt}</td><td>{a.meaning}</td><td>{a.n}</td><td>{fmt(a.pct)}%</td><td>{a.wrong}</td><td>{a.helped}</td><td><b className={'pill '+(a.level==='Sulit'?'low':a.level==='Sedang'?'mid':'good')}>{a.level}</b></td></tr>)}</tbody></table></div>
      :<p className="muted">Belum ada data soal untuk filter ini.</p>}
  </>;
}

/* ---------- Tab Ekspor & impor ---------- */
function DataTab({data,setData,kkm}){
  const [msg,setMsg]=useState([]);
  const ps=data.profiles,tag=`${safeName(data.teacher?.className||'kelas')}-${dateStamp()}`;
  async function onFiles(e){
    const files=[...e.target.files];e.target.value='';const out=[];let cur=data;
    for(const f of files){
      if(f.size>3e6){out.push(`✗ ${f.name}: berkas terlalu besar.`);continue;}
      const r=parseImport(await f.text());
      if(r.error){out.push(`✗ ${f.name}: ${r.error}`);continue;}
      const m=mergeImported(cur,r.profiles);cur=m.data;
      out.push(`✓ ${f.name}: ${m.added} siswa baru, ${m.updated} diperbarui, ${m.kept} dilewati (progres lokal lebih banyak).`);
    }
    setData(()=>cur);setMsg(out);
  }
  return <>
    <h3>Ekspor</h3>
    <div className="dash-grid">
      <div className="dash-card"><b>Rekap nilai (CSV)</b><small>Satu baris per siswa: XP, bintang, nilai, ketuntasan. Dibuka di Excel / Google Sheets.</small><button disabled={!ps.length} onClick={()=>downloadText(`rekap-nilai-${tag}.csv`,rekapCSV(ps,kkm),'text/csv')}>Unduh CSV</button></div>
      <div className="dash-card"><b>Jawaban per soal (CSV)</b><small>Setiap siswa × setiap soal: mandiri, salah, atau dibantu.</small><button disabled={!ps.length} onClick={()=>downloadText(`jawaban-detail-${tag}.csv`,detailCSV(ps),'text/csv')}>Unduh CSV</button></div>
      <div className="dash-card"><b>Analisis butir soal (CSV)</b><small>Tingkat kesulitan tiap soal berdasarkan seluruh siswa.</small><button disabled={!ps.length} onClick={()=>downloadText(`analisis-soal-${tag}.csv`,itemCSV(ps),'text/csv')}>Unduh CSV</button></div>
      <div className="dash-card"><b>Cadangan data (JSON)</b><small>Untuk dipindah ke perangkat lain atau disimpan. Catatan guru tidak ikut.</small><button disabled={!ps.length} onClick={()=>downloadText(`cadangan-${tag}.json`,exportEnvelope(ps),'application/json')}>Unduh JSON</button></div>
    </div>
    <h3>Impor laporan siswa</h3>
    <p className="muted">Siswa yang bermain di perangkat lain dapat memilih “Unduh laporan untuk guru” di Dasbor Siswa, lalu mengirim berkasnya ke Anda. Impor beberapa berkas sekaligus di sini. Jika siswa sudah ada, yang progresnya lebih banyak yang dipakai.</p>
    <label className="dash-upload">Pilih berkas .json<input type="file" accept=".json,application/json" multiple onChange={onFiles}/></label>
    {msg.length>0&&<ul className="dash-msg" role="status">{msg.map((m,i)=><li key={i}>{m}</li>)}</ul>}
  </>;
}

/* ---------- Tab Pengaturan ---------- */
function Settings({data,setData,onLock}){
  const t=data.teacher;
  const [f,setF]=useState({teacherName:t.teacherName||'',className:t.className||'',kkm:t.kkm??DEFAULT_KKM,old:'',pin:'',pin2:''});
  const [msg,setMsg]=useState(''),[wipe,setWipe]=useState('');
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const saveInfo=e=>{e.preventDefault();const kkm=Math.max(0,Math.min(100,Number(f.kkm)||DEFAULT_KKM));setData(d=>({...d,teacher:{...d.teacher,teacherName:f.teacherName.trim().slice(0,40),className:f.className.trim().slice(0,30),kkm}}));setMsg('Pengaturan disimpan ✓');};
  async function changePin(e){
    e.preventDefault();
    if(await hashPin(f.old,t.salt)!==t.pinHash)return setMsg('PIN lama salah.');
    if(!validPin(f.pin)||f.pin!==f.pin2)return setMsg('PIN baru harus 4–8 angka dan konfirmasinya sama.');
    const pinHash=await hashPin(f.pin,t.salt);setData(d=>({...d,teacher:{...d.teacher,pinHash}}));setF({...f,old:'',pin:'',pin2:''});setMsg('PIN diganti ✓');
  }
  return <>
    <form onSubmit={saveInfo}><h3>Identitas & KKM</h3>
      <label htmlFor="sn">Nama guru</label><input id="sn" value={f.teacherName} onChange={set('teacherName')} maxLength={40}/>
      <label htmlFor="sc">Nama kelas / mata pelajaran</label><input id="sc" value={f.className} onChange={set('className')} maxLength={30}/>
      <label htmlFor="sk">KKM (nilai mandiri minimum, 0–100)</label><input id="sk" type="number" min="0" max="100" value={f.kkm} onChange={set('kkm')}/>
      <div className="actions"><button className="primary">Simpan</button></div></form>
    <form onSubmit={changePin}><h3>Ganti PIN</h3>
      <label htmlFor="po">PIN lama</label><input id="po" type="password" inputMode="numeric" value={f.old} onChange={set('old')} maxLength={8}/>
      <label htmlFor="pn">PIN baru</label><input id="pn" type="password" inputMode="numeric" value={f.pin} onChange={set('pin')} maxLength={8}/>
      <label htmlFor="pn2">Ulangi PIN baru</label><input id="pn2" type="password" inputMode="numeric" value={f.pin2} onChange={set('pin2')} maxLength={8}/>
      <div className="actions"><button>Ganti PIN</button></div></form>
    {msg&&<p role="status" className="correct-msg">{msg}</p>}
    <h3>Zona berbahaya</h3>
    <p className="muted">Menghapus seluruh data siswa di perangkat ini. Pengaturan guru dan PIN tetap ada. Unduh cadangan dahulu.</p>
    <label htmlFor="wp">Ketik HAPUS untuk mengonfirmasi</label><input id="wp" value={wipe} onChange={e=>setWipe(e.target.value)}/>
    <div className="actions"><button className="danger" disabled={wipe!=='HAPUS'} onClick={()=>{setData(d=>({...d,profiles:[],activeId:null}));setWipe('');setMsg('Semua data siswa dihapus.');}}>Hapus semua data siswa</button><button onClick={onLock}>🔒 Kunci dasbor</button></div>
  </>;
}

/* ---------- Komponen utama ---------- */
export default function TeacherDashboard({data,setData,onBack}){
  const [unlocked,setUnlocked]=useState(false),[tab,setTab]=useState('ringkasan'),[selected,setSelected]=useState(null);
  const t=data.teacher;
  if(!unlocked||!t?.pinHash)return <Gate teacher={t?.pinHash?t:null} setData={setData} onUnlock={()=>setUnlocked(true)} onBack={onBack}/>;
  const kkm=t.kkm??DEFAULT_KKM,profiles=data.profiles;
  const open=id=>{setSelected(id);setTab('siswa');};
  return <section className="panel dash dash-report">
    <div className="dash-head"><div><span className="eyebrow">DASBOR GURU</span><h2>{t.className||'Kelas saya'}</h2><p className="muted">{t.teacherName?`${t.teacherName} • `:''}{profiles.length} siswa • KKM {kkm}</p></div>
      <div className="actions no-print"><button onClick={()=>window.print()}>Cetak</button><button onClick={()=>{setUnlocked(false);setSelected(null);onBack();}}>🔒 Keluar</button></div></div>
    <div className="book-tabs no-print" role="tablist">{TABS.map(([k,l])=><button key={k} role="tab" aria-selected={tab===k} className={tab===k?'primary':''} onClick={()=>{setTab(k);if(k!=='siswa')setSelected(null);}}>{l}</button>)}</div>
    {tab==='ringkasan'&&<Overview profiles={profiles} kkm={kkm} open={open}/>}
    {tab==='siswa'&&<Students data={data} setData={setData} kkm={kkm} selected={selected} setSelected={setSelected}/>}
    {tab==='soal'&&<Items profiles={profiles}/>}
    {tab==='data'&&<DataTab data={data} setData={setData} kkm={kkm}/>}
    {tab==='atur'&&<Settings data={data} setData={setData} onLock={()=>{setUnlocked(false);setSelected(null);}}/>}
  </section>;
}
