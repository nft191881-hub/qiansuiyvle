import {createRng} from './pg/rng.js';
import {rules, factors, spin} from './mahjong-engine.js?v=jade1';
import {face, icon} from './mahjong-art.js?v=jade1';

const whole=n=>n.toLocaleString('zh-CN');
const button=(key,label,svg)=>`<button class="m-${key}" data-act="${key}" aria-label="${label}" title="${label}">${icon(svg||key)}</button>`;
const starter = {
  9:['發 八萬 五筒 二索','中 金五索 二筒 發','二索 白 胡 五筒','五筒 中 金發 二筒','白 八萬 五索 中'],
  10:['中 五筒 白 二索','八萬 三筒 金發 五索 二筒','二索 胡 白 金八萬 發','五筒 中 五索 三筒 二筒','發 金中 二筒 八萬']
};
function initial(id){
  return starter[id].map((row,c)=>row.split(' ').map(s=>({name:s.replace('金',''),gold:c>0&&c<4&&s.startsWith('金')})));
}

export function mount(root,id,game,onBack,theme) {
  const fmt=theme?.fmt||whole;
  const draw=theme?.face||face;
  const spec=rules[id], second=id===10, ways=second?2000:1024;
  const rng=createRng(), key='ht-arcade-'+game[5]+'-0';
  const read=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}};
  const save=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}};
  const empty=()=>({round:0,total:0,points:0,left:0,bonusTotal:0,scale:1,...(theme?{unit:1}:{}),board:theme?theme.initial():initial(id),history:[]});
  let state=empty();
  const old=read(key+'-jade')||read(key);
  const valid=n=>Number.isSafeInteger(n)&&n>=0;
  if(old&&[old.round,old.total,old.points].every(valid)){
    Object.assign(state,{round:old.round,total:old.total,points:old.points});
    if(Array.isArray(old.board)&&old.board.length===5&&old.board.every((r,c)=>
        Array.isArray(r)&&r.length===spec.rows[c]&&r.every(t=>t&&
        (Object.hasOwn(spec.scores,t.name)||['胡','百搭'].includes(t.name))))&&
        [old.left,old.bonusTotal,old.scale].every(valid)&&old.scale>=1&&old.scale<=10&&
        Array.isArray(old.history)&&old.history.every(h=>[h.round,h.points,h.chains].every(valid))) state=old;
  }
  if(theme&&old&&![1,3,10,30].includes(old.unit)){
    // Previous scores were stored as whole points.
    state.unit=1;
    for(const k of ['total','points','bonusTotal'])state[k]*=100;
    state.history.forEach(h=>h.points*=100);
    if(!state.round)state.board=theme.initial();
  }
  let savedSession=null, busy=false, auto=0, alive=true, muted=true, sound, timer, release;
  let fast=read('ht-jade-fast')===true, currentLevel=0;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration=ms=>Math.round(ms*(reduce?.1:fast?.38:1));
  const delay=ms=>new Promise(resolve=>{release=resolve;timer=setTimeout(resolve,duration(ms))});
  const persist=()=>{if(!savedSession) save(key+'-jade',state)};
  const query=sel=>root.querySelector('.m-'+sel);
  root.classList.add('mj-stage');
  if(theme)root.classList.add('mj-wood');
  root.innerHTML=`<div class="m-container"><div class="m-shell${second?' m-second':''}">
    <div class="m-game">${theme?theme.layout(button):`
      <div class="m-banner" role="group" aria-label="${game[0]}">
       ${button('back','返回大厅')}${button('menu','玩法与记录')}
      </div>
      <div class="m-track"><div class="m-ladder"></div></div>
      <div class="m-frame"><div class="m-felt"></div><div class="m-fx" aria-hidden="true"></div></div>
      <div class="m-status" role="status"></div>
      <div class="m-stats"><div><small class="m-balance">累计积分</small><b class="m-total"></b></div>
       <div><small>积分倍数</small><b class="m-scale"></b></div><div><small>本局得分</small><b class="m-earned"></b></div>
      </div>
      <div class="m-controls">${button('fast','极速旋转')}${button('minus','降低积分倍数')}${button('spin','旋转')}${button('plus','提高积分倍数')}${button('auto','自动旋转')}</div>
      <div class="m-foot">${button('sound','开启音效','mute')}<span>浩天 · 非官方试玩 · 仅虚拟积分</span><span class="m-mode"></span></div>
    `} </div>
    <div class="m-shade" hidden><section class="m-panel" role="dialog" aria-modal="true" aria-label="游戏选项"></section></div>
  </div></div>`;
  const shell=query('shell'), board=query('felt'), fx=query('fx'), panel=query('panel'), shade=query('shade');
  const status=s=>{
    const label=query('status');
    label.textContent=s;
    label.classList.toggle('w-news',!!theme&&s===tips[0]);
  };
  const tips=['赢得高达10倍奖金倍数！','3个或更多胡奖励12次或更多免费旋转','金色麻将连消后变为百搭'];
  const idle=theme?tips[0]:'集齐 3 个「胡」开启 '+spec.free+' 次免费旋转';
  let tipIndex=0;
  const ticker=theme?setInterval(()=>{
    if(busy||state.left||!shade.hidden||document.hidden)return;
    const label=query('status');
    if(tips.includes(label.textContent)){
      label.textContent=tips[++tipIndex%tips.length];
      label.classList.add('w-news');
      if(!reduce)label.animate([{transform:'translateX(95%)'},{transform:'translateX(0)'}],{duration:750,easing:'ease-out'});
    }
  },4200):null;
  const showScore=n=>{
    query('earned').textContent=theme&&!n?'':fmt(n);
    if(theme)query('earned').parentElement.classList.toggle('w-result',n>0);
  };
  function paint(cols){
    board.innerHTML=cols.map(reel=>`<div class="m-reel"><div class="m-band">${reel.map(draw).join('')}</div></div>`).join('');
  }
  function ladder(bonus,level){
    currentLevel=level;
    shell.classList.toggle('m-bonus',bonus);
    query('ladder').innerHTML=factors(bonus).map((x,i)=>`<b class="${i===level?'m-lit':''}">${theme?'x':'×'}${x}</b>`).join('');
  }
  function update(){
    query('balance').textContent=savedSession?'练习积分':'累计积分';
    query('total').textContent=fmt(state.total);
    query('scale').textContent='×'+state.scale;
    query('mode').textContent=state.left?'余 '+state.left+' 次':ways+' 路';
    query('minus').disabled=busy||!!auto||state.left>0||state.scale<=1;
    query('plus').disabled=busy||!!auto||state.left>0||state.scale>=10;
    query('menu').disabled=busy||!!auto;
    query('spin').disabled=busy&&!auto;
    query('spin').classList.toggle('m-rolling',busy&&!auto);
    query('spin').innerHTML=icon(auto?'stop':'spin');
    query('spin').setAttribute('aria-label',auto?'停止自动旋转':state.left?'免费旋转':'旋转');
    query('auto').innerHTML=auto?String(auto):icon('auto');
    query('auto').setAttribute('aria-label',auto?'停止连转':'自动旋转');
    query('auto').disabled=busy&&!auto;
    query('spin').title=query('spin').getAttribute('aria-label');
    query('auto').title=query('auto').getAttribute('aria-label');
    query('fast').setAttribute('aria-pressed',String(fast));
    if(theme){
      theme.update(query,state,busy||!!auto,fast,!!savedSession);
      if(!auto)query('auto').innerHTML=theme.auto;
      return;
    }
    query('sound').innerHTML=icon(muted?'mute':'sound');
    query('sound').setAttribute('aria-label',muted?'开启音效':'关闭音效');
    query('sound').title=muted?'开启音效':'关闭音效';
  }
  function restore(){
    paint(state.board);update();showScore(state.points);ladder(state.left>0,0);
    status(state.left?'免费旋转 · 剩余 '+state.left+' 次':state.round?'上局获得 '+fmt(state.points)+' 积分':idle);
  }
  function chime(notes,seconds=.16,type='sine'){
    if(muted||!sound||document.hidden) return;
    notes.forEach((freq,i)=>{
      const osc=sound.createOscillator(), gain=sound.createGain(), t=sound.currentTime+i*.072;
      osc.type=type;
      osc.frequency.setValueAtTime(freq,t);
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(.095,t+.008);
      gain.gain.exponentialRampToValueAtTime(.0001,t+seconds);
      osc.connect(gain).connect(sound.destination);
      osc.start(t);osc.stop(t+seconds+.01);
    });
  }
  function toggleSound(){
    try{
      sound??=new (window.AudioContext||window.webkitAudioContext)();
      muted=!muted;
      if(!muted){sound.resume();chime([523,659,784,1047],.35)}
      else sound.suspend();
      update();
    }catch{muted=true;status('此浏览器暂不支持音效')}
  }
  function motion(el,frames,ms,lag=0){
    if(!el.animate||reduce) return;
    return el.animate(frames,{duration:duration(ms),delay:duration(lag),easing:'cubic-bezier(.23,.6,.38,1)',fill:'backwards'});
  }
  function burst(target,coins=false){
    if(reduce||!target.animate) return;
    const rect=target.getBoundingClientRect(), box=fx.getBoundingClientRect();
    const x=rect.left+rect.width/2-box.left,y=rect.top+rect.height/2-box.top;
    for(let i=0;i<(coins?24:7);i++){
      const p=document.createElement('i'),a=i*2.4,dist=box.width*(coins?.48:.17)*(.4+Math.random());
      p.className=coins?'m-coin':'m-spark';
      p.style.left=x+'px';p.style.top=y+'px';fx.append(p);
      const tx=Math.cos(a)*dist,ty=Math.sin(a)*dist;
      const anim=motion(p,[{transform:'scale(.1)',opacity:1},
        {transform:`translate(${tx*.7}px,${ty*.7-20}px) rotate(130deg)`,opacity:1,offset:.45},
        {transform:`translate(${tx}px,${ty+(coins?160:32)}px) rotate(320deg) scale(.3)`,opacity:0}],coins?1250:650);
      if(anim)anim.onfinish=()=>p.remove();else p.remove();
    }
  }
  async function deal(cols){
    const previous=[...board.querySelectorAll('.m-band')];
    paint(cols);
    const bands=[...board.querySelectorAll('.m-band')];
    // Keep all three lengths of the strip inside its painted bounds during motion.
    // A timer can finish early on slow devices, so release each reel on its own last frame.
    const rolls=bands.map(async (band,i)=>{
      const reel=band.parentElement;
      const strip=document.createElement('div');
      strip.className='m-strip';
      const middle=band.cloneNode(true);
      middle.setAttribute('aria-hidden','true');
      previous[i].setAttribute('aria-hidden','true');
      middle.append(middle.firstElementChild);
      strip.append(band,middle,previous[i]);
      reel.append(strip);
      const slide=motion(strip,[
        {transform:'translateY(-66.666667%)'},
        {transform:'translateY(-31%)',filter:'blur(3px)',offset:.38},
        {transform:'translateY(-2%)',filter:'blur(0px)',offset:.82},
        {transform:'translateY(0)'}
      ],510,i*87);
      if(slide) await slide.finished.catch(()=>{});
      if(!alive)return;
      reel.replaceChildren(band);
      chime([cols[i].some(t=>t.name==='胡')?880:250+i*35],.105,'triangle');
    });
    await Promise.all(rolls);
    if(reduce&&alive)await delay(850);
  }
  async function highlight(frame){
    const marked=[];
    [...board.children].forEach((reel,i)=>{
      [...reel.firstChild.children].forEach((el,j)=>{
        const t=frame.board[i][j];
        if(frame.hits.has(t)){
          marked.push([el,t]);el.classList.add('m-hit');
        }else el.classList.add('m-dim');
      });
    });
    const paths=frame.lines.reduce((s,l)=>s+l.ways,0);
    status('第 '+(frame.step+1)+' 消　'+paths+' 路　+'+fmt(frame.points));
    showScore(frame.total);
    const n=[523,659,784,1047][currentLevel];chime([n,n*1.25,n*1.5],.32);
    motion(query('earned'),[{transform:'scale(1.35)',color:'#fff'},{transform:'none'}],400);
    await delay(465);
    if(!alive) return;
    for(const [el,t] of marked){
      burst(el);
      if(t.gold) motion(el,[{transform:'none'},{transform:'rotateY(90deg)',filter:'brightness(3)'}],260);
      else motion(el,[{transform:'none'},{transform:'scale(1.08)',filter:'brightness(2)'},{transform:'scale(.06)',opacity:0}],260);
    }
    await delay(255);
  }
  async function fall(cols){
    paint(cols);
    [...board.children].forEach((reel,c)=>{
      [...reel.firstChild.children].forEach((el,j)=>{
        const t=cols[c][j], dy=(t.from-j)*100;
        if(!dy&&!t.flip)return;
        motion(el,[{transform:`translateY(${dy}%) rotateY(${t.flip?-90:0}deg)`},
          {transform:'translateY(5%)',offset:.82},{transform:'none'}],380,c*23);
      });
    });
    chime(cols.flat().some(t=>t.flip)?[1047,1319,1568]:[380,310],.16,'triangle');
    await delay(485);
  }
  function close(){
    shade.hidden=true;panel.replaceChildren();
    query('game').inert=false;
    if(!busy)query('spin').focus({preventScroll:true});
  }
  function pop(title,body,special=false){
    query('game').inert=true;
    delete panel.dataset.view;
    panel.classList.toggle('m-prize',special);
    panel.innerHTML=button('close','关闭')+`<h3>${title}</h3>${body}`;
    panel.setAttribute('aria-label',title);
    shade.hidden=false;panel.scrollTop=0;
    (panel.querySelector('.m-primary')||panel.querySelector('.m-close')).focus({preventScroll:true});
  }
  function menu(kind){
    if(theme&&kind==='scores'){
      const rows=Object.entries(spec.scores).map(([name,v])=>
        `<tr><td><div class="w-sample">${draw({name})}</div>${name}</td>${v.map(n=>'<td>'+fmt(n*theme.cents(state))+'</td>').join('')}</tr>`).join('');
      pop('计分表',`<p>下表为当前设置下的单路积分，再乘以路数和连消倍率。</p>
        <table><thead><tr><th>牌面</th><th>3 列</th><th>4 列</th><th>5 列</th></tr></thead><tbody>${rows}</tbody></table>
        <button class="m-primary" data-act="menu">返回菜单</button>`);
      return;
    }
    if(theme&&kind==='rules'){
      pop('游戏规则',`<p>从最左列开始，相同牌连续出现至少 3 列得分。把每列的相同牌张数相乘就是路数，每种牌只计算最长组合。上下边缘露出的牌不参与计分。</p>
      <p>本局得分按单路积分 × 路数 × 连消倍率累加。每局从 ×1 开始，逐次升至 ×2、×3、×5。第二至第四列的金牌参与得分后变成元宝百搭，能替代所有普通牌。</p>
      <p>集齐 3 个胡字可得 12 次免费旋转，每多一个加 2 次，期间可再次触发。免费旋转的倍率为 ×2、×4、×6、×10。</p>
      <p>点击右侧数值调整积分。自动旋转中点击中央停止按钮结束连转，切到后台会自动停止连转。浩天自制试玩使用独立随机模型，积分仅在当前标签页有效，不扣费、不可兑换。</p>
      <button class="m-primary" data-act="menu">返回菜单</button>`);
      return;
    }
    const scores=Object.entries(spec.scores).map(([s,v])=>
      `<tr><td>${s}</td>${v.map(n=>'<td>'+n+'</td>').join('')}</tr>`).join('');
    pop(game[0]+' · '+ways+' 路',`
     <div class="m-options"><button data-act="history">本次记录</button>
     ${savedSession?'<button data-act="exit">退出练习</button>':state.left?'':'<button data-act="practice">免费旋转练习</button>'}</div>
     <p>从最左列起，相同牌连续出现至少 3 列即可得分。每列的张数相乘就是路数，同一种牌只算最长组合。</p>
     <p>消除后上方落牌，倍率依次升到 ×2、×3、×5。第 2 至 4 列的金牌参与得分后变成元宝百搭，可替代普通牌。</p>
     <p>集齐 3 个胡字夺宝牌，获得 ${spec.free} 次免费旋转，每多一个加 2 次，可重复触发。倍率变为 ×2、×4、×6、×10。${second?'第三列普通牌全部变金。':''}</p>
     <table><caption>单路基础分 × 路数 × 连消倍率 × 积分倍数</caption>
     <thead><tr><th>牌面</th><th>3 列</th><th>4 列</th><th>5 列</th></tr></thead><tbody>${scores}</tbody></table>
     <p>浩天自制玩法，使用独立随机模型。积分只在此标签页内记录，无现金价值。</p>
     <button class="m-primary" data-act="close">返回游戏</button>`);
  }
  function historyPanel(){
    pop('本次记录 · '+state.round+' 局',`<table><thead><tr><th>局数</th><th>模式</th><th>连消</th><th>积分</th></tr></thead>
      <tbody>${state.history.map(h=>`<tr><td>${h.round}</td><td>${h.bonus?'免费':'普通'}</td><td>${h.chains}</td><td>${fmt(h.points)}</td></tr>`).join('')}</tbody></table>
      <p>显示最近 20 局，累计 ${fmt(state.total)} 分。</p>
      <div class="m-options"><button data-act="menu">返回玩法</button>${state.left?'':'<button data-act="reset">重置积分</button>'}</div>`);
  }
  function prize(title,count,subtitle,act,label){
    chime([523,659,784,1047,1319,1568],.48);
    pop(title,`<strong>${count}</strong><p>${subtitle}</p><button class="m-primary" data-act="${act}">${label}</button>`,true);
  }
  function endPractice(){
    state=savedSession;savedSession=null;restore();
  }
  function dismiss(){
    close();
    if(savedSession&&!state.left) endPractice();
  }
  async function play(){
    if(busy||!alive||document.hidden)return;
    busy=true;
    try{
      do{
        const bonus=state.left>0;
        const scale=theme?theme.cents(state):state.scale;
        const result=spin(id,bonus,scale,rng);
        const chains=result.frames.length-1;
        update();ladder(bonus,0);showScore(0);
        status(bonus?'免费旋转 · 剩余 '+state.left+' 次':'金色麻将连消后变为百搭');
        await deal(result.frames[0].board);
        if(!alive)return;
        for(const [step,f] of result.frames.entries()){
          if(step){
            ladder(bonus,f.level);
            await fall(f.board);
            if(!alive)return;
          }
          if(f.hits.size){
            await highlight({...f,step});
            if(!alive)return;
          }
        }
        state.round++;state.total+=result.total;state.points=result.total;
        state.board=result.frames.at(-1).board;
        state.history.unshift({round:state.round,bonus,points:result.total,chains});
        state.history.length=Math.min(20,state.history.length);
        if(bonus){state.bonusTotal+=result.total;state.left--}
        else state.bonusTotal=0;
        state.left+=result.extra;
        persist();
        auto=Math.max(0,auto-1);
        if(result.extra||bonus&&!state.left)auto=0;
        update();
        status(chains?chains+' 连消 · 获得 '+fmt(result.total)+' 积分':bonus?'免费旋转累计 '+fmt(state.bonusTotal)+' 分':idle);
        if(result.total>=100*scale){
          burst(board,true);chime([659,784,988,1319,1568],.38);
        }
        if(result.extra){
          ladder(true,0);
          status('免费旋转 · 剩余 '+state.left+' 次');
          prize(bonus?'再次触发免费旋转':'获得免费旋转',result.extra+' 次',
            '连消倍率翻倍'+(second?' · 第三列变金':''),'continue','开始免费旋转');
        }else if(bonus&&!state.left){
          ladder(false,0);
          prize('免费旋转结束',fmt(state.bonusTotal),'共获得虚拟积分'+(savedSession?' · 练习分单独计算':''),'close',savedSession?'退出练习':'继续游戏');
        }else if(!auto&&result.total>=400*scale){
          prize(result.total>=1000*scale?'超级大奖':'大奖','+'+fmt(result.total),chains+' 连消 · 本局虚拟积分','close','收下积分');
        }
        if(auto) await delay(700);
      }while(auto&&alive&&!document.hidden);
    }finally{
      busy=false;
      if(alive)update();
    }
  }
  let sheetHandler;
  function sheets(){
    sheetHandler=theme.sheets({panel,pop,state,muted,practice:!!savedSession,run:n=>{auto=n},close,persist,update,play});
    return sheetHandler;
  }
  function action(e){
    if(theme&&e.target===shade){dismiss();return}
    const btn=e.target.closest('button[data-act]');
    if(!btn||btn.disabled||!alive)return;
    const k=btn.dataset.act;
    if(k==='back')return onBack();
    if(k==='sound'){
      toggleSound();
      if(theme)sheets()('menu');
      return;
    }
    if(k==='fast'){fast=!fast;save('ht-jade-fast',fast);update();return}
    if((k==='spin'||k==='auto')&&auto){auto=0;update();return}
    if(busy)return;
    if(theme){
      if(['menu','setting','auto'].includes(k))sheets();
      if(sheetHandler?.(k,btn))return;
      if(k==='rules'||k==='scores'){menu(k);return}
    }
    switch(k){
      case 'spin':play();break;
      case 'minus':case 'plus':
        if(state.left)return;
        if(theme)theme.step(state,k==='plus'?1:-1);
        else state.scale=Math.min(10,Math.max(1,state.scale+(k==='plus'?1:-1)));
        chime([k==='plus'?784:523]);update();persist();break;
      case 'auto':
        pop('自动旋转',`<p>可随时点击中央停止按钮，切到后台后停止连转。</p><div class="m-options">${(state.left?[state.left]:[5,10,20]).map(n=>`<button data-act="run" data-count="${n}">${n} 次</button>`).join('')}</div>`);break;
      case 'run':case 'continue':auto=k==='run'?Number(btn.dataset.count):state.left;close();play();break;
      case 'menu':menu();break;
      case 'history':historyPanel();break;
      case 'close':dismiss();break;
      case 'practice':
        if(state.left||savedSession)return;
        savedSession=state;state=empty();state.left=spec.free;restore();
        prize('免费旋转练习',state.left+' 次','练习分数不会计入累计积分','continue','开始免费旋转');break;
      case 'exit':close();endPractice();break;
      case 'reset':pop('重置积分','<p>只清除本款游戏在当前标签页的积分和记录。</p><div class="m-options"><button data-act="close">取消</button><button data-act="clear">确认重置</button></div>');break;
      case 'clear':if(!state.left){state=empty();persist();close();restore()}break;
    }
  }
  function visibility(){
    if(document.hidden){auto=0;update();sound?.suspend()}
    else if(!muted)sound?.resume();
  }
  function escape(e){
    if(!shade.hidden){e.preventDefault();e.stopImmediatePropagation();dismiss()}
  }
  root.addEventListener('cancel',escape,true);
  root.addEventListener('click',action);
  document.addEventListener('visibilitychange',visibility);
  restore();
  return ()=>{
    alive=false;root.getAnimations?.({subtree:true}).forEach(a=>a.cancel());auto=0;clearTimeout(timer);release?.();sound?.close();
    root.removeEventListener('cancel',escape,true);
    root.removeEventListener('click',action);
    document.removeEventListener('visibilitychange',visibility);
    clearInterval(ticker);root.classList.remove('mj-stage','mj-wood');
  };
}
