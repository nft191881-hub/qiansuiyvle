<?php if($path==='/services'): ?>
<h1>服务中心</h1>
<div class="filters"><a class="filter-chip" href="/lobbies">厂商大厅</a><a class="filter-chip" href="/news">资讯</a><a class="filter-chip" href="/vip">会员等级</a></div>
<?php
$categories=['钱包与财务','游戏与娱乐','账号与数字服务','商业与基础设施','平台权益'];
$names=explode('|','我的钱包|充值|提现|转账|虚拟银行|银行查询|点对点交易|会计系统|厂商大厅|游戏库|游戏套餐|资源市场|影音中心|界面采集|网站复制|自助建站|AI 账号|账号市场|号码租用|AI 中心|营销服务|社交服务|代理服务|号码查询|短信服务|网站设计|销售管理|简历制作|图片设计|域名与主机|云服务器|VPS 商店|支付接口|会员等级|子网站|我的接口|接口文档|社区|工具箱');
$n=0;
foreach($serviceCategories as $i=>$cat): ?>
<section class="service"><h2><?=e($categories[$i])?></h2><div class="svc-list">
<?php foreach($cat['items'] as $item): $link=$item['url'];$name=$names[$n++]??$item['name'];if(in_array($link,['/lobbies','/games','/vip'],true)): ?>
<a class="svc-card" href="<?=e($link)?>"><?=e($name)?><strong>进入 →</strong></a>
<?php else: ?><span class="svc-card"><?=e($name)?><small>未启用</small></span><?php endif; endforeach ?>
</div></section><?php endforeach; return; endif ?>
<section class="showcase" aria-label="精选推荐">
<?php foreach([['pg-mahjong-2','麻将胡了 2','五列麻将 · 金牌百搭','74'],['pg-tiger','虎虎生财','经典三列 · 五条连线','126'],['pg-neko','招财猫','福猫百搭 · 连续消除','89']] as $i=>[$slug,$name,$sub,$id]): ?>
<article class="promo-slide p<?=$i?>" <?=$i?'hidden':''?>>
<div class="promo-copy"><small>精选试玩　/　0<?=$i+1?></small><h1><?=$name?></h1><p><?=$sub?></p><a href="/games/<?=$slug?>" class="btn-gold">选择试玩 <span>▶</span></a></div>
<img class="art" src="/vue/covers/pgsoft_<?=$id?>.jpg" alt="" <?=$i?'loading="lazy"':'fetchpriority="high"'?>></article>
<?php endforeach ?>
<div class="dots"><?php foreach([1,2,3] as $i): ?><button aria-label="第<?=$i?>张" aria-pressed="<?=$i===1?'true':'false'?>"></button><?php endforeach ?></div>
</section>
<div class="section-head"><h2>厂商大厅</h2><a href="/lobbies">查看全部 →</a></div>
<div class="studios"><?php foreach($providers as $p): ?><a href="/games?provider=<?=e($p['code'])?>" aria-label="<?=e($p['name'])?>"><?php if($p['code']==='fc'): ?><b>FC</b><?php else: ?><img src="/vue/covers/<?=e($p['code'])?>.png" alt="<?=e($p['name'])?>"><?php endif ?></a><?php endforeach ?></div>
<div class="section-head"><h2>精选试玩</h2><a href="/games?local=1">本地试玩 →</a></div>
<?php grid($featured) ?>
<div class="section-head"><h2>原厂游戏</h2><a href="/games?official=1">全部官网入口 →</a></div>
<?php grid(App\Core\Database::fetchAll('SELECT * FROM games WHERE is_featured=0 AND demo_url IS NOT NULL ORDER BY id LIMIT 9')) ?>
