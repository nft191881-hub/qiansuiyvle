// Independent points-only model. The symbol weights are local to this game.
// Public rules: PG Soft MahjongWays_Gameinformation_ZH and Mahjong_Ways_2_Gameinformation_ZH.
export const rules = {
  9: {rows:[4,4,4,4,4], free:12, scores:{
    發:[15,60,100], 中:[10,40,80], 白:[8,20,60], 八萬:[6,15,40],
    五筒:[4,10,20], 五索:[4,10,20], 二筒:[2,5,10], 二索:[2,5,10]
  }},
  10: {rows:[4,5,5,5,4], free:10, scores:{
    發:[10,25,50], 中:[8,20,40], 白:[6,15,30], 八萬:[5,10,15],
    五筒:[3,5,12], 五索:[3,5,12], 三筒:[2,4,10], 二筒:[1,3,6], 二索:[1,3,6]
  }}
};
export const factors = bonus => bonus ? [2,4,6,10] : [1,2,3,5];
export const award = (id, count) => count < 3 ? 0 : rules[id].free + (count-3)*2;

export function evaluate(id, board) {
  const hits = new Set(), lines = [];
  let base = 0;
  // A wild may count towards several symbols but disappears only once.
  for(const [name,table] of Object.entries(rules[id].scores)) {
    const matches = [];
    let ways = 1;
    for(const reel of board) {
      const same = reel.filter(t=>t.name===name || t.name==='百搭');
      if(!same.length) break;
      matches.push(same);
      ways *= same.length;
    }
    const length=matches.length;
    if(length<3) continue;
    const value = table[length-3]*ways;
    base += value;
    lines.push({name,length,ways,value});
    matches.flat().forEach(t=>hits.add(t));
  }
  return {hits, lines, base};
}

export function refill(id, board, hits, bonus, rng) {
  const names=Object.keys(rules[id].scores);
  return rules[id].rows.map((height,col)=>{
    const kept = [];
    (board[col]||[]).forEach((tile,from)=>{
      if(!hits.has(tile)) kept.push({name:tile.name,gold:tile.gold,from});
      else if(tile.gold) kept.push({name:'百搭',gold:false,from,flip:true});
    });
    let scatter = kept.some(t=>t.name==='胡');
    const count = height-kept.length;
    const fresh = Array.from({length:count},(_,i)=>{
      const from=i-count;
      if(!scatter && rng.random()<0.027) {
        scatter=true;
        return {name:'胡',gold:false,from};
      }
      const name=rng.pickWeighted(names,n=>{
        const index=names.indexOf(n);
        return (index<3 ? 0.7 : 1.15) * (index%3===col%3 ? 3.8 : 1);
      });
      const gold=col>0 && col<4 && ((id===10 && bonus && col===2) || rng.random()<0.13);
      return {name,gold,from};
    });
    return fresh.concat(kept);
  });
}

export function spin(id, bonus, scale, rng) {
  const frames=[], ladder=factors(bonus);
  let board=refill(id,[],new Set(),bonus,rng), total=0;
  for(;;) {
    const {hits,lines,base}=evaluate(id,board);
    const level=Math.min(3,frames.length);
    const points=base*scale*ladder[level];
    total+=points;
    frames.push({board,hits,lines,level,points,total});
    if(!hits.size) break;
    board=refill(id,board,hits,bonus,rng);
  }
  const scatters=board.flat().filter(t=>t.name==='胡').length;
  return {frames,total,scatters,extra:award(id,scatters)};
}
