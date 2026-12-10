<?php
use App\Core\Database as DB;
use App\Services\VipService;
if(PHP_SAPI!=='cli') exit;
require __DIR__.'/bootstrap.php';
$preview=[
 65=>['麻将胡了','pg-mahjong',9],74=>['麻将胡了 2','pg-mahjong-2',10],
 126=>['虎虎生财','pg-tiger',6],89=>['招财猫','pg-neko',13],
 98=>['十倍金牛','pg-ox',11],68=>['鼠鼠福福','pg-mouse',12],48=>['双囍临门','pg-double-fortune',14],
];
$studios=['pgsoft'=>'PG SOFT','pragmatic-play'=>'Pragmatic Play','cq9'=>'CQ9','fc'=>'FC','jdb'=>'JDB'];
foreach($studios as $code=>$name) {
    $ids[$code]=DB::insert('providers',['code'=>$code,'name'=>$name,'driver'=>$code,'sort_order'=>array_search($code,array_keys($studios))+1,'wallet_mode'=>'demo_only']);
}
function addTitle($studio,$id,$name,$slug,$icon,$gameId,$en,$sort){
    // Publisher website IDs differ from the game-server IDs.
    static $pages;
    $pages ??= json_decode(file_get_contents(__DIR__.'/pg-pages.json'),true,512,JSON_THROW_ON_ERROR);
    $page=$pages[$id]??null;
    $url=is_int($page) ? "https://www.pgsoft.com/en/games/{$page}/" : null;
    if($slug==='pp-olympus') $url='https://www.pragmaticplay.com/en/games/gates-of-olympus/';
    DB::insert('games',['demo_url'=>$url,'provider_id'=>$studio,'provider_game_id'=>(string)$id,'name'=>$name,'slug'=>$slug,'icon'=>$icon,'is_free'=>(int)($gameId!==null||$url!==null),'is_demo'=>(int)($gameId!==null||$url!==null),'is_featured'=>(int)($gameId!==null),'is_hot'=>in_array($id,[65,74,89,126])?1:0,'sort_order'=>$sort,'description'=>$en,'game_config'=>json_encode(['preview'=>$gameId])]);
}
$games=json_decode(file_get_contents(BASE_PATH.'/storage/pgsoft_names.json'),true,512,JSON_THROW_ON_ERROR);
foreach($games as $id=>$en){
    [$name,$slug,$gid]=$preview[$id]??[$en,'pg-'.$id,null];
    $file='pgsoft_'.$id.(in_array($id,[31,49])?'.png':'.jpg');
    addTitle($ids['pgsoft'],$id,$name,$slug,'/vue/covers/'.$file,$gid,$en,$gid?1000-array_search($id,array_keys($preview)):$id);
}
addTitle($ids['pragmatic-play'],'olympus','奥林匹斯之门','pp-olympus','/vue/images/olympus.webp',7,'Gates of Olympus',993);
addTitle($ids['pragmatic-play'],'classics','经典六款','pp-classics','/vue/images/arcade.webp',8,'Classic Collection',992);
VipService::seed();
foreach([
 ['play','如何进入试玩','选择「官网入口」后点开游戏，前往厂商页面，按提示选择试玩。原版音乐由厂商播放器控制。选择「本地试玩」可直接体验虚拟积分玩法。'],
 ['devices','在手机上继续游戏','收藏和最近玩过的游戏保存在当前浏览器。使用同一设备和网址打开「我的」即可查看。'],
 ['library','关于游戏资料库','官网入口会在当前页面打开，能否试玩取决于厂商的地区和年龄要求。本站合集使用开源玩法，与厂商游戏独立。']
] as [$slug,$title,$body]) DB::insert('news_posts', ['slug'=>$slug,'title'=>$title,'excerpt'=>$body,'content'=>$body]);
echo 'Casino Portal ready: '.DB::fetchColumn('SELECT COUNT(*) FROM games').' entries'.PHP_EOL;
