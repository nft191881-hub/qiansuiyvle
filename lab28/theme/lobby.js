const view = document.querySelector('#view');
const panel = document.querySelector('#panel');
const sheet = document.querySelector('#sheet');
const slides = [
  ['音画鉴赏','查看原图 · 试听音轨','gift','media'],
  ['精选游戏','进入游戏大厅','arcade','games'],
  ['最近浏览','继续上次体验','gold','recent']
];
const shortcuts = ['充值','提现','任务','我的收入','邀请好友'];
const navigation = [['首页','⌂'],['活动','🎁'],['客服','♧'],['下载','⇩'],['我的','♙']];
let currentSlide = 0;
let currentFilter = '首页';
let timer;
let swipeStart;
let suppressBannerClickUntil = 0;
function recentIDs() {
  try {return JSON.parse(localStorage.getItem('ht.recent') || '[]')} catch {return []}
}
function recentGames() {
  return recentIDs().map(id => games.find(game => game.id === id)).filter(Boolean);
}
function remember(id) {
  try {localStorage.setItem('ht.recent',JSON.stringify([id,...recentIDs().filter(old=>old!==id)].slice(0,28)))} catch {}
}
function url(game) {
  if (!game.mode) return '/?media='+game.id;
  return '/'+game.id+'/index.html?'+new URLSearchParams({operator_token:'Zm9saWFiZXQ=',btt:1,t:'demo',or:location.origin,api:location.origin,l:game.id==='135'?'en':'pt'});
}
function card(game) {
  return '<div class="card"><a class="tile" data-game="'+game.id+'" href="'+url(game)+'"><img loading="lazy" src="'+game.cover+'" alt=""><span>'+game.n+'</span></a><a class="sound" data-game="'+game.id+'" href="/?media='+game.id+'">♫ '+(game.mode?'音画':'仅音画')+'</a></div>';
}
function banner(i) {
  const [name,caption,image,action]=slides[i];
  return '<button class="hero" data-action="'+action+'"><img src="/theme/'+image+'.webp" alt=""><div><small>♛ 浩天娱乐</small><strong>'+name+'</strong><span class="badge">'+caption+'　›</span></div></button>';
}
function section(name,list,strip=false) {
  const controls=strip?'<div><button data-scroll="-1" aria-label="上一组">‹</button><button data-scroll="1" aria-label="下一组">›</button></div>':'';
  return '<div class="sectionHead"><h2>'+name+'　›</h2>'+controls+'</div><div class="'+(strip?'strip':'grid')+'">'+list.map(card).join('')+'</div>'+(list.length?'':'<p class="muted">打开游戏后，会显示在这里。</p>');
}
function categories() {
  const popular=games.filter(g=>g.mode).slice(0,12);
  if(currentFilter==='最近浏览')return section('最近浏览',recentGames());
  if(currentFilter==='热门')return section('🔥 热门',popular);
  if(currentFilter==='电子游戏')return section('🎮 电子游戏',games);
  return section('🔥 热门',popular,true)+section('🎮 电子游戏',games);
}
function homepage() {
  return '<div id="banner"></div><div class="dots"></div><div class="bar"><span>◈　游戏大厅</span><span>收录 <b>'+games.length+'</b> 款　›</span></div><div class="links">'+shortcuts.map((s,i)=>'<button data-action="'+s+'"><img src="/theme/icon-'+i+'.webp" alt="">'+s+'</button>').join('')+'</div><div class="filters">'+['首页','热门','最近浏览','电子游戏'].map((s,i)=>'<button class="'+(s===currentFilter?'on':'')+'" data-filter="'+s+'">'+['⌂','♨','◷','♜'][i]+' '+s+'</button>').join('')+'</div><div id="games">'+categories()+'</div><a class="legacy" href="/classic.html">打开原版大厅　›</a>';
}
function showSlide(i) {
  currentSlide=i;
  document.querySelector('#banner').innerHTML=banner(i);
  document.querySelector('.dots').innerHTML=slides.map((s,n)=>'<button data-slide="'+n+'" aria-label="'+s[0]+'" aria-current="'+(n===i)+'"><i></i></button>').join('');
}
function account() {
  const tools=['充提记录','输赢报表','交易记录','任务中心','投注记录','购买货币','抽奖明细'];
  return '<div class="vip"><small>浩天娱乐城</small><h2>体验账户</h2><span>最近浏览 '+recentIDs().length+' 款游戏</span></div><div class="panel quickgrid">'+tools.map((s,i)=>'<button data-action="'+s+'"><b>'+['▤','▥','◈','☆','◷','◎','♜'][i]+'</b>'+s+'</button>').join('')+'</div><div class="panel"><strong>最近浏览</strong>　<button class="soft" data-action="recent">查看　›</button></div><div class="menu">'+['安全中心','邀请好友','语言','原版大厅'].map(s=>'<button data-action="'+s+'">'+s+'<span>›</span></button>').join('')+'</div>';
}
function route() {
  clearInterval(timer);
  const page=decodeURIComponent(location.hash.slice(1));
  const active=['活动','我的'].includes(page)?page:'首页';
  view.innerHTML=active==='活动'?slides.map((s,i)=>'<div class="activity">'+banner(i)+'</div>').join(''):active==='我的'?account():homepage();
  if(active==='首页'){showSlide(currentSlide);timer=setInterval(()=>{if(!document.hidden&&!panel.open&&!swipeStart)showSlide((currentSlide+1)%slides.length)},6000)}
  document.querySelector('#dock').innerHTML=navigation.map(([s,icon])=>'<button class="'+(s===active?'active':'')+'" data-nav="'+s+'"><b>'+icon+'</b>'+s+'</button>').join('');
}
function openPanel(html) {
  sheet.innerHTML=html;
  if(!panel.open)panel.showModal();
}
function selectFilter(name) {
  currentFilter=name;
  if(location.hash)history.replaceState(null,'',location.pathname);
  route();
  document.querySelector('.filters').scrollIntoView({block:'start'});
}
function action(s) {
  if(s==='games'||s==='recent'){selectFilter(s==='games'?'电子游戏':'最近浏览');return}
  if(s==='media'){location.href='/?media='+games[0].id;return}
  if(s==='账户'){location.hash='我的';return}
  if(s==='原版大厅'){location.href='/classic.html';return}
  if(s==='客服'){
    openPanel('<div class="support"><h2>客服中心</h2><small>联系方式</small></div>'+['TG 客服','网页客服','TG VIP 客服','官方频道'].map(v=>'<div class="row">'+v+'<span class="tag">待配置</span></div>').join(''));return
  }
  if(s==='下载'){
    openPanel('<h2>添加到主屏幕</h2><ol class="guide"><li>用 Safari 打开测试链接。</li><li>展开浏览器菜单，选择<strong>⇧　分享</strong></li><li>选择<strong>⊞　添加到主屏幕</strong></li></ol>');return
  }
  let details='此测试账户暂无'+s+'。';
  if(['充值','提现','购买货币','我的收入'].includes(s))details='当前使用体验账户，资金功能尚未开放。';
  if(s==='邀请好友')details='此大厅使用私人测试链接。';
  if(s==='安全中心')details='当前通过私人链接访问。';
  if(s==='语言')details='大厅语言为简体中文，游戏资源使用葡萄牙语。';
  openPanel('<h2>'+s+'</h2><p>'+details+'</p>');
}
view.addEventListener('touchstart', event => {
  if (!event.target.closest('#banner') || event.touches.length !== 1) return;
  const point = event.touches[0];
  swipeStart = {x: point.clientX, y: point.clientY, slide: currentSlide};
}, {passive:true});
view.addEventListener('touchcancel', () => { swipeStart = undefined });
view.addEventListener('touchend', event => {
  if (!swipeStart) return;
  const start = swipeStart;
  swipeStart = undefined;
  const point = event.changedTouches[0];
  const distance = point.clientX - start.x;
  if (!document.querySelector('#banner') || Math.abs(distance) < 38 ||
      Math.abs(distance) < Math.abs(point.clientY - start.y) * 1.35) return;
  suppressBannerClickUntil = performance.now() + 350;
  showSlide((start.slide + (distance < 0 ? 1 : -1) + slides.length) % slides.length);
}, {passive:true});
document.addEventListener('click',e=>{
  const target=e.target.closest('a,button');
  if(target?.closest('#banner') && performance.now() < suppressBannerClickUntil)return;
  if(!target){if(e.target===panel)panel.close();return}
  if(target.matches('.close'))panel.close();
  else if(target.dataset.game)remember(target.dataset.game);
  else if(target.dataset.slide!==undefined)showSlide(Number(target.dataset.slide));
  else if(target.dataset.scroll)target.closest('.sectionHead').nextElementSibling.scrollBy({left:Number(target.dataset.scroll)*230,behavior:'smooth'});
  else if(target.dataset.filter)selectFilter(target.dataset.filter);
  else if(target.dataset.action)action(target.dataset.action);
  else if(target.dataset.nav){
    const s=target.dataset.nav;
    if(['客服','下载'].includes(s))action(s);
    else {currentFilter='首页';location.hash=s==='首页'?'':s;route();scrollTo(0,0)}
  }
});
window.addEventListener('hashchange',route);
if(new URLSearchParams(location.search).has('media'))location.replace('/classic.html'+location.search);
else route();
