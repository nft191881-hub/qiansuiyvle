import {localEffects} from './sounds.js?v=4';
import {festivalGame} from './festival.js';
import {playSpin} from './pg/game-engine.js';
import {EXPERIMENTAL_PROFILE} from './pg/config.js';
import {createRng} from './pg/rng.js';
import {classic, olympus, modes} from './pp.js';

const tiger=['WILD','INGOT','CHARM','BAG','ENVELOPE','FIRECRACKER','ORANGE'];
const greek=['⚡','🏛️','⭐','💎','🏆','🔱'];
const royal=['A','K','Q','J','10','WILD','SCATTER','BONUS'];
const names=['福虎','元宝','中国结','福袋','红包','鞭炮','橘子'];
const greekNames=['闪电','神殿','星星','钻石','奖杯','三叉戟','皇冠','宝石','宝箱'];
const initial=[
 [['CHARM','ENVELOPE','BAG'],['INGOT','WILD','FIRECRACKER'],['ORANGE','BAG','INGOT']],
 [['💎','⚡','🏆'],['🔱','🏛️','⭐'],['⚡','💎','🏛️']],
 [['10','A','BONUS'],['K','Q','A'],['WILD','SCATTER','J'],['J','K','10'],['A','10','Q']]
];
function pgRound(rng){
 // Fixed unit per line. No wallet, deductions or money.
 const r=playSpin({bet:5,rng,config:EXPERIMENTAL_PROFILE});
 const cells=r.lineWins.flatMap(w=>w.line.map(([row,col])=>col*3+row));
 const columns=[0,1,2].map(c=>r.grid.map(row=>row[c]));
 const label=[r.featureTriggered?'福虎重转':'',r.fullGrid?'满屏 ×10':'',r.hit?r.lineWins.length+' 条连线':''].filter(Boolean).join(' · ');
 return {columns,cells,label,points:r.totalWin,feature:r.featureTriggered};
}
function piece(id,type){
 if(id===null)return '<i class="tile emptyTile" aria-label="空格"></i>';
 let index,alt;
 if(type===0){
   const i=tiger.indexOf(id);
   alt=names[i];index=i===0?0:i+2;
 }else if(type===1){
   index=greek.indexOf(id);alt=greekNames[index];
 }else{
   const k=royal.indexOf(id);
   if(k<5)return '<i class="tile letter letter'+k+'">'+id+'</i>';
   index=k+1;alt=greekNames[index];
 }
 const x=[.3,50,99.7][index%3],y=[.3,50,99.7][Math.floor(index/3)];
 return '<i role="img" aria-label="'+alt+'" class="tile picture" style="background-position:'+x+'% '+y+'%"></i>';
}
function instructions(type,mode){
 if(type===0)return ['横排或斜线上的三个图案相同即可得分，福虎能替代其他图案。','三行加两条对角线共五条线。橘子 3 分、鞭炮 5 分、红包 8 分、福袋 10 分、中国结 25 分、元宝 100 分、三只福虎 250 分。随机触发重转时保留匹配图案，空格不计分。满屏同类图案得分翻十倍。'];
 if(type===1)return ['只看中间一排，三个相同图案即可得分。','三列转轴各自随机停止。三叉戟 40 分、奖杯 75 分、钻石 100 分、星星 150 分、神殿 200 分、闪电 250 分。'];
 if(mode===5)return ['任意位置收集两颗宝石或两个宝箱即可得分。','宝石和宝箱分开计算，同类集齐两个得 5 分，每多一个再加 5 分。此模式不计算字母连线。'];
 return ['从最左列沿连线连续匹配三个以上相同字符，皇冠可替代字符。','当前有 '+modes[mode][1]+' 条线。连续 3、4、5 个的分值分别为 A 10/25/100、K 8/20/80、Q 6/15/60、J 5/12/50、10 为 4/10/40、纯皇冠 50/200/500。集齐三个宝石或三个宝箱另加 5 分，同类每多一个再加 5 分。'];
}
export function mount(root,id,game,onBack){
 const type=id-6, rng=createRng();
 const variant=id>=9?festivalGame(id,rng):null;
 const width=variant?.heights.length??(type===2?5:3);
 const drawTile=variant?.piece??(v=>piece(v,type));
 let mode=0, moving=false, timer, stopped=false, sound=false, audio;
 const fx=(id===6||id===7)?localEffects(id):null;
 const key='ht-arcade-'+game[5]+'-';
 const fmt=n=>n.toLocaleString('zh-CN');
 const get=k=>{try{return sessionStorage.getItem(key+k)}catch{return null}};
 const put=(k,v)=>{try{sessionStorage.setItem(key+k,v)}catch{}};
 if(type===2&&modes[+get('mode')])mode=+get('mode');
 const find=s=>root.querySelector(s);
 root.innerHTML=`<section class="machine type-${id}${variant?" festival":""}" aria-label="${game[0]}">
  <div class="machineTop">
   <button class="exit" autofocus><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>返回大厅</button>
   <button class="sound" aria-pressed="false">音效关</button>
  </div>
  <div class="gameHeading">
   <div class="portrait" style="--pos:${[.25,50,99.75][type%3]}%;--row:${id>=12?50:.3}%"></div>
   <div><small>${type===2?'本站合集':game[4]+' 风格'} · 免费试玩</small><h2>${game[0]}</h2></div>
  </div>
  ${type===2?`<label class="modes">切换玩法<select aria-label="切换玩法">${modes.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select></label>`:''}
  <div class="totals">
   <div>已玩局数<strong class="round"></strong></div>
   <div>本局得分<strong class="points"></strong></div>
   <div>累计积分<strong class="total"></strong></div>
  </div>
  ${variant?.multipliers?`<div class="multipliers" aria-label="连消倍率">${variant.multipliers.map(n=>'<b>×'+n+'</b>').join('')}</div>`:''}
  <div class="frame"><div class="board" style="--cols:${width}"></div></div>
  <div class="message" role="status" aria-live="polite"></div>
  <div class="controls"><button class="gold start">开始试玩</button><button class="restart">重新开始</button></div>
  <p class="hint"></p>
  <details><summary>计分规则</summary><p></p><a href="/vue/games/NOTICE.txt" target="_blank" rel="noopener">开源项目及许可</a></details>
  <div class="disclaimer">非官方试玩 · 虚拟积分仅供娱乐，不可兑换</div>
 </section>`;
 const board=find('.board'),start=find('.start'),reset=find('.restart'),select=find('select'),status=find('.message');
 let state;
 function tone(freq){
  if(!sound)return;
  try{
    audio??=new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==='suspended')audio.resume().catch(()=>{});
    const o=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime;
    o.frequency.value=freq;amp.gain.setValueAtTime(.045,t);amp.gain.exponentialRampToValueAtTime(.0001,t+.19);
    o.connect(amp).connect(audio.destination);o.start();o.stop(t+.2);
  }catch{sound=false;showSound()}
 }
 function showSound(){
  find('.sound').setAttribute('aria-pressed',String(sound));
  find('.sound').textContent=sound?'音效开':'音效关';
 }
 function totals(){
   find('.round').textContent=fmt(state.round);
   find('.points').textContent=fmt(state.points);
   find('.total').textContent=fmt(state.total);
 }
 function paint(columns,cells=[],animate=false){
  const pool=variant?.pool??[tiger,greek,royal][type];
  board.innerHTML=columns.map((col,c)=>{
   const extra=animate?Array.from({length:col.length*3},()=>drawTile(rng.pick(pool))).join(''):'';
   return '<div class="reel" style="--rows:'+col.length+'"><div class="strip" style="--time:'+(560+115*c)+'ms">'+col.map((v,r)=>{
    const hit=cells.includes(c*(variant?10:3)+r);
    return '<div class="spot'+(hit?' hit':'')+'">'+drawTile(v)+'</div>'
   }).join('')+extra+'</div></div>';
  }).join('');
  board.classList.toggle('rolling',animate);
 }
 function init(clear=false){
  state={round:0,total:0,points:0,columns:variant?.initial??initial[type],cells:[]};
  if(!clear){
   try{
    const old=JSON.parse(get(mode));
    const allowed=[tiger,greek,royal][type];
    if(old&&[old.round,old.total,old.points].every(Number.isSafeInteger)&&Array.isArray(old.cells)&&
     (variant?variant.valid(old.columns):old.columns.length===width&&old.columns.every(col=>col.length===3&&col.every(v=>v===null||allowed.includes(v)))))state=old;
   }catch{}
  }
  if(clear)put(mode,JSON.stringify(state));
  const [hint,rule]=variant?.info??instructions(type,mode);
  showMultiplier(0);
  find('.hint').textContent=hint;find('details p').textContent=rule;
  paint(state.columns,state.cells);totals();
  start.textContent=state.round?'再玩一局':'开始试玩';
  status.textContent=clear?'本轮积分已清零':state.round?'上局得分 '+fmt(state.points):variant?.intro??['五条连线 · 福虎百搭','中线三个相同图案得分',modes[mode][0]][type];
  status.classList.remove('earned');
 }
 function lock(value){
  moving=value;
  start.disabled=reset.disabled=value;
  if(select)select.disabled=value;
 }
 function showMultiplier(step){
  if(!variant?.multipliers)return;
  const target=Math.min(step,variant.multipliers.length-1);
  root.querySelectorAll('.multipliers b').forEach((item,n)=>item.classList.toggle('current',n===target));
 }
 start.onclick=()=>{
  if(moving||stopped)return;
  lock(true);if(fx)fx.play('spin');else tone(340);
  const frames=variant?variant.run():[type===0?pgRound(rng):type===1?olympus(rng):classic(rng,mode)];
  const res=frames.at(-1);
  const earned=frames.reduce((sum,f)=>sum+f.points,0);
  const combos=frames.filter(f=>f.points>0).length;
  showMultiplier(0);
  const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  status.classList.remove('earned');status.textContent='转动中…';
  start.textContent='转动中…';find('.points').textContent='—';
  paint(frames[0].columns,[],animate);
  let subtotal=0;
  function show(index){
    if(stopped)return;
    const current=frames[index];
    subtotal+=current.points;
    paint(current.columns,current.cells);
    if(current.points)showMultiplier(index);
    if(index<frames.length-1){
      find('.points').textContent=fmt(subtotal);
      status.textContent=current.label+' · +'+fmt(current.points)+' 分';
      status.classList.add('earned');
      start.textContent='连消中…';
      tone(490+index*52);
      timer=setTimeout(()=>show(index+1),animate?710:130);
      return;
    }
    state={round:state.round+1,total:state.total+earned,points:earned,columns:res.columns,cells:res.cells};
    put(mode,JSON.stringify(state));totals();
    const label=variant?.multipliers&&combos?combos+' 连消':res.label;
    status.textContent=(label?label+' · ':'')+(earned?'+'+fmt(earned)+' 分':'本局未得分');
    status.classList.toggle('earned',earned>0);
    if(fx)fx.play(res.feature?'feature':earned?'win':'lose');else tone(earned?740:240);
    start.textContent='再玩一局';lock(false);
  }
  timer=setTimeout(()=>show(0),animate?610+(width-1)*115:90);
 };
 if(select){
   select.value=String(mode);
   select.onchange=()=>{mode=Number(select.value);put('mode',mode);init()};
 }
 find('.sound').onclick=()=>{
   sound=!sound;
   try{
     if(fx){fx.set(sound);if(sound)fx.play(id===7?'lightning':'click')}
     else tone(550);
   }catch{sound=false;status.textContent='当前浏览器不支持音效'}
   showSound();
 };
 reset.onclick=()=>{if(!moving){fx?.play("click");init(true)}};
 find('.exit').onclick=onBack;
 init();
 return ()=>{stopped=true;clearTimeout(timer);fx?.close();audio?.close().catch(()=>{})};
}
