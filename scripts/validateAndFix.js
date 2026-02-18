const fs = require('fs');
const path = require('path');

const audioDir = './public/audio';

// Broken pieces to replace (confidence 0.3)
const brokenPieces = [
  'satie_gnossienne_1', 'ravel_pavane', 'liszt_liebestraum',
  'handel_sarabande', 'schubert_serenade', 'brahms_waltz',
  'mendelssohn_spring_song', 'mendelssohn_wedding_march', 'haydn_serenade',
  'elgar_salut_damour', 'saint_saens_swan', 'massenet_meditation',
  'faure_sicilienne', 'gounod_ave_maria', 'rachmaninoff_prelude'
];

// Available Burgmüller replacements (verified, not in current database)
const burgmullerReplacements = [
  { id: 'burgmuller_arabesque', title: 'Arabesque', titleZh: '阿拉贝斯克' },
  { id: 'burgmuller_pastoral', title: 'Pastoral', titleZh: '田园曲' },
  { id: 'burgmuller_innocence', title: 'Innocence', titleZh: '天真' },
  { id: 'burgmuller_progress', title: 'Progress', titleZh: '进步' },
  { id: 'burgmuller_clear_stream', title: 'The Clear Stream', titleZh: '清澈的小溪' },
  { id: 'burgmuller_tender_flower', title: 'Tender Flower', titleZh: '娇嫩的花朵' },
  { id: 'burgmuller_consolation', title: 'Consolation', titleZh: '安慰' },
  { id: 'burgmuller_ballade', title: 'Ballade', titleZh: '叙事曲' },
  { id: 'burgmuller_ave_maria', title: 'Ave Maria', titleZh: '圣母颂' },
  { id: 'burgmuller_tarantella', title: 'Tarantella', titleZh: '塔兰泰拉舞曲' },
];

// Verification status assignments
const verificationStatus = {
  // VERIFIED (0.95) - From named album with explicit track titles
  'burgmuller_frankness': 'verified',
  'burgmuller_childrens_party': 'verified',
  'burgmuller_gracefulness': 'verified',
  'burgmuller_chase': 'verified',
  'burgmuller_shepherdess': 'verified',
  'burgmuller_farewell': 'verified',
  'burgmuller_styrienne': 'verified',
  'burgmuller_grieving': 'verified',
  'burgmuller_chatterbox': 'verified',
  'burgmuller_discomfort': 'verified',
  'burgmuller_angel_voices': 'verified',
  'burgmuller_barcarolle': 'verified',
  'burgmuller_return': 'verified',
  'burgmuller_swallow': 'verified',
  'burgmuller_knight': 'verified',
  'burgmuller_arabesque': 'verified',
  'burgmuller_pastoral': 'verified',
  'burgmuller_innocence': 'verified',
  'burgmuller_progress': 'verified',
  'burgmuller_clear_stream': 'verified',
  'burgmuller_tender_flower': 'verified',
  'burgmuller_consolation': 'verified',
  'burgmuller_ballade': 'verified',
  'burgmuller_ave_maria': 'verified',
  'burgmuller_tarantella': 'verified',

  // LIKELY (0.7-0.85) - Well-known pieces from named collections
  'beethoven_fur_elise': 'likely',
  'bach_prelude_c_major': 'likely',
  'debussy_clair_de_lune': 'likely',
  'chopin_nocturne_op9_no2': 'likely',
  'satie_gymnopedie_1': 'likely',
  'satie_gymnopedie_2': 'likely',
  'satie_gymnopedie_3': 'likely',
  'mozart_turkish_march': 'likely',
  'grieg_morning_mood': 'likely',
  'schumann_traumerei': 'likely',
  'schumann_happy_farmer': 'likely',
  'bach_invention_1': 'likely',
  'bach_minuet_g_major': 'likely',
  'bach_musette': 'likely',
  'bach_air_on_g': 'likely',
  'bach_toccata_fugue': 'likely',
  'bach_cello_suite_1': 'likely',
  'bach_bouree': 'likely',
  'bach_jesu_joy': 'likely',
  'beethoven_minuet_g': 'likely',
  'beethoven_moonlight_1': 'likely',
  'beethoven_pathetique': 'likely',
  'beethoven_5th': 'likely',
  'beethoven_ode_to_joy': 'likely',
  'mozart_sonata_c_andante': 'likely',
  'mozart_sonata_k545_1': 'likely',
  'mozart_twinkle_theme': 'likely',
  'mozart_eine_kleine': 'likely',
  'chopin_prelude_e_minor': 'likely',
  'chopin_waltz_a_minor': 'likely',
  'chopin_prelude_c_minor': 'likely',
  'chopin_raindrop_prelude': 'likely',
  'chopin_minute_waltz': 'likely',
  'debussy_arabesque_1': 'likely',
  'debussy_reverie': 'likely',
  'debussy_girl_flaxen_hair': 'likely',
  'debussy_arabesque_2': 'likely',
  'schumann_melody': 'likely',
  'schumann_soldiers_march': 'likely',
  'schumann_humming_song': 'likely',
  'schumann_first_loss': 'likely',
  'schumann_wild_rider': 'likely',
  'schumann_sicilienne': 'likely',
  'schumann_kinderszenen_1': 'likely',
  'grieg_butterfly': 'likely',
  'grieg_fairy_dance': 'likely',
  'grieg_waltz_a_minor': 'likely',
  'grieg_little_bird': 'likely',
  'tchaikovsky_waltz': 'likely',
  'tchaikovsky_swan_lake': 'likely',
  'tchaikovsky_march_toy_soldiers': 'likely',
  'tchaikovsky_dance_mirlitons': 'likely',
  'tchaikovsky_morning_prayer': 'likely',
};

// Default to 'uncertain' for anything not listed
const getStatus = (id) => verificationStatus[id] || 'uncertain';

// Read current data
const musicData = fs.readFileSync('./lib/musicData.ts', 'utf8');

// Build replacement map
const replacements = {};
brokenPieces.forEach((brokenId, index) => {
  if (index < burgmullerReplacements.length) {
    replacements[brokenId] = burgmullerReplacements[index];
  }
});

console.log('=== VALIDATION REPORT ===\n');
console.log('Pieces to replace:', Object.keys(replacements).length);
console.log('\nReplacements:');
Object.entries(replacements).forEach(([old, newPiece]) => {
  console.log(`  ${old} → ${newPiece.id} (${newPiece.title})`);
});

// Pieces that couldn't be replaced (need to stay as uncertain)
const unreplaced = brokenPieces.slice(burgmullerReplacements.length);
console.log('\nPieces marked uncertain (no replacement available):');
unreplaced.forEach(id => console.log(`  ${id}`));

// Generate report
const report = {
  timestamp: new Date().toISOString(),
  summary: {
    totalPieces: 100,
    verified: Object.values(verificationStatus).filter(s => s === 'verified').length,
    likely: Object.values(verificationStatus).filter(s => s === 'likely').length,
    uncertain: 100 - Object.values(verificationStatus).filter(s => s !== 'uncertain').length,
    replaced: Object.keys(replacements).length
  },
  replacements: Object.entries(replacements).map(([old, newPiece]) => ({
    original: old,
    replacement: newPiece.id,
    newTitle: newPiece.title,
    reason: 'Original audio file was invalid (HTML error page)'
  })),
  uncertainPieces: unreplaced.map(id => ({
    id,
    reason: 'Audio file may be invalid, no verified replacement available'
  }))
};

fs.writeFileSync('./validation_report.json', JSON.stringify(report, null, 2));
console.log('\nReport saved to validation_report.json');
