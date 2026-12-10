<h1>资讯</h1>
<?php foreach($posts as $p): ?><a class="panel-card news" href="/news/<?=e($p['slug'])?>"><h2><?=e($p['title'])?>　›</h2><p><?=e($p['excerpt'])?></p></a><?php endforeach ?>
