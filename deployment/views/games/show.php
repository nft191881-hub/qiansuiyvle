<a href="/games">‹ 游戏库</a>
<section class="panel-card detail">
<img src="<?=e($game['icon'])?>" alt="<?=e($game['name'])?>">
<?php $local=json_decode($game['game_config']??'{}',true)['preview']??null;
$url=$game['demo_url']??'';
$publisher=preg_match('~^https://www\.pgsoft\.com/en/games/[1-9][0-9]*/$~D',$url)||$url==='https://www.pragmaticplay.com/en/games/gates-of-olympus/'; ?>
<div class="play-options"><small><?= $game['slug']==='pp-classics'?'本站合集':e($game['provider_name']) ?></small>
<h1><?=e($game['name'])?></h1>
<?php if($game['name']!==$game['description']): ?><p><?=e($game['description'])?></p><?php endif ?>
<?php if($publisher): ?>
<a class="btn-gold publisher" data-provider-page="<?=e($game['slug'])?>" href="<?=e($url)?>" target="_blank" rel="noopener noreferrer">前往官网试玩 ↗</a>
<p class="audio-help">在厂商页面选择试玩，点击游戏内的扬声器开启原声。可用性以厂商页面为准。</p>
<?php elseif(!$local): ?><p>暂未找到可用的官方试玩入口。</p><?php endif ?>
<?php if($local): ?><a class="<?=$publisher?'fav local-play':'btn-gold local-play'?>" href="#<?=e($game['slug'])?>">本地试玩 ▶</a><?php endif ?>
<button class="fav" data-save="<?=e($game['slug'])?>">☆ 收藏</button></div></section>
<div class="section-head"><h2>同厂商游戏</h2><a href="/games?provider=<?=e($game['provider_code'])?>">更多 →</a></div>
<?php grid($related) ?>
