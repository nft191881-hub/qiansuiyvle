<a href="/games">‹ 游戏库</a>
<section class="panel-card detail">
<img src="<?=e($game['icon'])?>" alt="<?=e($game['name'])?>">
<?php $local=json_decode($game['game_config']??'{}',true)['preview']??null;
$trial=isset(TRIAL_IDS[$game['slug']]);
$url=$game['demo_url']??'';
$publisher=preg_match('~^https://www\.pgsoft\.com/en/games/[1-9][0-9]*/$~D',$url)||$url==='https://www.pragmaticplay.com/en/games/gates-of-olympus/'; ?>
<div class="play-options"><small><?= $game['slug']==='pp-classics'?'本站合集':e($game['provider_name']) ?></small>
<h1><?=e($game['name'])?></h1>
<?php if($game['name']!==$game['description']): ?><p><?=e($game['description'])?></p><?php endif ?>
<?php if($trial): ?>
<?php if(trialsReady()): ?>
<button type="button" class="btn-gold trial" data-trial="<?=e($game['slug'])?>">Slots Launch 站内试玩 ▶</button>
<dialog class="trial-player" aria-label="<?=e($game['name'])?>试玩">
<header><strong><?=e($game['name'])?></strong><button type="button">关闭试玩 ×</button></header>
<div role="status"></div>
</dialog>
<?php else: ?>
<p class="audio-help">Slots Launch 暂未开通，当前可玩本站版。</p>
<?php endif ?>
<?php endif ?>
<?php if($local): ?><a class="btn-gold local-play" href="#<?=e($game['slug'])?>"><?= $trial?"本站版试玩":"开始站内试玩" ?> ▶</a><?php endif ?>
<?php if($publisher): ?>
<p class="audio-help"><?= $local?'本站独立版本，使用虚拟积分。':'仅提供游戏资料。' ?><?= !$trial && $game['provider_code']==='pgsoft'?'PG 原版试玩暂未接入。':'' ?></p>
<a class="publisher" data-provider-page="<?=e($game['slug'])?>" href="<?=e($url)?>" rel="external">查看<?= $game['slug']==='pp-olympus'?' PP ':' PG '?>官网介绍 ↗</a>
<div data-wait hidden><span role="status"></span><button type="button" data-cancel>停止等待</button></div>
<div class="external-tools">
<button type="button" data-copy-url>复制官网链接</button>
<a href="<?= $game['slug']==='pp-olympus'?'https://www.pragmaticplay.com/en/games/':'https://www.pgsoft.com/en/games/all/' ?>">官网游戏目录</a>
</div>
<p class="audio-help" role="status" data-copy-info></p>
<input hidden readonly aria-label="待复制链接" class="manual-url" value="<?=e($url)?>">
<?php elseif(!$local): ?><p>暂未接入试玩。</p><?php endif ?>
<?php if(!$local): ?><a class="fav" href="/games?local=1">查看可试玩游戏 →</a><?php endif ?>
<button class="fav" data-save="<?=e($game['slug'])?>">☆ 收藏</button></div></section>
<div class="section-head"><h2>同厂商游戏</h2><a href="/games?provider=<?=e($game['provider_code'])?>">更多 →</a></div>
<?php grid($related) ?>
