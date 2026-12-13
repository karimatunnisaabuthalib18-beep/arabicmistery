export const KEY='arabic-mystery-v1';
export const defaults=()=>({profiles:[],activeId:null,settings:{music:true,sfx:true,voices:true,mute:false,musicVolume:.32,sfxVolume:.65,voiceVolume:.85,animations:true,arabicSize:'normal'}});
export function readSave(store){try{const v=JSON.parse(store.getItem(KEY));if(!v||!Array.isArray(v.profiles))return defaults();return {...defaults(),...v,settings:{...defaults().settings,...v.settings}};}catch{return defaults();}}
export function writeSave(store,data){try{store.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
export function addProfile(data,name,avatar,id,classroom=''){const clean=name.trim().slice(0,30);if(!clean||!['male','female'].includes(avatar))return data;return {...data,activeId:id,profiles:[...data.profiles,{id,name:clean,avatar,stage:'prologue',scene:0,xp:0,createdAt:new Date().toISOString(),...(String(classroom).trim()?{classroom:String(classroom).trim().slice(0,30)}:{})}]};}
export function updateProfile(data,id,patch){return {...data,profiles:data.profiles.map(p=>p.id===id?{...p,...patch,lastActive:new Date().toISOString()}:p)};}

/** Dipakai guru: ubah profil tanpa mengubah waktu aktif siswa. */
export function patchProfile(data,id,patch){return {...data,profiles:data.profiles.map(p=>p.id===id?{...p,...patch}:p)};}
