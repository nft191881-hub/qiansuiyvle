<h1>我的</h1>
<div class="filters"><a class="filter-chip" href="/vip">会员等级</a><a class="filter-chip" href="/news">帮助与资讯</a><a class="filter-chip" href="/services">服务中心</a></div>
<template id="catalog"><?php grid($items) ?></template>
<?php foreach(['fav'=>'我的收藏','recent'=>'最近玩过'] as $k=>$name): ?>
<div class="section-head"><h2><?=$name?></h2></div>
<div data-list="<?=$k?>" class="game-grid"></div>
<p class="blank">暂无记录，<a href="/games?free=1">去游戏库看看 →</a></p><?php endforeach ?>
