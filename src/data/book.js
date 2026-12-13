import {chapterQuestions} from './challenges.js';
import {exploration} from './exploration.js';
import {voicePath} from '../utils/voiceCatalog.js';
import {colorVocabulary} from './colors.js';
export const lessons=[
['Kenali nama benda di sekitar.','Baca kata Arab dari kanan ke kiri. Cocokkan nama benda dengan maknanya.'],
['Kenali angka 1–9 dan 12 warna.','Baca urutan angka atau warna sesuai urutan teks Arab, mulai dari kanan. Perhatikan perbedaan warna primer, netral, dan warna tambahan.'],
['Jelaskan letak benda dan arah perjalanan.','تَحْتَ berarti di bawah, فَوْقَ di atas, أَمَامَ di depan, خَلْفَ di belakang, dan فِي di dalam.'],
['Pahami instruksi dan urutan tindakan.','Kata kerja perintah meminta seseorang melakukan tindakan. ثُمَّ berarti kemudian.'],
['Susun kalimat dan tanggapi percakapan.','هَذَا berarti ini (untuk kata benda maskulin), أَيْنَ berarti di mana. Gunakan salam dan jawaban sesuai konteks.']];
export function bookEntries(i){const list=exploration[i].items.map(([meaning,ar])=>({ar,meaning}));if(i===1)list.push(...colorVocabulary.map(c=>({ar:c.ar,meaning:c.name,hex:c.hex})));for(const q of chapterQuestions(i)){if(q.type==='sentence')list.push({ar:q.meaning,meaning:q.prompt});else if(q.type==='dialogue'){list.push({ar:q.prompt,meaning:({'السَّلَامُ عَلَيْكُمْ':'Salam sejahtera untuk kalian','كَيْفَ حَالُكَ؟':'Bagaimana kabarmu?','مَا هَذَا؟ (📖)':'Apa ini?','أَيْنَ الْمِفْتَاحُ؟':'Di mana kunci?','شُكْرًا':'Terima kasih'})[q.prompt]||q.prompt});list.push({ar:q.answer,meaning:q.meaning==='Balasan salam'?'Dan semoga keselamatan atas kalian':q.meaning});}else list.push({ar:q.prompt,meaning:q.meaning});}return [...new Map(list.filter(x=>voicePath(x.ar)).map(x=>[x.ar,x])).values()];}
