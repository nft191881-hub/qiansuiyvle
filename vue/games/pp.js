// Gate of Olympus, adapted from zainurrifaim. MIT, see NOTICE.txt.
// Each reel stops independently. No outcome overrides or forced misses.
const PAYOUTS = {
'⚡': 250,
'🏛️': 200,
'⭐': 150,
'💎': 100,
'🏆': 75,
'🔱': 40,
};

// --- NEW: REEL STRIPS ---
// These arrays define the fixed order of symbols on each reel.
// This is more realistic than pure randomness on each spin.
const REEL_1_STRIP = ['⚡', '💎', '🏛️', '🏆', '⭐', '🔱', '💎', '🏆', '🏛️', '⚡', '⭐', '🔱', '💎', '🏆', '⚡', '🏛️', '⭐', '🔱', '💎', '🏆', '🏛️', '⭐', '⚡', '🔱'];
const REEL_2_STRIP = ['💎', '🏆', '🔱', '⭐', '⚡', '🏛️', '🏆', '⭐', '💎', '🔱', '⚡', '🏛️', '💎', '🏆', '⭐', '🔱', '⚡', '🏛️', '⭐', '🏆', '💎', '🔱', '⚡', '🏛️'];
const REEL_3_STRIP = ['🏆', '⚡', '⭐', '💎', '🔱', '🏛️', '⚡', '💎', '⭐', '🏆', '🔱', '🏛️', '⚡', '🏆', '⭐', '💎', '🔱', '🏛️', '🏆', '⚡', '⭐', '💎', '🔱', '🏛️'];
const ALL_REEL_STRIPS = [REEL_1_STRIP, REEL_2_STRIP, REEL_3_STRIP];


export function olympus(rng) {
  const columns = ALL_REEL_STRIPS.map(strip => {
    const start = rng.nextInt(strip.length);
    return [0,1,2].map(offset => strip[(start+offset)%strip.length]);
  });
  const center = columns[0][1];
  const hit = columns.every(col=>col[1]===center);
  return {columns, points:hit ? PAYOUTS[center] : 0,
          cells:hit ? [1,4,7] : [], label:hit ? '中线连成' : ''};
}

// ZPlay by cvsz, adapted for browser-only play. MIT, see NOTICE.txt.
// Strip out purchases, progression, bonuses for sharing, and all currency UI.
const SYMBOLS = [
  { id: 'A', name: 'Ace', color: '#FFD700', weight: 20, payout: [10, 25, 100] },
  { id: 'K', name: 'King', color: '#FF6B6B', weight: 20, payout: [8, 20, 80] },
  { id: 'Q', name: 'Queen', color: '#4ECDC4', weight: 20, payout: [6, 15, 60] },
  { id: 'J', name: 'Jack', color: '#45B7D1', weight: 20, payout: [5, 12, 50] },
  { id: '10', name: 'Ten', color: '#FFA07A', weight: 20, payout: [4, 10, 40] },
  { id: 'WILD', name: 'Wild', color: '#9B59B6', weight: 5, payout: [50, 200, 500] },
  { id: 'SCATTER', name: 'Scatter', color: '#E74C3C', weight: 3, payout: [0, 0, 0] },
  { id: 'BONUS', name: 'Bonus', color: '#F39C12', weight: 3, payout: [0, 0, 0] },
]

const PAYLINE_PATTERNS = {
  9: [
    [1, 1, 1, 1, 1], // middle
    [0, 0, 0, 0, 0], // top
    [2, 2, 2, 2, 2], // bottom
    [0, 1, 2, 1, 0], // V
    [2, 1, 0, 1, 2], // inverted V
    [0, 0, 1, 2, 2], // diagonal down-right
    [2, 2, 1, 0, 0], // diagonal up-right
    [1, 0, 0, 0, 1], // C
    [1, 2, 2, 2, 1], // inverted C
  ],
  10: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [0, 2, 1, 2, 0],
  ],
  25: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [0, 2, 1, 2, 0],
    [2, 0, 1, 0, 2],
    [0, 0, 0, 1, 2],
    [2, 2, 2, 1, 0],
    [1, 1, 0, 0, 0],
    [1, 1, 2, 2, 2],
    [0, 1, 0, 1, 0],
    [2, 1, 2, 1, 2],
    [0, 2, 0, 2, 0],
    [2, 0, 2, 0, 2],
    [1, 0, 2, 0, 1],
    [1, 2, 0, 2, 1],
    [0, 1, 2, 0, 2],
    [2, 1, 0, 2, 0],
    [0, 2, 1, 0, 2],
    [2, 0, 1, 2, 0],
  ],
  30: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [0, 2, 1, 2, 0],
    [2, 0, 1, 0, 2],
    [0, 0, 0, 1, 2],
    [2, 2, 2, 1, 0],
    [1, 1, 0, 0, 0],
    [1, 1, 2, 2, 2],
    [0, 1, 0, 1, 0],
    [2, 1, 2, 1, 2],
    [0, 2, 0, 2, 0],
    [2, 0, 2, 0, 2],
    [1, 0, 2, 0, 1],
    [1, 2, 0, 2, 1],
    [0, 1, 2, 0, 2],
    [2, 1, 0, 2, 0],
    [0, 2, 1, 0, 2],
    [2, 0, 1, 2, 0],
    [0, 0, 2, 0, 0],
    [2, 0, 0, 0, 2],
    [0, 2, 2, 2, 0],
    [1, 1, 1, 0, 2],
  ],
  40: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [0, 2, 1, 2, 0],
    [2, 0, 1, 0, 2],
    [0, 0, 0, 1, 2],
    [2, 2, 2, 1, 0],
    [1, 1, 0, 0, 0],
    [1, 1, 2, 2, 2],
    [0, 1, 0, 1, 0],
    [2, 1, 2, 1, 2],
    [0, 2, 0, 2, 0],
    [2, 0, 2, 0, 2],
    [1, 0, 2, 0, 1],
    [1, 2, 0, 2, 1],
    [0, 1, 2, 0, 2],
    [2, 1, 0, 2, 0],
    [0, 2, 1, 0, 2],
    [2, 0, 1, 2, 0],
    [0, 0, 2, 0, 0],
    [2, 0, 0, 0, 2],
    [0, 2, 2, 2, 0],
    [1, 1, 1, 0, 2],
    [2, 2, 2, 0, 0],
    [0, 0, 2, 2, 2],
    [1, 0, 1, 0, 1],
    [2, 0, 2, 0, 2],
    [0, 2, 0, 2, 0],
    [1, 2, 1, 2, 1],
    [0, 1, 0, 2, 1],
    [2, 1, 2, 0, 1],
    [1, 0, 2, 1, 0],
    [1, 2, 0, 1, 2],
  ],
}


export const modes = [
  ['幸运九线',9],['十线寻宝',10],['财富 25 线',25],
  ['星光 30 线',30],['帝国 40 线',40],['宝石收集',0]
];
export function scoreClassic(columns,mode) {
  const count=modes[mode][1];
  const sets = new Set();
  let points=0, lines=0;
  // The source contains repeated paths. Count each shape once and fill vacant paths.
  const routes=new Map((PAYLINE_PATTERNS[count]||[]).map(p=>[p.join(''),p]));
  for(const p of [[1,2,0,2,0],[1,0,2,0,2],[2,0,1,0,2],[0,2,1,2,0],[2,1,0,0,1]]) {
    if(routes.size >= count) break;
    routes.set(p.join(''),p);
  }
  for(const path of routes.values()){
    const row=path.map((r,c)=>columns[c][r]);
    const first=row.find(s=>s!=='WILD')||'WILD';
    if(first==='BONUS'||first==='SCATTER')continue;
    let length=0;
    while(length<5&&(row[length]===first||row[length]==='WILD'))length++;
    if(length<3)continue;
    // The three score entries are for runs of 3, 4 and 5 respectively.
    points+=SYMBOLS.find(s=>s.id===first).payout[length-3];
    lines++;
    for(let c=0;c<length;c++)sets.add(c*3+path[c]);
  }
  const labels=lines ? [lines+' 条连线'] : [];
  for (const [id,name] of [['SCATTER','宝石'],['BONUS','宝箱']]){
    const locations=[];
    columns.flat().forEach((symbol,i)=>{if(symbol===id)locations.push(i)});
    const threshold=count ? 3 : 2;
    if(locations.length>=threshold){
      points+=5*(locations.length-threshold+1);
      locations.forEach(i=>sets.add(i));
      labels.push(name+' × '+locations.length);
    }
  }
  return {columns,points,cells:[...sets],label:labels.join(' · ')};
}
export function classic(rng,mode) {
  const weights=s=>mode!==5 ? s.weight :
    (s.id==='SCATTER'||s.id==='BONUS' ? 12 : s.weight);
  const columns=Array.from({length:5},()=>Array.from({length:3},
    ()=>rng.pickWeighted(SYMBOLS,weights).id));
  return scoreClassic(columns,mode);
}
