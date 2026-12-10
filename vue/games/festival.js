// Original, local score-only variants for the lobby. No third-party game service.
const faces=['中','發','白','一萬','五萬','二筒','四筒','六筒','二索','五索'];
const mahjongInfo=[
 ['从左起连续三列出现同一张牌就能消除，牌面会自动补齐。','每列可任选一张同名牌，三、四、五列每种组合分别得 2、5、10 分。连消倍率为 1、2、3、5 倍，之后保持 5 倍。每轮最多连消 10 次。'],
 ['金牌参与消除后变成「胡」，能替代任何同名牌。','从左起连续至少三列同牌得分。三、四、五列每种组合分别得 2、5、10 分。金牌留作百搭一次，首列不出现百搭。连消倍率为 1、2、4、8、12 倍，之后保持 12 倍。每轮最多连消 10 次。']
];
const gifts=[
 ['横排和对角线连成三个相同图案得分。金牛可百搭。','每条线得 5 分，三只金牛连线得 10 分。中间一排全是金牛时，本局分数乘以 10。'],
 ['每列各找一只福鼠或一枚金币，连成寻宝路线。','从第一列起连续至少三列，每条路线得 3 分。四列连通每条得 8 分。任意位置每个福袋再加 1 分。'],
 ['从左起连成三列同图案即可消除，招财猫能提高倍率。','普通图案每种组合连三、四、五列分别得 2、5、10 分。每轮消除时，画面每只猫额外加一倍。连消再逐次提升倍率，最多 5 倍，每局最多连消 10 次。'],
 ['左右两列对称配对，集齐一对「囍」获得加分。','每排的外侧和内侧分别配对。每对相同的图案得 3 分，每对囍得 12 分。整排两对都配上时该排分数翻倍。']
];
const common=['coin','lamp','knot','orange','bag','ingot','envelope'];
const specs=[
 [[4,4,4,4,4],faces,[1,2,3,5]],
 [[4,5,5,5,4],faces,[1,2,4,8,12]],
 [[3,3,3],['ox',...common.slice(0,5)]],
 [[3,3,3,3],['mouse',...common.slice(0,6)]],
 [[3,4,4,4,3],['cat',...common],[1,2,3,4,5]],
 [[3,3,3,3],['joy',...common.slice(0,6)]]
];
const pictures={
 ox:[2,'金牛'], mouse:[3,'福鼠'],cat:[4,'招财猫'],coin:[6,'金币'],lamp:[7,'灯笼'],joy:[8,'双喜'],
 ingot:[3,'元宝',true],knot:[4,'中国结',true],bag:[5,'福袋',true],envelope:[6,'红包',true],orange:[8,'橘子',true]
};
const coord=[.32,50,99.68];
function mahjongTile(value){
 const golden=value.startsWith('金'),face=golden?value.slice(1):value;
 const [num,suit]=face;
 let ink='red',body=face;
 if(suit==='筒'||suit==='索'){
   const count='一二三四五六'.indexOf(num)+1;
   body='<span class="pips pip'+count+(suit==='索'?' bamboo':'')+'">'+'<u></u>'.repeat(count)+'</span>';
 }else if(suit==='萬'){
   body='<span class="wan"><b>'+num+'</b>萬</span>';
 }else if(face==='白'){
   body='<span class="whiteDragon"></span>';
 }else if(face==='發')ink='green';
 else if(face==='胡')ink='wild';
 return '<i class="tile mj '+ink+(golden?' gilded':'')+'" role="img" aria-label="'+value+'">'+body+'</i>';
}
function piece(value){
 const pic=pictures[value];
 if(!pic)return mahjongTile(value);
 const [n,title,prior]=pic;
 return '<i role="img" aria-label="'+title+'" class="tile festivalIcon '+(prior?'prior':'')+'" style="background-position:'+coord[n%3]+'% '+coord[Math.floor(n/3)]+'%"></i>';
}
const base=id=>id.startsWith('金')?id.slice(1):id;
const product=a=>a.reduce((p,col)=>p*col.length,1);
function positions(col,c,predicate){
 return col.flatMap((v,r)=>predicate(v)?[c*10+r]:[]);
}
// Each cell uses a column and a row, encoded independently of variable column heights.
export function matchWays(columns){
 const used=new Set();
 let score=0,ways=0;
 for(const face of new Set(columns[0].map(base))){
   if(face==='cat'||face==='胡')continue;
   const run=[];
   for(const [c,col] of columns.entries()){
     const ids=positions(col,c,v=>base(v)===face||v==='胡');
     if(!ids.length)break;
     run.push(ids);
   }
   if(run.length<3)continue;
   const count=product(run);
   score+=count*[0,0,0,2,5,10][run.length];
   ways+=count;
   run.flat().forEach(i=>used.add(i));
 }
 return {cells:[...used],score,ways};
}
export function matchGifts(id,columns){
 const used=new Set();
 let points=0,label='';
 if(id===11){
   let lines=0;
   for(const rows of [[0,0,0],[1,1,1],[2,2,2],[0,1,2],[2,1,0]]){
     const values=rows.map((r,c)=>columns[c][r]).filter(v=>v!=='ox');
     if(new Set(values).size>1)continue;
     points+=values.length?5:10;lines++;
     rows.forEach((r,c)=>used.add(10*c+r));
   }
   const ten=columns.every(col=>col[1]==='ox');
   if(ten)points*=10;
   if(lines)label=lines+' 条连线'+(ten?' ×10':'');
 }else if(id===12){
   const path=[];
   for(const [c,col] of columns.entries()){
     const spots=positions(col,c,v=>v==='mouse'||v==='coin');
     if(!spots.length)break;
     path.push(spots);
   }
   if(path.length>=3){
     points=product(path)*(path.length===4?8:3);
     path.flat().forEach(i=>used.add(i));
     label=product(path)+' 条路线';
   }
   const bags=columns.flatMap((col,c)=>positions(col,c,v=>v==='bag'));
   points+=bags.length;bags.forEach(i=>used.add(i));
   if(bags.length)label+=(label?' · ':'')+'福袋 ×'+bags.length;
 }else if(id===14){
   let pairs=0,full=0;
   for(let r=0;r<3;r++){
     let count=0,subtotal=0;
     for(const c of [0,1]){
       if(columns[c][r]!==columns[3-c][r])continue;
       used.add(10*c+r);used.add(10*(3-c)+r);
       subtotal+=columns[c][r]==='joy'?12:3;
       count++;pairs++;
     }
     if(count===2){subtotal*=2;full++}
     points+=subtotal;
   }
   if(pairs)label=pairs+' 对'+(full?' · 双喜翻倍':'');
 }
 return {columns,cells:[...used],points,label};
}
export function festivalGame(id,rng){
 const index=id-9;
 const [heights,pool,multipliers]=specs[index];
 const info=[...mahjongInfo,...gifts][index];
 const draw=c=>{
  const v=rng.pick(pool);
  return id===10&&c>0&&c<4&&rng.nextInt(6)===0?'金'+v:v;
 };
 function randomGrid(){
   return heights.map((n,c)=>Array.from({length:n},()=>draw(c)));
 }
 function run(){
   let columns=randomGrid();
   if(!multipliers)return [matchGifts(id,columns)];
   const frames=[];
   for(let k=0;k<10;k++){
     const {score,cells,ways}=matchWays(columns);
     const cats=id===13?columns.flat().filter(v=>v==='cat').length:0;
     const factor=multipliers[Math.min(k,multipliers.length-1)]*(1+cats);
     const points=score*factor;
     const label=ways?(k+1)+' 连消 · '+ways+' 路 ×'+factor:'';
     frames.push({columns,cells,points,label,step:k});
     if(!ways||k===9)break;
     columns=columns.map((col,c)=>{
       const keep=col.flatMap((v,r)=>!cells.includes(c*10+r)?[v]:v.startsWith('金')?['胡']:[]);
       const refill=Array.from({length:col.length-keep.length},()=>draw(c));
       return refill.concat(keep);
     });
   }
   return frames;
 }
 const initial=heights.map((n,c)=>Array.from({length:n},(_,r)=>pool[(c*3+r*2+(r===1?1:0))%pool.length]));
 if(id===10){initial[1][1]='金發';initial[2][2]='金中';initial[3][3]='金五萬'}
 if(id===11)initial[1][1]='ox';
 if(id===12)initial[1][1]='mouse';
 if(id===13)initial[2][1]='cat';
 if(id===14){initial[0][1]='joy';initial[3][1]='joy'}
 const allowed=new Set(id===10?[...faces,...faces.map(v=>'金'+v),'胡']:pool);
 const valid=cols=>Array.isArray(cols)&&cols.length===heights.length&&cols.every((col,i)=>
  Array.isArray(col)&&col.length===heights[i]&&col.every(v=>allowed.has(v)));
 return {id,heights,pool,multipliers,info,run,piece,initial,valid,
   portrait:coord[index%3]+'% '+coord[Math.floor(index/3)]+'%',
   intro:['五列四排 · 连消加倍','金牌百搭 · 连消加倍','金牛百搭 · 中线十倍','福鼠寻宝 · 收集福袋','招财猫 · 连消加倍','左右配对 · 双喜翻倍'][index]};
}
