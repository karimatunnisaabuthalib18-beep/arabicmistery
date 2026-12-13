import test from 'node:test';import assert from 'node:assert/strict';
import {outcome,gameMastery,classSummary,itemAnalysis,studentRow,attention,resetChapter,rekapCSV,csvCell,parseImport,mergeImported,exportEnvelope,hashPin,validPin,nextRank,allQuestions,topicAnalysis,studentDetail} from '../src/utils/analytics.js';
import {stats} from '../src/utils/rewards.js';
import {defaults,addProfile,patchProfile,updateProfile} from '../src/utils/storage.js';

const qs=allQuestions();
const mk=(id,name,fn)=>{const gameResults={};qs.forEach((q,i)=>{const r=fn(q,i);if(r)gameResults[q.id]=r;});return {id,name,avatar:'male',stage:'map',scene:3,createdAt:'2026-01-01T00:00:00.000Z',gameResults,xp:0};};
const perfect=mk('a','Aisyah',()=>({xp:100,independent:true}));
const mixed=mk('b','Budi',(q,i)=>i<20?{xp:[100,90,80,60,40][i%5],independent:i%5===0}:null);
const empty=mk('c','Citra',()=>null);

test('outcome maps xp to status',()=>{
  assert.equal(outcome(null).status,'belum');
  assert.equal(outcome({xp:100,independent:true}).status,'mandiri');
  assert.equal(outcome({xp:90,independent:false}).status,'salah');
  assert.deepEqual([80,60,40].map(x=>outcome({xp:x,independent:false}).hint),[1,2,3]);
});
test('student row, grade and KKM verdict',()=>{
  const r=studentRow(perfect,70);assert.equal(r.count,55);assert.equal(r.grade,100);assert.equal(r.verdict,'Tuntas');assert.equal(r.status,'Selesai');
  assert.equal(studentRow(empty,70).status,'Belum mulai');assert.equal(studentRow(empty,70).verdict,'-');
  assert.equal(studentRow(mixed,70).verdict,'Belum tuntas');
});
test('class summary counts students, chapters and bins',()=>{
  const c=classSummary([perfect,mixed,empty],70,Date.parse('2026-01-02'));
  assert.equal(c.total,3);assert.equal(c.started,2);assert.equal(c.finished,1);assert.equal(c.notStarted,1);
  assert.equal(c.chapterDone[0],2);assert.equal(c.chapterDone[1],2);assert.equal(c.chapterDone[2],1);assert.equal(c.bins.reduce((s,b)=>s+b.n,0),2);assert.equal(c.tuntas,1);
});
test('item analysis difficulty',()=>{
  const items=itemAnalysis([perfect,mixed]);assert.equal(items.length,55);
  assert.equal(items[0].n,2);assert.equal(items[0].pct,100);assert.equal(items[0].level,'Mudah');
  assert.equal(items[1].level,'Sedang');assert.equal(items[2].pct,50);
  assert.equal(items[30].n,1);
});
test('topic and mastery cover all 11 mini games',()=>{
  assert.equal(gameMastery(perfect).length,11);assert.ok(gameMastery(perfect).every(m=>m.pct===100));
  assert.equal(topicAnalysis([perfect,mixed]).length,11);assert.equal(studentDetail(perfect).length,5);
});
test('attention flags inactive and heavy-help students',()=>{
  const old={...mixed,lastActive:'2026-01-01T00:00:00.000Z'};
  const why=attention(old,70,Date.parse('2026-02-01'));assert.ok(why.some(w=>/Tidak aktif/.test(w)));
  assert.deepEqual(attention(perfect,70,Date.parse('2026-01-02')),[]);
});
test('resetChapter clears only that chapter and recomputes xp',()=>{
  const r=resetChapter(perfect,0);assert.equal(Object.keys(r.gameResults).length,45);assert.equal(r.xp,stats(r).xp);assert.equal(r.xp,4500);
});
test('csv escapes quotes, commas and formula injection',()=>{
  assert.equal(csvCell('a,b'),'"a,b"');assert.equal(csvCell('x"y'),'"x""y"');assert.equal(csvCell('=SUM(A1)'),"'=SUM(A1)");
  const csv=rekapCSV([{...perfect,name:'=HACK()'}],70);assert.ok(csv.startsWith('\ufeffNama,'));assert.ok(csv.includes("'=HACK()"));
});
test('import validates, sanitizes and merges by progress',()=>{
  assert.ok(parseImport('{').error);assert.ok(parseImport(JSON.stringify({type:'x',profiles:[]})).error);
  const file=exportEnvelope([{...mixed,teacherNote:'rahasia'}]);assert.ok(!file.includes('rahasia'));
  const evil=JSON.stringify({type:'arabic-mystery-profiles',version:1,profiles:[{id:'z',name:'Zed',gameResults:{'0-0':{xp:100,independent:true},'99-9':{xp:100,independent:true},'0-1':{xp:5000,independent:true}},__proto__:{x:1}}]});
  const r=parseImport(evil);assert.equal(Object.keys(r.profiles[0].gameResults).length,1);assert.equal(r.profiles[0].xp,100);
  let d=defaults();d={...d,profiles:[{...perfect,classroom:'VII-A'}]};
  const small=parseImport(exportEnvelope([mixed,{...perfect,gameResults:{}}])).profiles;
  const m=mergeImported(d,small);assert.equal(m.added,1);assert.equal(m.kept,1);assert.equal(m.data.profiles.length,2);
  assert.equal(m.data.profiles.find(p=>p.id==='a').classroom,'VII-A');
  const full=parseImport(exportEnvelope([perfect])).profiles;
  const m2=mergeImported({...defaults(),profiles:[{...perfect,gameResults:{}}]},full);assert.equal(m2.updated,1);assert.equal(stats(m2.data.profiles[0]).count,55);
});
test('pin hashing and validation',async()=>{
  assert.equal(validPin('1234'),true);assert.equal(validPin('12'),false);assert.equal(validPin('12ab'),false);
  const h=await hashPin('1234','salt');assert.equal(h,await hashPin('1234','salt'));assert.notEqual(h,await hashPin('1235','salt'));
});
test('rank progress and storage helpers',()=>{
  assert.equal(nextRank(0).next,'Junior Detective');assert.equal(nextRank(4600).pct,100);
  let d=addProfile(defaults(),'Nisa','female','1','VII-B');assert.equal(d.profiles[0].classroom,'VII-B');
  const t=patchProfile(d,'1',{teacherNote:'x'});assert.equal(t.profiles[0].lastActive,undefined);
  assert.ok(updateProfile(d,'1',{scene:1}).profiles[0].lastActive);
});
