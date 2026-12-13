import React from 'react';
import {stats,achievements,artifacts} from '../utils/rewards.js';
import {rooms} from '../data/story.js';
import {allowed} from '../data/challenges.js';
import {gameMastery,nextRank,recommendation,studentStatus} from '../utils/analytics.js';
import {exportEnvelope} from '../utils/analytics.js';
import {downloadText,safeName,dateStamp} from '../utils/download.js';
import {Metric,Stars,Bar,fmt,dateTime} from '../components/DashboardBits.jsx';

export default function StudentDashboard({profile,onBack,onPlay,onBook,onReport}){
  const s=stats(profile),r=nextRank(s.xp),m=gameMastery(profile),ach=achievements(profile),earned=ach.filter(a=>a[3]);
  const weak=m.filter(x=>x.attempted>=3&&x.pct<60).sort((a,b)=>a.pct-b.pct);
  const strong=m.filter(x=>x.attempted>=3&&x.pct>=80).sort((a,b)=>b.pct-a.pct);
  const history=[...(profile.history||[])].reverse().slice(0,5);
  const send=()=>downloadText(`laporan-${safeName(profile.name)}-${dateStamp()}.json`,exportEnvelope([profile]),'application/json');
  return <section className="panel dash dash-report">
    <div className="dash-head">
      <img className="thumb" src={'/assets/characters/'+profile.avatar+'.svg'} alt=""/>
      <div><span className="eyebrow">DASBOR SISWA</span><h2>{profile.name}</h2>
        <p className="muted">{profile.classroom?`Kelas ${profile.classroom} • `:''}{studentStatus(profile)} • ♛ {s.rank}</p></div>
      <div className="actions no-print"><button className="primary" onClick={onPlay}>Lanjut bermain ➜</button></div>
    </div>

    <p className="dash-reco">💡 {recommendation(profile)}</p>
    {profile.teacherNote&&<div className="version-note dash-teacher-note"><b>Catatan dari guru</b><p>{profile.teacherNote}</p></div>}

    <div className="reward-grid">
      <Metric label="XP / 5.500" value={s.xp}/>
      <Metric label="Nilai mandiri" value={fmt(s.grade,1)} note="Benar tanpa salah & tanpa bantuan"/>
      <Metric label="Bintang / 15" value={s.stars}/>
      <Metric label="Tantangan / 55" value={s.count}/>
    </div>

    <h3>Menuju peringkat berikutnya</h3>
    <Bar pct={r.pct} tone="good" label="Progres peringkat"/>
    <p className="muted">{r.next?`${s.xp-r.from} / ${r.to-r.from} XP menuju ${r.next}`:'Kamu sudah di peringkat tertinggi, Legendary Guardian!'}</p>

    <h3>Perjalanan 5 chapter</h3>
    <div className="dash-grid">
      {s.chapters.map((c,i)=>{const open=allowed(profile,i);const a=artifacts[i];return <div key={i} className={'dash-card '+(open?'':'locked-card')}>
        <div className="dash-card-top"><b>{i+1}. {rooms[i][0]}</b><span>{c.done?a[0]:open?'🔓':'🔒'}</span></div>
        <small>{rooms[i][1]}</small>
        <Bar pct={c.total?c.count/c.total*100:0} tone={c.done?'good':'mid'} label={`Chapter ${i+1}`}/>
        <div className="dash-card-foot"><small>{c.count}/{c.total} tantangan</small>{c.done?<Stars n={c.stars}/>:<small>{open?'Sedang dibuka':'Terkunci'}</small>}</div>
      </div>;})}
    </div>

    <h3>Penguasaan per materi</h3>
    <p className="muted">Persentase jawaban benar mandiri (tanpa salah dan tanpa bantuan Nuri).</p>
    {m.map(x=><div className="dash-row" key={x.index}>
      <div className="dash-row-label"><b>{x.title}</b><small>Chapter {x.chapter+1} • {x.attempted}/{x.total} soal</small></div>
      <Bar pct={x.pct} label={x.title}/>
      <strong className="dash-pct">{x.pct===null?'–':x.pct+'%'}</strong>
    </div>)}
    <div className="dash-two">
      <div className="dash-card"><b>💪 Kekuatanmu</b>{strong.length?<ul>{strong.map(x=><li key={x.index}>{x.title} ({x.pct}%)</li>)}</ul>:<small>Terus berlatih, kekuatanmu akan terlihat di sini.</small>}</div>
      <div className="dash-card"><b>🎯 Perlu latihan</b>{weak.length?<ul>{weak.map(x=><li key={x.index}>{x.title} ({x.pct}%)</li>)}</ul>:<small>Belum ada materi yang perlu diulang. Bagus!</small>}</div>
    </div>

    <h3>Lencana ({earned.length}/{ach.length})</h3>
    <div className="dash-badges">{ach.map((a,i)=><span key={i} className={a[3]?'got':'nope'} title={a[2]}>{a[0]} {a[1]}</span>)}</div>

    <h3>Riwayat terakhir</h3>
    {history.length?history.map((h,i)=><div className="room" key={i}><div><b>Chapter {h.chapter+1}</b><small>{dateTime(h.date)} • {h.xp} XP • Nilai {fmt(h.grade,1)}</small></div><Stars n={h.stars}/></div>):<p className="muted">Belum ada chapter yang diselesaikan.</p>}

    <div className="actions no-print">
      <button onClick={onBack}>Kembali</button><button onClick={onBook}>Buku Kosakata</button><button onClick={onReport}>Rekap belajar</button>
      <button onClick={()=>window.print()}>Cetak / PDF</button><button onClick={send}>Unduh laporan untuk guru</button>
    </div>
    <p className="muted no-print">Tombol “Unduh laporan untuk guru” membuat berkas yang bisa dikirim ke guru lalu diimpor di Dasbor Guru.</p>
  </section>;
}
