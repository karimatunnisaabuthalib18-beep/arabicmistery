const make=(type,rows)=>rows.map(([prompt,options,answer,meaning,audio])=>({type,prompt,options,answer,meaning,audio}));
const choice=(type,rows)=>make(type,rows.map(([p,a,b,c,d,m])=>[p,[a,b,c,d],a,m]));
const seq=(type,rows)=>make(type,rows.map(([p,a,opts,m,audio])=>[p,opts,a,m,audio]));
export const games=[
{chapter:0,title:'Hidden Object Hunt',questions:choice('object',[
['مِفْتَاحٌ','Kunci','Buku','Kursi','Pintu','Kunci'],['كِتَابٌ','Buku','Meja','Peti','Lampu','Buku'],['بَابٌ','Pintu','Jendela','Kunci','Meja','Pintu'],['صُنْدُوقٌ','Peti','Buku','Kursi','Lampu','Kotak atau peti'],['دُرْجٌ','Laci','Pintu','Jendela','Kursi','Laci']])},
{chapter:0,title:'Vocabulary Match',questions:choice('match',[
['كُرْسِيٌّ','Kursi','Meja','Buku','Peti','Kursi'],['طَاوِلَةٌ','Meja','Lampu','Pintu','Kunci','Meja'],['نَافِذَةٌ','Jendela','Laci','Buku','Kursi','Jendela'],['مِصْبَاحٌ','Lampu','Peti','Pintu','Meja','Lampu'],['قَلَمٌ','Pena','Buku','Kunci','Laci','Pena']])},
{chapter:1,title:'Number Decoder',questions:seq('number',[
['ثَلَاثَةٌ، سَبْعَةٌ، خَمْسَةٌ',['3','7','5'],null,'3, 7, 5'],['وَاحِدٌ، أَرْبَعَةٌ، تِسْعَةٌ',['1','4','9'],null,'1, 4, 9'],['اثْنَانِ، سِتَّةٌ، ثَمَانِيَةٌ',['2','6','8'],null,'2, 6, 8'],['خَمْسَةٌ، وَاحِدٌ، ثَلَاثَةٌ',['5','1','3'],null,'5, 1, 3'],['تِسْعَةٌ، اثْنَانِ، سَبْعَةٌ',['9','2','7'],null,'9, 2, 7']])},
{chapter:1,title:'Color Sequence',questions:seq('color',[
['أَحْمَرُ، بَنَفْسَجِيٌّ، أَزْرَقُ',['Merah','Ungu','Biru'],null,'Merah, ungu, biru'],['أَصْفَرُ، بُرْتُقَالِيٌّ، ذَهَبِيٌّ',['Kuning','Jingga','Emas'],null,'Kuning, jingga, emas'],['أَخْضَرُ، بُنِّيٌّ، أَسْوَدُ',['Hijau','Cokelat','Hitam'],null,'Hijau, cokelat, hitam'],['أَبْيَضُ، رَمَادِيٌّ، وَرْدِيٌّ',['Putih','Abu-abu','Merah muda'],null,'Putih, abu-abu, merah muda'],['أَزْرَقُ، ذَهَبِيٌّ، وَرْدِيٌّ',['Biru','Emas','Merah muda'],null,'Biru, emas, merah muda']])},
{chapter:2,title:'Where Is It?',questions:choice('location',[
['الْخَرِيطَةُ تَحْتَ الْكِتَابِ','Di bawah','Di atas','Di depan','Di belakang','Peta di bawah buku'],['الْمِفْتَاحُ فَوْقَ الطَّاوِلَةِ','Di atas','Di bawah','Di kanan','Di kiri','Kunci di atas meja'],['الصُّنْدُوقُ خَلْفَ الْبَابِ','Di belakang','Di depan','Di atas','Di bawah','Peti di belakang pintu'],['الْكُرْسِيُّ أَمَامَ الطَّاوِلَةِ','Di depan','Di belakang','Di bawah','Di kiri','Kursi di depan meja'],['الْكِتَابُ فِي الصُّنْدُوقِ','Di dalam','Di atas','Di depan','Di kanan','Buku di dalam peti']])},
{chapter:2,title:'Secret Path',questions:seq('path',[
['إِلَى الْيَمِينِ، إِلَى الْأَمَامِ',['→','↑'],null,'Kanan, depan'],['إِلَى الْيَسَارِ، إِلَى الْأَمَامِ',['←','↑'],null,'Kiri, depan'],['إِلَى الْأَمَامِ، إِلَى الْيَمِينِ',['↑','→'],null,'Depan, kanan'],['إِلَى الْخَلْفِ، إِلَى الْيَسَارِ',['↓','←'],null,'Belakang, kiri'],['إِلَى الْيَمِينِ، إِلَى الْخَلْفِ',['→','↓'],null,'Kanan, belakang']])},
{chapter:3,title:'Listen and Act',questions:make('listen',[
['اِفْتَحِ الصُّنْدُوقَ',['Buka kotak','Baca surat','Tutup pintu','Ambil buku'],'Buka kotak','Bukalah kotak'],['اِقْرَأِ الرِّسَالَةَ',['Buka kotak','Baca surat','Tutup pintu','Ambil buku'],'Baca surat','Bacalah surat'],['أَغْلِقِ الْبَابَ',['Buka kotak','Baca surat','Tutup pintu','Ambil buku'],'Tutup pintu','Tutuplah pintu'],['خُذِ الْكِتَابَ',['Buka kotak','Baca surat','Tutup pintu','Ambil buku'],'Ambil buku','Ambillah buku'],['اُكْتُبِ اسْمَكَ',['Tulis nama','Baca buku','Buka pintu','Ambil kunci'],'Tulis nama','Tulislah namamu']])},
{chapter:3,title:'Action Sequence',questions:seq('action',[
['اِفْتَحِ الْبَابَ ثُمَّ خُذِ الْكِتَابَ',['Buka pintu','Ambil buku'],['Ambil buku','Buka pintu','Tutup pintu'],'Buka pintu lalu ambil buku'],['اِقْرَأِ الرِّسَالَةَ ثُمَّ أَغْلِقِ الصُّنْدُوقَ',['Baca surat','Tutup kotak'],['Tutup kotak','Baca surat','Buka pintu'],'Baca surat lalu tutup kotak'],['خُذِ الْمِفْتَاحَ ثُمَّ اِفْتَحِ الْبَابَ',['Ambil kunci','Buka pintu'],['Buka pintu','Ambil kunci','Baca surat'],'Ambil kunci lalu buka pintu'],['اِفْتَحِ الْكِتَابَ ثُمَّ اِقْرَأْ',['Buka buku','Baca'],['Baca','Buka buku','Tulis'],'Buka buku lalu baca'],['اُكْتُبِ اسْمَكَ ثُمَّ أَغْلِقِ الْكِتَابَ',['Tulis nama','Tutup buku'],['Tutup buku','Baca surat','Tulis nama'],'Tulis nama lalu tutup buku']])},
{chapter:4,title:'Sentence Builder',questions:seq('sentence',[
['Ini sebuah buku.',['هَذَا','كِتَابٌ'],['كِتَابٌ','هَذَا'],'هَذَا كِتَابٌ'],['Kunci di bawah meja.',['الْمِفْتَاحُ','تَحْتَ','الطَّاوِلَةِ'],['الطَّاوِلَةِ','الْمِفْتَاحُ','تَحْتَ'],'الْمِفْتَاحُ تَحْتَ الطَّاوِلَةِ'],['Di mana pintu?',['أَيْنَ','الْبَابُ؟'],['الْبَابُ؟','أَيْنَ'],'أَيْنَ الْبَابُ؟'],['Pintu terbuka.',['الْبَابُ','مَفْتُوحٌ'],['مَفْتُوحٌ','الْبَابُ'],'الْبَابُ مَفْتُوحٌ'],['Ilmu adalah kunci pengetahuan.',['الْعِلْمُ','مِفْتَاحُ','الْمَعْرِفَةِ'],['الْمَعْرِفَةِ','الْعِلْمُ','مِفْتَاحُ'],'الْعِلْمُ مِفْتَاحُ الْمَعْرِفَةِ']])},
{chapter:4,title:'Mystery Dialogue',questions:choice('dialogue',[
['السَّلَامُ عَلَيْكُمْ','وَعَلَيْكُمُ السَّلَامُ','أَنَا بِخَيْرٍ','هَذَا كِتَابٌ','إِلَى اللِّقَاءِ','Balasan salam'],['كَيْفَ حَالُكَ؟','أَنَا بِخَيْرٍ','هَذَا بَابٌ','شُكْرًا','ثَلَاثَةٌ','Saya baik'],['مَا هَذَا؟ (📖)','هَذَا كِتَابٌ','هَذَا مِفْتَاحٌ','أَنَا بِخَيْرٍ','أَزْرَقُ','Ini buku'],['أَيْنَ الْمِفْتَاحُ؟','فَوْقَ الطَّاوِلَةِ','أَنَا طَالِبٌ','خَمْسَةٌ','مَرْحَبًا','Di atas meja'],['شُكْرًا','عَفْوًا','صَبَاحُ الْخَيْرِ','أَيْنَ الْبَابُ؟','هَذَا قَلَمٌ','Sama-sama']])},
{chapter:4,title:'The Final Trial',questions:choice('final',[
['الْمِفْتَاحُ الذَّهَبِيُّ','Kunci emas','Kristal biru','Peta rahasia','Segel','Kunci emas'],['الْبَلُّورَةُ الزَّرْقَاءُ','Kristal biru','Kunci emas','Segel','Peta','Kristal biru'],['الْخَرِيطَةُ السِّرِّيَّةُ','Peta rahasia','Buku','Kunci','Segel','Peta rahasia'],['الْخَتْمُ الْغَامِضُ','Segel misterius','Peta','Kristal','Buku','Segel misterius'],['اِفْتَحِ الْبَابَ وَاقْرَأِ الْكِتَابَ','Buka pintu dan baca buku','Tutup pintu','Ambil peta','Tulis surat','Buka pintu dan baca buku']])}
];
export const chapterQuestions=i=>games.flatMap((g,gi)=>g.chapter===i?g.questions.map((q,j)=>({...q,game:g.title,id:`${gi}-${j}`})):[]);
export const completed=(p,i)=>chapterQuestions(i).every(q=>p?.gameResults?.[q.id]);
export const allowed=(p,i)=>!!p&&Number.isInteger(i)&&i>=0&&i<5&&Array.from({length:i},(_,j)=>j).every(j=>completed(p,j));
export const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const points=(wrong,hint)=>hint?[0,80,60,40][hint]:wrong?90:100;
export const totalXP=p=>Object.values(p.gameResults||{}).reduce((s,r)=>s+r.xp,0);
