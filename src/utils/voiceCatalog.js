import {games} from '../data/challenges.js';
import {exploration} from '../data/exploration.js';
import {artifacts} from './rewards.js';
import legacyVoiceTexts from '../data/voice-legacy.json' with { type: 'json' };
import {colorVocabulary} from '../data/colors.js';
export const normalizeVoice = text => String(text).normalize('NFC').replace(/[^\u0600-\u06ff\s.!]/gu,'').replace(/\s+/g,' ').trim();
const strings = [...games.flatMap(g=>g.questions.flatMap(q=>[q.prompt,q.meaning,...(q.options||[]),...(Array.isArray(q.answer)?q.answer:[q.answer])])), ...exploration.flatMap(r=>r.items.map(i=>i[1])), ...artifacts.map(a=>a[2]), ...colorVocabulary.map(c=>c.ar), 'مَرْحَبًا يَا صَدِيقِي'];
// Keep the original 91 file indexes stable. New targets are appended after the legacy catalog.
const additions = [...new Set(strings.filter(t=>typeof t==='string'&&/[\u0621-\u064a]/.test(t)).map(normalizeVoice))].filter(t=>!legacyVoiceTexts.includes(t));
export const voiceTexts = [...legacyVoiceTexts, ...additions];
export const legacyVoiceCount = legacyVoiceTexts.length;
export const voicePath = text => {const i=voiceTexts.indexOf(normalizeVoice(text));return i<0?null:`/assets/audio/arabic/ar-${String(i+1).padStart(3,'0')}.mp3`;};
