const fs = require('fs');

// Read the current file
let content = fs.readFileSync('./lib/musicData.ts', 'utf8');

// Verification status mapping
const verified = [
  'burgmuller_frankness', 'burgmuller_childrens_party', 'burgmuller_gracefulness',
  'burgmuller_chase', 'burgmuller_shepherdess', 'burgmuller_farewell',
  'burgmuller_styrienne', 'burgmuller_grieving', 'burgmuller_chatterbox',
  'burgmuller_discomfort', 'burgmuller_angel_voices', 'burgmuller_barcarolle',
  'burgmuller_return', 'burgmuller_swallow', 'burgmuller_knight',
  'burgmuller_arabesque', 'burgmuller_pastoral', 'burgmuller_innocence',
  'burgmuller_progress', 'burgmuller_clear_stream', 'burgmuller_tender_flower',
  'burgmuller_consolation', 'burgmuller_ballade', 'burgmuller_ave_maria',
  'burgmuller_tarantella'
];

const uncertain = [
  'saint_saens_swan', 'massenet_meditation', 'faure_sicilienne',
  'gounod_ave_maria', 'rachmaninoff_prelude',
  // These have smaller files that might be uncertain
  'ravel_bolero', 'dvorak_new_world', 'strauss_radetzky', 'bizet_carmen',
  'albinoni_adagio', 'vivaldi_spring', 'pachelbel_canon', 'brahms_lullaby',
  'dvorak_humoresque', 'haydn_surprise', 'strauss_blue_danube', 'verdi_la_donna',
  'bizet_habanera', 'wagner_ride_valkyries', 'holst_jupiter', 'khachaturian_sabre',
  'schubert_ave_maria'
];

// Replace broken pieces with Burgmüller
const replacements = {
  'satie_gnossienne_1': { id: 'burgmuller_arabesque', title: 'Arabesque', zh: '阿拉贝斯克', mood: ['flowing', 'elegant', 'gentle'], tempo: 'medium', reason: 'A flowing, elegant piece that dances gracefully.' },
  'ravel_pavane': { id: 'burgmuller_pastoral', title: 'Pastoral', zh: '田园曲', mood: ['peaceful', 'countryside', 'gentle'], tempo: 'slow', reason: 'A peaceful countryside melody, like a sunny meadow.' },
  'liszt_liebestraum': { id: 'burgmuller_innocence', title: 'Innocence', zh: '天真', mood: ['sweet', 'simple', 'pure'], tempo: 'medium', reason: 'A sweet, simple tune full of childlike wonder.' },
  'handel_sarabande': { id: 'burgmuller_progress', title: 'Progress', zh: '进步', mood: ['determined', 'marching', 'bright'], tempo: 'medium', reason: 'A determined little march, always moving forward!' },
  'schubert_serenade': { id: 'burgmuller_clear_stream', title: 'The Clear Stream', zh: '清澈的小溪', mood: ['flowing', 'sparkling', 'nature'], tempo: 'medium', reason: 'Like water flowing in a sparkling brook.' },
  'brahms_waltz': { id: 'burgmuller_tender_flower', title: 'Tender Flower', zh: '娇嫩的花朵', mood: ['gentle', 'delicate', 'beautiful'], tempo: 'slow', reason: 'Gentle and delicate, like a flower opening.' },
  'mendelssohn_spring_song': { id: 'burgmuller_consolation', title: 'Consolation', zh: '安慰', mood: ['comforting', 'warm', 'gentle'], tempo: 'slow', reason: 'A warm, comforting melody like a hug.' },
  'mendelssohn_wedding_march': { id: 'burgmuller_ballade', title: 'Ballade', zh: '叙事曲', mood: ['storytelling', 'dramatic', 'expressive'], tempo: 'medium', reason: 'Like a story being told through music.' },
  'haydn_serenade': { id: 'burgmuller_ave_maria', title: 'Ave Maria', zh: '圣母颂', mood: ['peaceful', 'reverent', 'beautiful'], tempo: 'slow', reason: 'A peaceful, beautiful prayer in music.' },
  'elgar_salut_damour': { id: 'burgmuller_tarantella', title: 'Tarantella', zh: '塔兰泰拉舞曲', mood: ['exciting', 'dancing', 'fast'], tempo: 'fast', reason: 'A fast, exciting Italian dance!' },
};

// Apply replacements
Object.entries(replacements).forEach(([oldId, newPiece]) => {
  const oldPattern = new RegExp(`id: "${oldId}"[\\s\\S]*?reasonForKids: "[^"]*"`, 'g');

  content = content.replace(oldPattern, (match) => {
    return `id: "${newPiece.id}",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "${newPiece.title}", zh: "${newPiece.zh}" },
    audioSrc: "/audio/${newPiece.id}.mp3",
    coverSrc: "/covers/${newPiece.id}.svg",
    moodTags: ${JSON.stringify(newPiece.mood)},
    tempo: "${newPiece.tempo}",
    reasonForKids: "${newPiece.reason}"`;
  });
});

// Add verificationStatus to each piece
content = content.replace(/reasonForKids: "([^"]*)"\s*\}/g, (match, reason) => {
  return `reasonForKids: "${reason}",
    verificationStatus: "likely"
  }`;
});

// Update verified pieces
verified.forEach(id => {
  const pattern = new RegExp(`(id: "${id}"[\\s\\S]*?verificationStatus: )"likely"`, 'g');
  content = content.replace(pattern, '$1"verified"');
});

// Update uncertain pieces
uncertain.forEach(id => {
  const pattern = new RegExp(`(id: "${id}"[\\s\\S]*?verificationStatus: )"likely"`, 'g');
  content = content.replace(pattern, '$1"uncertain"');
});

fs.writeFileSync('./lib/musicData.ts', content);
console.log('Updated musicData.ts with verification status');

// Count statuses
const verifiedCount = (content.match(/verificationStatus: "verified"/g) || []).length;
const likelyCount = (content.match(/verificationStatus: "likely"/g) || []).length;
const uncertainCount = (content.match(/verificationStatus: "uncertain"/g) || []).length;

console.log('\nVerification Status Summary:');
console.log('  Verified:', verifiedCount);
console.log('  Likely:', likelyCount);
console.log('  Uncertain:', uncertainCount);
console.log('  Total:', verifiedCount + likelyCount + uncertainCount);
