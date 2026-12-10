const one=s=>document.querySelector(s);
const list=s=>Array.from(document.querySelectorAll(s));
const games={
 'pg-mahjong':[9,'麻将胡了'],'pg-mahjong-2':[10,'麻将胡了 2'],'pg-neko':[13,'招财猫'],
 'pg-tiger':[6,'虎虎生财'],'pg-double-fortune':[14,'双囍临门'],'pg-mouse':[12,'鼠鼠福福'],
 'pg-ox':[11,'十倍金牛'],'pp-olympus':[7,'奥林匹斯之门'],'pp-classics':[8,'经典六款']
};
const read=k=>{try{const a=JSON.parse(localStorage.getItem('ht-portal-'+k));return Array.isArray(a)?a.filter(s=>typeof s==='string'):[]}catch{return []}};
function save(k,a){try{localStorage.setItem('ht-portal-'+k,JSON.stringify(a.slice(0,100)));return true}catch{return false}}
const pending=one('[data-wait]');
if(pending){
 let slow;
 const status=pending.querySelector('[role=status]');
 function resetWait(){
  clearTimeout(slow);
  pending.hidden=true;
 }
 function stopWait(){
  if(pending.hidden)return;
  window.stop();
  resetWait();
 }
 one('[data-cancel]').onclick=()=>{
  stopWait();
  one('[data-copy-info]').textContent='已停止等待。可重新打开页面，或复制链接到 Safari。';
 };
 one('.local-play')?.addEventListener('click',stopWait);
 addEventListener('pageshow',resetWait);
 addEventListener('pagehide',resetWait);
 for(const link of list('[data-provider-page],.external-tools a')){
  link.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   const key=link.dataset.providerPage;
   if(key)save('recent',[key,...read('recent').filter(s=>s!==key)]);
   clearTimeout(slow);
   pending.hidden=false;
   status.textContent='正在打开 '+link.hostname+'…';
   slow=setTimeout(()=>status.textContent='页面还没打开。可停止等待后重试。',6000);
  });
 }
}
const dialog=one('.arcade');
let active='',unmount;
function leave(){
 history.replaceState(null,'',location.pathname+location.search);
 openGame();
}
function returnHome(){
 leave();
 if(location.pathname!=='/')location.replace('/');
}
async function openGame(){
 const slug=location.hash.slice(1);
 if(active===slug)return;
 unmount?.();unmount=null;
 active=slug;dialog.close();dialog.replaceChildren();
 if(!Object.hasOwn(games,slug))return;
 const [n,title]=games[slug];
 save('recent',[slug,...read('recent').filter(s=>s!==slug)]);
 dialog.innerHTML='<button type="button">返回大厅</button><p>正在打开试玩…</p>';
 dialog.querySelector('button').onclick=returnHome;
 dialog.showModal();
 try{
  const mod=await(n===9?import('./games/ways.js?v=wood2'):n===10?import('./games/mahjong.js?v=wood2'):import('./games/arcade.js?v=sound4'));
  if(slug!==active)return;
  unmount=mod.mount(dialog,n,[title,'电子','','',slug.startsWith('pg')?'PG':'PP',slug],returnHome);
 }catch(e){console.error(e);dialog.innerHTML='<p>暂时无法打开游戏</p><button>返回大厅</button>';dialog.querySelector('button').onclick=returnHome}
}
dialog.addEventListener('cancel',e=>{e.preventDefault();leave()});
addEventListener('hashchange',openGame);openGame();
function refresh(){
 const b=one('[data-save]');
 if(b){
   const key=b.dataset.save;
   const has=read('fav').includes(key);
   b.textContent=has?'★ 已收藏':'☆ 收藏';b.setAttribute('aria-pressed',String(has));
   b.onclick=()=>{const arr=read('fav').filter(s=>s!==key);if(save('fav',has?arr:[key,...arr]))refresh();else b.textContent='请开启浏览器存储'};
 }
 const catalog=one('#catalog');
 if(catalog){
  const items=new Map([...catalog.content.querySelectorAll('[data-slug]')].map(a=>[a.dataset.slug,a]));
  for(const row of list('[data-list]'))row.replaceChildren(...read(row.dataset.list).filter(s=>items.has(s)).map(s=>items.get(s).cloneNode(true)));
 }
}
refresh();addEventListener('pageshow',refresh);
const slides=list('.promo-slide'),dots=list('.dots button');
let current=0;
function show(i){
 current=(i+slides.length)%slides.length;
 slides.forEach((s,k)=>{s.hidden=k!==current;dots[k].setAttribute('aria-pressed',String(k===current))});
}
if(slides.length){
 dots.forEach((b,i)=>b.onclick=()=>show(i));
 const box=one('.showcase');
 let start=0;
 box.addEventListener('touchstart',ev=>{start=ev.touches[0].clientX},{passive:true});
 box.addEventListener('touchend',ev=>{let dx=ev.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(current+(dx<0?1:-1))},{passive:true});
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!document.hidden&&!dialog.open&&!box.matches(':hover,:focus-within'))show(current+1)},6500);
}

one('[data-copy-url]')?.addEventListener('click',async()=>{
 const field=one('.manual-url'),info=one('[data-copy-info]');

 try{
  await navigator.clipboard.writeText(field.value);
  field.hidden=true;
  info.textContent='链接已复制，请粘贴到 Safari 或 Chrome 地址栏打开。';
 }catch{
  field.hidden=false;
  field.focus();
  field.select();
  field.setSelectionRange(0,field.value.length);
  info.textContent='请长按下方链接复制，再粘贴到浏览器地址栏打开。';
 }
});

const player=one('.trial-player');
if(player){
 const launch=one('[data-trial]'),status=player.querySelector('[role=status]');
 let request;
 function closeTrial(){
  request?.abort();
  player.querySelector('iframe')?.remove();
  if(player.open)player.close();
 }
 player.querySelector('button').onclick=closeTrial;
 player.oncancel=e=>{e.preventDefault();closeTrial()};
 addEventListener('pagehide',closeTrial);
 launch.onclick=async()=>{
  if(player.open)return;
  const slug=launch.dataset.trial;
  player.showModal();
  status.textContent='正在连接 Slots Launch…';
  const controller=request=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
   const res=await fetch('/trial/'+slug,{headers:{'X-Trial':'launch'},cache:'no-store',signal:controller.signal});
   if(!res.ok)throw Error();
   const {url}=await res.json();
   if(controller.signal.aborted||!player.open)return;
   const frame=document.createElement('iframe');
   frame.title=player.getAttribute('aria-label');
   frame.referrerPolicy='origin';
   frame.allow='autoplay; fullscreen';
   frame.sandbox='allow-scripts allow-same-origin';
   frame.src=url;
   status.textContent='';
   player.append(frame);
   save('recent',[slug,...read('recent').filter(s=>s!==slug)]);
  }catch{
   if(player.open&&controller===request)status.textContent='未能取得试玩地址，请关闭后重试。';
  }finally{clearTimeout(timer)}
 };
}
