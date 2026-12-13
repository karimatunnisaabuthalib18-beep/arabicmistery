export function downloadText(filename,text,mime='text/plain'){
  try{
    const url=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);return true;
  }catch{return false;}
}
export const safeName=s=>String(s||'siswa').normalize('NFKD').replace(/[^\w-]+/g,'_').slice(0,40)||'siswa';
export const dateStamp=()=>new Date().toISOString().slice(0,10);
