import {copyFile, mkdir, stat} from 'node:fs/promises';
import {resolve,basename} from 'node:path';
import legacyVoiceTexts from '../src/data/voice-legacy.json' with { type: 'json' };
const dest=resolve('public/assets/audio/arabic');
const source=resolve(process.argv[2]||'../../Arabic-Mystery-V0.6/arabic-mystery/public/assets/audio/arabic');
await mkdir(dest,{recursive:true});let count=0;
for(let i=0;i<legacyVoiceTexts.length;i++){
 const name=`ar-${String(i+1).padStart(3,'0')}.mp3`;
 try{const a=resolve(source,name);if((await stat(a)).size<100)throw Error('empty');await copyFile(a,resolve(dest,name));count++;}
 catch{console.error('Missing or unreadable:',name);}
}
console.log(`AUDIO IMPORT: ${count}/${legacyVoiceTexts.length} legacy MP3 files copied.`);
if(count!==legacyVoiceTexts.length){console.error('Source:',source);process.exitCode=1;}
