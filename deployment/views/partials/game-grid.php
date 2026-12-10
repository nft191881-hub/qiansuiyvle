<div class="game-grid">
<?php foreach ($gameList as $g): ?>
<a href="/games/<?=e($g['slug'])?>" class="game-card" data-slug="<?=e($g['slug'])?>">
<div class="game-thumb">
<img src="<?=e($g['icon'])?>" alt="<?=e($g['name'])?>" loading="lazy" decoding="async" width="240" height="240">
<?php if(!empty($g['is_featured'])): ?><span class="tag">站内试玩</span><?php elseif(!empty($g['demo_url'])): ?><span class="tag">官网资料</span><?php endif ?>
<div class="game-overlay"></div>
</div>
<div class="game-name" title="<?=e($g['name'])?>"><?=e($g['name'])?></div></a>
<?php endforeach ?>
</div>
<?php if(!$gameList): ?><div class="empty-state"><p>暂无匹配游戏</p><a class="btn-gold" href="/games">查看游戏库</a></div><?php endif ?>
