<a href="/games">‹ 游戏库</a>
<section class="panel-card detail">
<img src="<?=e($game['icon'])?>" alt="<?=e($game['name'])?>">
<div><small><?=e($game['provider_name'])?> · <?=$game['is_free']?'本地试玩':'游戏图鉴'?></small>
<h1><?=e($game['name'])?></h1>
<?php if($game['name']!==$game['description']): ?><p><?=e($game['description'])?></p><?php endif ?>
<?php if($game['is_free']): ?><a class="btn-gold" href="#<?=e($game['slug'])?>">开始试玩 ▶</a><?php else: ?><p>仅展示游戏资料，暂未接入原厂服务。</p><?php endif ?>
<button class="fav" data-save="<?=e($game['slug'])?>">☆ 收藏</button></div></section>
<div class="section-head"><h2>同厂商游戏</h2><a href="/games?provider=<?=e($game['provider_code'])?>">更多 →</a></div>
<?php grid($related) ?>
