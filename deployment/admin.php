<?php
// Read-only management preview. Authentication is independent of public visitors.
header('Cache-Control: private, no-store');
header('X-Robots-Tag: noindex, nofollow');
$expected=(string)getenv('HT_ADMIN_PREVIEW_PASSWORD');
if(strlen($expected)<24)abort();
if(($_SERVER['PHP_AUTH_USER']??'')!=='admin'||!hash_equals($expected,$_SERVER['PHP_AUTH_PW']??'')){
    header('WWW-Authenticate: Basic realm="Haotian Preview", charset="UTF-8"');
    abort(401);
}
unset($expected);
$sections=[
 ''=>['总览','dashboard'],'games'=>['游戏','games'],'users'=>['用户','users'],
 'packages'=>['套餐','packages'],'news'=>['资讯','news'],'ads'=>['广告','ads'],
 'tickets'=>['工单','TicketController@adminIndex'],'security'=>['安全','security'],
 'market'=>['资源市场','market'],'cso'=>['渠道','csoList'],'child-sites'=>['子站','childSites'],
 'giftcodes'=>['礼品码','giftcodes'],'campaigns'=>['邮件活动','campaigns'],
 'deposits'=>['充值记录','deposits'],'withdrawals'=>['提现记录','withdrawals'],
 'banks'=>['银行','banks'],'auto-bank'=>['银行对账','AutoBankController@index'],
 'virtual-bank'=>['虚拟银行','VirtualBankController@admin'],
 'service-overview'=>['服务总览','ServiceAdminController@overview'],
 'service-prices'=>['服务定价','ServiceAdminController@prices'],
 'phone-checks'=>['号码查询','ServiceAdminController@phoneChecks'],
 'site-jobs'=>['网站任务','ServiceAdminController@sites'],
 'sms-campaigns'=>['短信活动','ServiceAdminController@smsCampaigns'],
 'ai-accounts'=>['AI 账号','AiAccountController@admin'],
 'vuavia-accounts'=>['账号市场','VuaviaController@admin'],
 'otp-rental'=>['号码租用','OtpRentalController@admin'],
 'automxh'=>['社交服务','AutoMxhController@admin'],'smm'=>['营销服务','SmmController@admin'],
 'vps'=>['VPS','VpsController@admin'],'vps-storevps'=>['VPS 商店','VpsStorevpsController@admin'],
 'settings'=>['平台设置','settings']
];
$section=substr($path,7);
if(!isset($sections[$section]))abort();
require __DIR__.'/bootstrap.php';
$action=$sections[$section][1];
$adminRouter=new App\Core\Router;
$adminRouter->get($path,str_contains($action,'@')?$action:'AdminController@'.$action);
$adminRouter->dispatch('GET',$path);
exit;

function showPanel(string $template,array $data):void {
    global $sections,$section;
    extract($data,EXTR_SKIP);
    ob_start();
    include BASE_PATH.'/app/Views/'.$template.'.php';
    $html=ob_get_clean();
    // Forms show their original fields without providing any write path.
    $html=preg_replace('~<script\b.*?</script>~si','',$html);
    $html=preg_replace('~<(input|button|select|textarea)\b~i','<$1 disabled',$html);
    $html=preg_replace('~href="(?!/admin(?:/|\?|"))[^"]*"~i','aria-disabled="true"',$html);
    $html=str_replace('/assets/img/vue/','/vue/',$html);
    ?>
    <!doctype html><html lang="zh-CN" data-bs-theme="dark"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title><?=e($sections[$section][0])?> · 浩天管理后台</title>
    <link rel="stylesheet" href="/vue/vendor/bootstrap.min.css">
    <link rel="stylesheet" href="/vue/vendor/style.css">
    <style>body{font-family:system-ui,sans-serif}aside{display:flex;flex-wrap:wrap;gap:6px}aside a{padding:8px 12px;color:#eeedf4;border:1px solid #ffffff1c;border-radius:8px}aside .active{background:#ffc355;color:#120f18}main{min-width:0;overflow-x:auto}header{padding:18px 0}header a{float:right}@media(max-width:800px){aside{flex-wrap:nowrap;white-space:nowrap;overflow-x:auto;padding-bottom:12px}.panel-card{padding:12px}}</style></head>
    <body class="container"><header><a href="/">返回大厅</a><b>浩天管理后台 · 只读预览</b></header>
    <aside><?php foreach($sections as $id=>[$name]): ?><a href="/admin<?=$id?'/'.$id:''?>" class="<?=$id===$section?'active':''?>"><?=$name?></a><?php endforeach ?></aside>
    <main class="py-4" lang="vi"><?=$html?></main></body></html>
    <?php
}
