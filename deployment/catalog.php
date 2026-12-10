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
    DB::insert('games',['provider_id'=>$studio,'provider_game_id'=>(string)$id,'name'=>$name,'slug'=>$slug,'icon'=>$icon,'is_free'=>(int)($gameId!==null),'is_demo'=>1,'is_featured'=>(int)($gameId!==null),'is_hot'=>in_array($id,[65,74,89,126])?1:0,'sort_order'=>$sort,'description'=>$en,'game_config'=>json_encode(['preview'=>$gameId])]);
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
 ['play','如何进入试玩','在游戏库中选择「可试玩」，打开游戏详情，再点「开始试玩」。游戏只使用虚拟积分，不涉及充值或提现。'],
 ['devices','在手机上继续游戏','收藏和最近玩过的游戏保存在当前浏览器。使用同一设备和网址打开「我的」即可查看。'],
 ['library','关于游戏资料库','目录展示了框架附带的游戏资料。带试玩标识的作品可在本站体验本地版本，其他条目仅展示资料。']
] as [$slug,$title,$body]) DB::insert('news_posts', ['slug'=>$slug,'title'=>$title,'excerpt'=>$body,'content'=>$body]);
echo 'Casino Portal ready: '.DB::fetchColumn('SELECT COUNT(*) FROM games').' entries'.PHP_EOL;
