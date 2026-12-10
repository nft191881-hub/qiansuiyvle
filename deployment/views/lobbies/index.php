<h1>厂商大厅</h1>
<div class="providers"><?php foreach($providers as $p): ?>
<a class="panel-card" href="/games?provider=<?=e($p['code'])?>">
<div class="maker"><?php if($p['code']==='fc'):?><b>FC</b><?php else:?><img src="/vue/covers/<?=e($p['code'])?>.png" alt=""><?php endif?></div>
<h2><?=e($p['name'])?></h2>
<p><?=$p['game_count']?(int)$p['game_count'].' 款游戏 · 查看目录 →':'暂未接入'?></p></a><?php endforeach ?></div>
