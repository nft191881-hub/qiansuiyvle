<h1>游戏库 <small><?= (int)$total ?> 款</small></h1>
<?php
$query=array_intersect_key($_GET,array_flip(['q','provider','free','hot','official','local']));
$filter=function($change)use($query){ return '/games?'.e(http_build_query(array_filter(array_merge($query,$change)))); };
?>
<div class="filters">
<a class="filter-chip <?=$providerFilter===''?'active':''?>" href="<?=$filter(['provider'=>null])?>">全部厂商</a>
<?php foreach($providers as $p): ?><a class="filter-chip <?=$providerFilter===$p['code']?'active':''?>" href="<?=$filter(['provider'=>$p['code']])?>"><?=e($p['name'])?></a><?php endforeach ?>
</div>
<div class="filters"><a class="filter-chip <?=!empty($_GET['official'])?'active':''?>" href="<?=$filter(['official'=>empty($_GET['official'])?1:null,'local'=>null,'free'=>null])?>">官网入口</a><a class="filter-chip <?=!empty($_GET['local'])?'active':''?>" href="<?=$filter(['local'=>empty($_GET['local'])?1:null,'official'=>null,'free'=>null])?>">本地试玩</a><a class="filter-chip <?=!empty($_GET['hot'])?'active':''?>" href="<?=$filter(['hot'=>empty($_GET['hot'])?1:null])?>">热门</a><a href="/games">清除筛选</a></div>
<?php if($providerFilter && !$total && !$q && !array_filter(array_intersect_key($_GET,['free'=>true,'hot'=>true]))): ?>
<div class="panel-card"><h2>该厂商暂未接入</h2><p>当前没有可用的授权游戏。</p><a href="/games?free=1">浏览本站试玩 →</a></div>
<?php else: grid($games); endif ?>
<?php if($pages>1): ?><nav class="filters pages"><?php for($j=1;$j<=$pages;$j++):?><a href="<?=$filter(['page'=>$j])?>" class="filter-chip <?=$j===$page?'active':''?>"><?=$j?></a><?php endfor ?></nav><?php endif ?>
