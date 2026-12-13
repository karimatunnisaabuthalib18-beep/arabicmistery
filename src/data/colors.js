// Chapter 2: 12 warna dasar dalam bentuk maskulin yang digunakan pada latihan.
export const colorVocabulary = [
  { name: 'Merah', ar: 'أَحْمَرُ', hex: '#D94848', ink: '#FFFFFF' },
  { name: 'Biru', ar: 'أَزْرَقُ', hex: '#3478D4', ink: '#FFFFFF' },
  { name: 'Hijau', ar: 'أَخْضَرُ', hex: '#258A58', ink: '#FFFFFF' },
  { name: 'Kuning', ar: 'أَصْفَرُ', hex: '#F2CF45', ink: '#242033' },
  { name: 'Hitam', ar: 'أَسْوَدُ', hex: '#25252B', ink: '#FFFFFF' },
  { name: 'Putih', ar: 'أَبْيَضُ', hex: '#F7F5EF', ink: '#252033' },
  { name: 'Ungu', ar: 'بَنَفْسَجِيٌّ', hex: '#8454B8', ink: '#FFFFFF' },
  { name: 'Jingga', ar: 'بُرْتُقَالِيٌّ', hex: '#E9782E', ink: '#FFFFFF' },
  { name: 'Merah muda', ar: 'وَرْدِيٌّ', hex: '#E98AAE', ink: '#282033' },
  { name: 'Cokelat', ar: 'بُنِّيٌّ', hex: '#865638', ink: '#FFFFFF' },
  { name: 'Abu-abu', ar: 'رَمَادِيٌّ', hex: '#9AA0AA', ink: '#202033' },
  { name: 'Emas', ar: 'ذَهَبِيٌّ', hex: '#C8A35B', ink: '#202033' }
];
export const colorByName = Object.fromEntries(colorVocabulary.map(c => [c.name, c]));
