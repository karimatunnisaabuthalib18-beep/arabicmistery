import React from 'react';
export const Metric=({label,value,note})=><div className="reward-metric"><strong>{value}</strong><small>{label}</small>{note&&<small className="dash-note">{note}</small>}</div>;
export const Stars=({n})=><span className="reward-stars" aria-label={`${n} bintang`}>{'★'.repeat(n)}<span>{'☆'.repeat(3-n)}</span></span>;
export const tone=pct=>pct===null||pct===undefined?'none':pct>=70?'good':pct>=40?'mid':'low';
export function Bar({pct,label,tone:t,small}){
  const v=pct===null||pct===undefined?0:Math.max(0,Math.min(100,pct));
  return <div className={'dash-bar '+(t||tone(pct))+(small?' small':'')} role="img" aria-label={`${label||''} ${pct===null||pct===undefined?'belum ada data':Math.round(v)+'%'}`}><i style={{width:v+'%'}}/></div>;
}
export const fmt=(n,d=0)=>n===null||n===undefined||Number.isNaN(n)?'–':Number(n).toFixed(d);
export const dateTime=iso=>{const t=Date.parse(iso);return Number.isFinite(t)?new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}):'–';};
export const idleText=d=>d===null?'–':d<=0?'Hari ini':d===1?'Kemarin':`${d} hari lalu`;
