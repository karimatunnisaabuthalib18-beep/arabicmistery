import {EdgeTTS} from 'node-edge-tts';
import {mkdir,stat,rename,rm,readFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {voiceTexts,voicePath} from '../src/utils/voiceCatalog.js';
const tts=new EdgeTTS({voice:'ar-SA-HamedNeural',lang:'ar-SA',rate:'-15%',outputFormat:'audio-24khz-48kbitrate-mono-mp3',timeout:30000});
async function valid(p){try{const b=await readFile(p);return b.length>500&&(b.subarray(0,3).toString()==='ID3'||(b[0]===255&&(b[1]&224)===224));}catch{return false;}}
let failures=0;
for(const [i,text] of voiceTexts.entries()){
 const dest=resolve('public'+voicePath(text)), temp=dest+'.tmp.mp3'; await mkdir(dirname(dest),{recursive:true});
 if(await valid(dest)){console.log(`[${i+1}/${voiceTexts.length}] already saved`);continue;}
 let ok=false;for(let attempt=0;attempt<3&&!ok;attempt++)try{await rm(temp,{force:true});await tts.ttsPromise(text,temp);if(!await valid(temp))throw Error('Invalid MP3');await rename(temp,dest);ok=true;}catch(e){console.error(`Attempt ${attempt+1}: ${e.message}`);await new Promise(r=>setTimeout(r,1200));}
 await rm(temp,{force:true});if(!ok)failures++;console.log(`[${i+1}/${voiceTexts.length}] ${ok?'OK':'FAILED'} ${text}`);
}
if(failures){console.error(`${failures} failed. Run npm.cmd run audio again to resume.`);process.exitCode=1;}else console.log('AUDIO READY: all MP3 files saved.');
