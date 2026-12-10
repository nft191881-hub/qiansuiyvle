<h1>会员等级</h1><p>等级徽章预览 · 会员权益暂未开放</p>
<div class="tiers"><?php foreach($tiers as $t): if($t['level']<1)continue; ?><div class="panel-card"><?=App\Services\VipService::badgeSvg((int)$t['level'],72)?><div>VIP <?= (int)$t['level'] ?></div></div><?php endforeach ?></div>
