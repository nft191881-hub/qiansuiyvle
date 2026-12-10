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
<a class="btn-gold publisher" data-provider-page="<?=e($game['slug'])?>" href="<?=e($url)?>" rel="external">打开<?= $game['slug']==='pp-olympus'?' PP ':' PG '?>官网 →</a>
<div data-wait hidden><span role="status"></span><button type="button" data-cancel>停止等待</button></div>
<div class="external-tools">
<button type="button" data-copy-url>复制官网链接</button>
<a href="<?= $game['slug']==='pp-olympus'?'https://www.pragmaticplay.com/en/games/':'https://www.pgsoft.com/en/games/all/' ?>">官网游戏目录</a>
</div>
<p class="audio-help" role="status" data-copy-info>官网可能要求确认年龄。若加载停滞，可复制链接到 Safari 打开。</p>
<input hidden readonly aria-label="官网链接" class="manual-url" value="<?=e($url)?>">
<?php elseif(!$local): ?><p>暂未找到可用的官方试玩入口。</p><?php endif ?>
<?php if($local): ?><a class="<?=$publisher?'fav local-play':'btn-gold local-play'?>" href="#<?=e($game['slug'])?>">站内试玩 ▶</a><?php endif ?>
<button class="fav" data-save="<?=e($game['slug'])?>">☆ 收藏</button></div></section>
<div class="section-head"><h2>同厂商游戏</h2><a href="/games?provider=<?=e($game['provider_code'])?>">更多 →</a></div>
<?php grid($related) ?>
