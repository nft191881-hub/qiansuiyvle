const paths={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 heart:'<path d="M20.4 5.8c-2.1-2.3-6.2-1.9-8.4.8C9.8 3.9 5.7 3.5 3.6 5.8.2 9.7 3 14.4 12 21c9-6.6 11.8-11.3 8.4-15.2Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.4 7.6-2.6 6.2-6.2 2.6 2.6-6.2z"/>',
 fire:'<path stroke="none" fill="currentColor" d="M11.3 1c5 2.9 5 9.3 5 9.3s2.2-1.9 2-4C25.4 16.2 18 23 12.5 23c4.6-2.7 2.8-6.4.3-9.6-.3 4-3 3.9-3 6.3 0 1.3.7 2.4 1.8 3.3C4 22.4 1.1 14.7 5.7 8.5c0 2.8 1.3 3.4 1.3 3.4C6.6 7 11 6.2 11.3 1Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 cards:'<rect x="8.5" y="3.5" width="12" height="17" rx="2" transform="rotate(10 14.5 12)"/><path d="m6 6-3 .7q-1.5.3-1 2L4 19m10.7-10.2 2.1 3.3-3 2.7-1.7-3.4Z"/>',
 game:'<path d="M7.2 6h9.6q3.3 0 4.4 6.6c1.7 8-1 8.6-5.2 3.4H8c-4.2 5.2-6.9 4.6-5.2-3.4Q3.9 6 7.2 6Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2.4-2h.1"/>',
 fish:'<path d="M2 12q7-11 16 0-9 11-16 0Zm16 0 4-4v8zM8 11h.1M8 6l5-3 1 5m-6 10 5 3 1-5"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(-12 12 12)"/><path d="M12 12h.1M7.5 9h.1m9 6h.1" stroke-width="3"/>'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>';
const games=[
 ['德州扑克','棋牌','以两张底牌和五张公共牌组成最佳五张牌型。公共牌分三轮揭开，牌面变化是这款经典扑克的看点。','dezhou poker'],
 ['幸运 777','电子','复古机台搭配三列滚轮，红色数字 7 和金色铃铛是标志性图案。','xingyun slot'],
 ['经典麻将','棋牌','万、筒、条与字牌构成传统麻将的牌面。通过摸牌、出牌和组合刻子、顺子来完成和牌。','jingdian majiang'],
 ['金龙赐福','电子','以东方金龙为主题，金鳞、火焰和祥云贯穿画面，龙珠是这套图案中的特别符号。','jinlong dragon'],
 ['深海捕鱼','捕鱼','穿过蓝色海域，在珊瑚和鱼群之间寻找深海巨鲨。不同鱼群沿各自的路线游过画面。','shenhaibuyu shark'],
 ['经典轮盘','桌游','红黑相间的数字格围绕转盘排列，小球沿着外圈滚动，最后落进其中一格。','jingdian lunpan roulette'],
 ['虎虎生财','电子','三行五线','pg pgsoft fortune tiger huhushengcai 老虎','PG','pg-tiger'],
 ['奥林匹斯之门','电子','中线挑战','pp pragmaticplay gate gates of olympus zeus 宙斯 奥林匹斯','PP','pp-olympus'],
 ['经典六款','电子','六种玩法','pp pragmaticplay zplay 幸运九线 十线寻宝 财富25线 星光30线 帝国40线 宝石收集 合集','PP','pp-classics'],
 ['麻将胡了','电子','五列连消','pg pgsoft mahjong ways 1 majianghule 麻将胡了1 麻將胡了','PG','pg-mahjong'],
 ['麻将胡了 2','电子','金牌百搭','pg pgsoft mahjong ways 2 majianghule2 麻将胡了二 麻將胡了2','PG','pg-mahjong-2'],
 ['十倍金牛','电子','金牛百搭','pg pgsoft fortune ox shibeijinniu 牛牛','PG','pg-ox'],
 ['鼠鼠福福','电子','福鼠寻宝','pg pgsoft fortune mouse shushufufu 老鼠','PG','pg-mouse'],
 ['招财猫','电子','猫咪连消','pg pgsoft lucky neko zhaocaimao 招財貓','PG','pg-neko'],
 ['双囍临门','电子','左右配对','pg pgsoft double fortune shuangxilinmen 双喜临门 雙囍臨門','PG','pg-double-fortune']
];
const nav=[['home','首页'],['heart','收藏'],['clock','最近浏览'],['person','我的']];
const cats=[['grid','全部'],['','PG'],['','PP'],['cards','棋牌'],['game','电子'],['fish','捕鱼'],['dice','桌游']];
const $=s=>document.querySelector(s);
const read=k=>{try{return JSON.parse(localStorage.getItem('qs-'+k))?.filter(i=>Number.isInteger(i)&&games[i])||[]}catch{return []}};
let favorites=read('favorites'),historyList=read('history'),page=0,cat='全部',query='',selected=null;
const save=()=>{try{localStorage.setItem('qs-favorites',JSON.stringify(favorites));localStorage.setItem('qs-history',JSON.stringify(historyList))}catch{}};
const navButtons=nav.map(([k,n],i)=>'<button data-page="'+i+'">'+icon(k)+n+'</button>').join('');
$('#app').innerHTML=`
<header><div class="wrap top"><button class="brand" data-page="0"><img src="${APP_CONFIG.resource.logoUrl}" alt=""><span>${APP_CONFIG.app.name}<small>HAO TIAN CLUB</small></span></button>
<nav class="wide">${navButtons}</nav>
<div class="actions"><button class="searchBtn" data-search aria-label="搜索游戏">${icon('search')}<span>搜索游戏</span></button><button class="profile" data-page="3" aria-label="我的">${icon('person')}</button></div></div></header>
<main class="wrap">
<section class="hero"><div class="copy"><div class="kicker">HAO TIAN CLUB</div><h1>尊享娱乐盛宴</h1><button class="gold" data-explore>${icon('compass')}探索游戏</button></div></section>
<section class="library" id="library">
<div class="toolbar"><h2></h2><div class="filters">${cats.map(([k,name])=>'<button data-cat="'+name+'">'+(k?icon(k):'')+name+'</button>').join('')}</div></div>
<div class="searchBox" hidden>${icon('search')}<input type="search" placeholder="输入游戏名称或分类" maxlength="40" aria-label="搜索游戏名称或分类"><button data-cancel>取消</button></div>
<div id="results"></div>
</section>
<footer><span>◆</span> 浩天娱乐城 · 前端预览 <span>◆</span></footer>
</main><nav class="mobile">${navButtons}</nav>
<dialog aria-labelledby="detailName"></dialog>`;
const art=i=>'<div class="art" style="--x:'+[(.2),'50','99.8'][i%3]+'%;--y:'+(i<3?'49.95':'99.8')+'%"></div>';
const favButton=(i,detail=false)=>{
 const liked=favorites.includes(i);
 const label=liked?'取消收藏':'加入收藏';
 return '<button class="'+(detail?'gold':'like')+'" data-like="'+i+'" aria-label="'+label+games[i][0]+'" aria-pressed="'+liked+'">'+icon('heart')+(detail?label:'')+'</button>'
};
function render(){
 const searching=!$('.searchBox').hidden;
 $('.hero').hidden=page!==0||searching;
 document.querySelectorAll('[data-page]').forEach(el=>el.setAttribute('aria-current',Number(el.dataset.page)===page?'page':'false'));
 $('h2').innerHTML=searching?icon('search')+'搜索游戏':page===0?icon('fire')+'热门游戏':icon(nav[page][0])+['','我的收藏','最近浏览','我的'][page];
 $('.filters').hidden=page!==0||searching;
 document.querySelectorAll('[data-cat]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.cat===cat));
 const results=$('#results');
 if(page===3){
 results.innerHTML=`<div class="userPanel"><div class="avatar">${icon('person')}</div><h3>访客</h3><p>收藏和浏览记录保存在当前浏览器中</p>
 <button data-page="1">${icon('heart')}我的收藏<b>${favorites.length} 款</b></button>
 <button data-page="2">${icon('clock')}最近浏览<b>${historyList.length} 款</b></button></div>`;return;
 }
 const ids=(page===1?favorites:page===2?historyList:[9,10,6,11,12,13,14,7,8,0,1,2,3,4,5]).filter(i=>
 (cat==='全部'||games[i][1]===cat||games[i][4]===cat||(cat==="棋牌"&&(i===9||i===10)))&&[games[i][0],games[i][1],games[i][3],games[i][4]].join('').toLowerCase().replaceAll(' ','').includes(query));
 if(!ids.length){
 results.innerHTML='<div class="empty">'+icon(searching?'search':nav[page][0])+'<p>'+(searching?'没有找到匹配的游戏':page===1?'还没有收藏，点击封面上的爱心即可收藏':'浏览过的游戏会出现在这里')+'</p><button class="gold" data-page="0">返回首页</button></div>';return;
 }
 results.innerHTML='<div class="games">'+ids.map(i=>games[i][4]?playCard(i):'<article><button class="cover" data-game="'+i+'">'+art(i)+'<span>'+games[i][0]+'</span></button>'+favButton(i)+'</article>').join('')+'</div>';
}
function playCard(i){
 const [name,,,,brand]=games[i];
 return `<article class="playCard type-${i}${i>=9?" festival":""}" style="--pos:${[0.3,50,99.7][i%3]}%;--row:${i>=12?50:.3}%">
  <button class="cover" data-game="${i}" aria-label="${brand} 试玩 ${name}">
   <div class="art"></div><b>${brand}</b>
   <span>${name}</span><em>▶  试玩</em>
  </button>${favButton(i)}</article>`;
}
const modal=$('dialog');
function detail(i){
 if(games[i][4]){
   history.pushState({fromLobby:true},'', '#'+games[i][5]);
   openRoute();
   return;
 }
 selected=i;
 modal.innerHTML=`<button class="close" data-close aria-label="关闭">${icon('close')}</button><div class="poster">${art(i)}</div><div class="details"><small>${games[i][1]} · 游戏介绍</small><h3 id="detailName">${games[i][0]}</h3><p>${games[i][2]}</p>${favButton(i,true)}</div>`;
 historyList=[i,...historyList.filter(n=>n!==i)];save();
 modal.showModal();
}
function go(i,searching=false){
 page=i;cat='全部';query='';$('input').value='';$('.searchBox').hidden=!searching;
 render();window.scrollTo(0,0);if(searching)$('input').focus();
}
$('input').addEventListener('input',e=>{query=e.target.value.toLowerCase().replace(/\s/g,''); render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!arcade.open&&!modal.open&&!$('.searchBox').hidden)go(0)});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{selected=null;if(page===2)render()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||arcade.contains(b))return;
 const d=b.dataset;
 if('page'in d)go(+d.page);
 else if('search'in d)go(0,true);
 else if('cancel'in d)go(0);
 else if('cat'in d){cat=d.cat;render()}
 else if('explore'in d)go(0,true);
 else if('game'in d)detail(+d.game);
 else if('close'in d)modal.close();
 else if('like'in d){
 const i=+d.like;
 favorites=favorites.includes(i)?favorites.filter(n=>n!==i):[i,...favorites];save();
 if(selected!==null)modal.querySelector('.gold').outerHTML=favButton(i,true);
 render()
 }
});

const arcade=document.createElement('dialog');
arcade.className='arcade';
arcade.setAttribute('aria-label','游戏试玩');
document.body.append(arcade);
let leaveGame,activeRoute='';
function returnHome(){
 if(history.state?.fromLobby)history.back();
 else {history.replaceState(null,'',location.pathname+location.search);openRoute()}
}
function stopGame(){
 leaveGame?.();
 leaveGame=null;
 activeRoute='';
 if(arcade.open)arcade.close();
 arcade.replaceChildren();
 document.title=APP_CONFIG.app.name;
}
async function openRoute(){
 const slug=location.hash.slice(1);
 if(slug===activeRoute)return;
 stopGame();
 const i=games.findIndex(g=>g[5]===slug);
 if(i<0)return;
 if(modal.open)modal.close();
 activeRoute=slug;
 historyList=[i,...historyList.filter(n=>n!==i)];save();
 if(page===2)render();
 document.title=games[i][0]+' · '+APP_CONFIG.app.name;
 arcade.innerHTML='<button class="gold" id="waitBack">返回大厅</button><p role="status">正在打开试玩…</p>';
 arcade.querySelector('button').onclick=returnHome;
 arcade.showModal();
 try{
  const {mount}=await (i===9 ? import('./games/ways.js?v=wood2') : i===10 ? import('./games/mahjong.js?v=wood2') : import('./games/arcade.js?v=festival1'));
  if(activeRoute!==slug)return;
  arcade.scrollTop=0;
  leaveGame=mount(arcade,i,games[i],returnHome);
 }catch(err){
  console.error(err);
  if(activeRoute!==slug)return;
  arcade.innerHTML='<p>暂时无法载入游戏，请刷新重试。</p><button class="gold">返回大厅</button>';
  arcade.querySelector('button').onclick=returnHome;
 }
}
arcade.addEventListener('cancel',e=>{e.preventDefault();returnHome()});
window.addEventListener('hashchange',openRoute);
render();
openRoute();
