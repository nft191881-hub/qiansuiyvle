import {mount as run} from './mahjong.js?v=wood2';
import {icon as standard} from './mahjong-art.js?v=jade1';

// Positions in the locally illustrated 1448 x 1086 atlas, independent of screen size.
const cells={
  發:[60,26,285,331],中:[411,26,282,331],白:[754,26,287,331],八萬:[1102,26,286,331],
  五筒:[59,378,286,331],五索:[409,378,284,331],二筒:[755,378,286,331],二索:[1102,378,286,331],
  百搭:[48,734,316,329],胡:[406,747,287,296],金:[760,732,273,325]
};
function region(name){
  const [x,y,w,h]=cells[name];
  return `background-size:${144800/w}% ${108600/h}%;background-position:${100*x/(1448-w)}% ${100*y/(1086-h)}%`;
}
function face({name,gold}){
  const special=name==='胡'||name==='百搭';
  return `<div role="img" aria-label="${gold?'金色':''}${name==='胡'?'胡字夺宝':name}" class="w-stone ${gold?'w-gold':''} ${special?name==='胡'?'w-hu':'w-wild':''}">
    ${gold?`<i style="${region('金')}"></i>`:''}<i style="${region(name)}"></i>
  </div>`;
}
const paths={
  home:'<path fill="currentColor" d="M1 11 12 1l11 10-2 2-1-1v10h-6v-7h-4v7H4V12l-1 1Z"/>',
  user:'<circle cx="10" cy="14" r="9"/><circle cx="10" cy="12" r="2.8"/><path d="M4.8 21Q10 12 15.2 21M14 2h9m-6 3h6m-4 3h4"/>',
  avatar:'<circle cx="12" cy="7" r="5" fill="currentColor" stroke="none"/><path d="M2 20c0-9 20-9 20 0q0 2-10 2T2 20" fill="currentColor" stroke="none"/>',
  chip:'<circle cx="12" cy="12" r="10"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M15 9c-2-4-8-1-5 2 1.5 1.5 6 1 5 4-1 2-4 2-6 0m3-9v1m0 10v1"/>',
  crest:'<path d="m2 4 6-1 1-2h6l1 2 6 1v9q0 5-10 10Q2 18 2 13Z"/><path d="M6 8v7m4-7v7m-4-4h4m2-3h6m-3 0v7"/>',
  fast:'<path d="M7 12H4L15 1l-2 8h6l-3 4m-3 3-6 7 2-8M2 2l20 20"/>',
  turbo:'<path d="M5 13 16 1l-2 9h6L7 23l3-10Z" fill="currentColor"/>',
  auto:'<path d="M18 4a10 10 0 0 0-13 15m2 2a10 10 0 0 0 14-12M18 4l-4-1 3 4zM10 8l6 4-6 4Z"/>',
  scores:'<path d="M1 12h5l3 5 5-11 3 6h6"/>',
  info:'<path d="M12 4h.5M8 11l5-2-3 11 6-3" stroke-width="2.5"/>',
  history:'<path d="M4 7A9 9 0 1 1 3 15M4 2v5h5m3 0v6l4 2"/>',
  exit:'<path d="M9 3h10v18H9M4 12h10M8 8l-4 4 4 4"/>'
};
const svg=k=>paths[k]?`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`:standard(k);
const fmt=n=>(n/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
const initial=()=>['五筒 五索 二筒 二索','發 金中 胡 八萬','百搭 五索 二筒 百搭','發 胡 金白 八萬','五筒 五索 二筒 二索'].map(col=>col.split(' ').map(s=>({name:s.replace('金',''),gold:s.startsWith('金')})));
const units=[1,3,10,30], levels=Array.from({length:10},(_,i)=>i+1);
const totals=[...new Set(units.flatMap(u=>levels.map(n=>u*n)))].sort((a,b)=>a-b);
const cents=s=>s.unit*s.scale;

const coinDecor='<div class="w-coins" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>';
function bar(s){
  return `<div class="w-bar" aria-hidden="true">
    <span>${svg('user')}${fmt(s.total)}</span><span>${svg('crest')}</span><span>${fmt(cents(s)*20)}${svg('chip')}</span>
  </div>`;
}
function layout(button){
  return `<svg style="position:absolute;width:0;height:0" aria-hidden="true"><defs>
    <filter id="ways-ink" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 -1 -1 0 2.44"/>
    </filter>
    </defs></svg><div class="w-top">${coinDecor}
    <div class="w-padded"><span class="m-mode"></span></div>
    <button data-act="back" aria-label="返回大厅">${svg('home')}首页</button>
    </div>
    <div class="w-timber"><div class="m-ladder"></div></div>
    <div class="m-frame"><div class="m-felt"></div><div class="m-fx" aria-hidden="true"></div></div>
    <div class="w-message"><div><div class="w-window"><span class="m-status" role="status"></span></div></div></div>
    <div class="w-wallet">${coinDecor}<div class="w-bar">
      <button class="m-menu" data-act="menu" aria-label="玩家菜单">${svg('user')}<span class="m-total"></span></button>
      <button class="w-center" data-act="history" aria-label="历史记录">${svg('crest')}<span class="m-earned"></span></button>
      <button class="m-setting" data-act="setting" aria-label="积分设置"><span class="m-scale"></span>${svg('chip')}</button>
    </div></div>
    <div class="m-controls">${button('fast','极速旋转')}${button('minus','降低积分倍数')}${button('spin','旋转')}${button('plus','提高积分倍数')}${button('auto','自动旋转')}</div>
    <div class="w-caption"><span class="m-balance"></span></div>`;
}
function update(q,s,busy,fast,practice){
  q('mode').textContent=s.left?'免费旋转 · 剩余 '+s.left+' 次':'1024 路中奖组合';
  q('balance').textContent=practice?'免费旋转练习 · 单独计分':'浩天 · 非官方试玩 · 虚拟积分';
  q('scale').textContent=fmt(20*cents(s));
  q('minus').disabled=busy||!!s.left||cents(s)===totals[0];
  q('plus').disabled=busy||!!s.left||cents(s)===totals.at(-1);
  q('setting').disabled=busy||!!s.left;
  q('earned').parentElement.disabled=busy;
  q('fast').innerHTML=svg(fast?'turbo':'fast');
}
function choose(s,n){
  const unit=units.find(u=>levels.includes(n/u));
  if(unit){s.unit=unit;s.scale=n/unit}
}
function step(s,dir){
  choose(s,totals[totals.indexOf(cents(s))+dir]);
}

// Scrollable wheels operate on integer hundredths of a virtual point.
function settings(panel,s){
  const draft={unit:s.unit,scale:s.scale};
  const wheel=(label,values,key,format)=>`<div class="w-wheel" aria-label="${label}" data-field="${key}">${values.map(n=>`<button data-act="pick" data-num="${n}">${format(n)}</button>`).join('')}</div>`;
  panel.insertAdjacentHTML('beforeend',`<div class="w-pickers">
    <div class="w-grid w-labels"><span>单位积分</span><span>积分倍数</span><span>基础数</span><span>积分总额</span></div>
    <div class="w-grid w-values"><div class="w-cursor"></div>
      ${wheel('单位积分',units,'unit',fmt)}<i>×</i>
      ${wheel('积分倍数',levels,'scale',String)}<i>×</i>
      <span>20</span><i>=</i>${wheel('积分总额',totals,'total',n=>fmt(20*n))}
    </div></div><div class="w-submit"><button data-act="maximum">最大积分</button><button data-act="confirm">确定</button></div>${bar(s)}`);
  const wheels=Array.from(panel.querySelectorAll('.w-wheel'));
  function refresh(origin){
    for(const w of wheels){
      const value=w.dataset.field==='total'?cents(draft):draft[w.dataset.field];
      const index=[...w.children].findIndex(el=>Number(el.dataset.num)===value);
      [...w.children].forEach((b,j)=>{
        b.setAttribute('aria-pressed',String(j===index));
        b.style.opacity=[1,.57,.23][Math.min(2,Math.abs(index-j))];
      });
      if(w!==origin)w.scrollTop=index*w.clientHeight/5;
    }
  }
  function change(w,b,scroll){
    const field=w.dataset.field,n=Number(b.dataset.num);
    if(field==='total'){
      if(n===cents(draft)&&scroll)return;
      choose(draft,n);
    }else draft[field]=n;
    refresh(scroll?w:null);
  }
  for(const w of wheels)w.onscroll=()=>{
    if(!w.clientHeight)return;
    const item=w.children[Math.round(5*w.scrollTop/w.clientHeight)];
    if(item&&item.getAttribute('aria-pressed')!=='true')change(w,item,true);
  };
  refresh();
  return (action,btn)=>{
    if(action==='pick')change(btn.parentElement,btn,false);
    if(action==='maximum'){choose(draft,totals.at(-1));refresh()}
    if(action==='confirm') Object.assign(s,draft);
  };
}
function sheets({panel,pop,state:s,muted,practice,run,close,persist,update,play}){
  let pick;
  const sheet=(kind,title,content='')=>{
    pop(title,content);
    panel.dataset.view=kind;
  };
  function player(){
    const controls=[['sound',muted?'mute':'sound','声音'],['scores','scores','计分表'],['rules','info','规则'],['history','history','历史'],['back','exit','退出']];
    sheet('player','玩家菜单',`<i class="w-avatar">${svg('avatar')}</i>
      <div class="w-info">${practice?'练习积分':'虚拟积分'}<strong>${fmt(s.total)}</strong>
      ${practice?'<button data-act="exit">退出练习</button>':s.left?'':'<button data-act="practice">免费旋转练习</button>'}</div>
      <div class="w-nav">${controls.map(([a,k,t])=>`<button data-act="${a}" ${a==='sound'?'class="m-sound" aria-pressed="'+!muted+'"':''}><i>${svg(k)}</i>${t}</button>`).join('')}</div>`);
  }
  function openAuto(){
    const opts=s.left?[s.left]:[10,30,50,80,1000];
    sheet('auto','自动旋转',`<div class="w-count"><span>自动旋转次数</span>
      <div>${opts.map((n,i)=>`<button data-act="count" aria-pressed="${!i}">${n}</button>`).join('')}</div></div>
      <div class="w-submit"><button data-act="begin">开始</button></div>${bar(s)}`);
  }
  return (k,b)=>{
    switch(k){
      case 'setting':if(!s.left){sheet('setting','积分设置');pick=settings(panel,s)}break;
      case 'pick':case 'maximum':case 'confirm':
        pick?.(k,b);
        if(k==='confirm'){persist();close();update()}
        break;
      case 'menu':player();break;
      case 'auto':openAuto();break;
      case 'count':
        for(const btn of b.parentNode.children)btn.setAttribute('aria-pressed',String(btn===b));
        break;
      case 'begin':run(Number(panel.querySelector('.w-count [aria-pressed=true]').textContent));close();play();break;
      default:return false;
    }
    return true;
  };
}

function intro(root,leave){
  const shell=root.querySelector('.m-shell');
  const assets=['ways-load.webp','ways-set.webp'];
  const splash=document.createElement('div');
  splash.className='w-loading';
  splash.innerHTML=`<div class="w-brand"><b>HT</b>浩 天 娱 乐 城</div>
    <div class="w-poster"><div class="w-progress"><i></i></div><span>正在加载 [0%]</span>
    <small>浩天娱乐城 · 非官方试玩</small><button data-act="enter" disabled>进入游戏</button></div>`;
  shell.append(splash);
  const game=shell.querySelector('.m-game');
  game.inert=true;
  let stopped=false,start=performance.now(),ready=0,frame,timer;
  const skip=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function done(){
    if(stopped)return;
    stopped=true;clearTimeout(timer);cancelAnimationFrame(frame);
    splash.remove();game.inert=false;
  }
  splash.onclick=e=>{if(e.target.closest('button'))done()};
  const btn=splash.querySelector('button');
  const tick=now=>{
    if(stopped)return;
    const elapsed=now-start;
    const value=Math.min(ready*50,skip?100:Math.max(0,Math.floor((elapsed-500)/12)));
    if(elapsed>560||skip)splash.classList.add('w-loaded');
    splash.querySelector('i').style.width=value+'%';
    splash.querySelector('span').textContent='正在加载 ['+value+'%]';
    if(value<100){frame=requestAnimationFrame(tick);return}
    btn.disabled=false;
    timer=setTimeout(done,skip?50:650);
  };
  assets.forEach(path=>{
    const img=new Image();
    img.onload=()=>{ready++};
    img.onerror=()=>{
      if(stopped)return;
      cancelAnimationFrame(frame);
      splash.classList.add('w-loaded','w-error');
      splash.querySelector('span').textContent='图片加载失败，请重新进入游戏';
      btn.disabled=false;btn.textContent='返回大厅';
      splash.onclick=()=>{done();leave()};
    };
    img.src=new URL('../images/'+path,import.meta.url).href;
  });
  frame=requestAnimationFrame(tick);
  return done;
}
export function mount(root,id,game,onBack){
  const cleanup=run(root,id,game,onBack,{layout,update,initial,fmt,face,step,sheets,cents,auto:svg("auto")});
  const cancel= intro(root,onBack);
  return ()=>{cancel();cleanup()};
}
