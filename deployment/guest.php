<?php
use App\Core\Database;
use App\Core\Router;
$uri=$_SERVER['REQUEST_URI']??'/';
$path=explode('?',$uri,2)[0];
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
require_once __DIR__.'/trials.php';
$frames=in_array($path,['/games/pg-mahjong','/games/pg-mahjong-2'],true) && trialsReady() ? 'frame-src https://slotslaunch.com;' : "frame-src 'none';";
header("Content-Security-Policy: $frames default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'");
function abort(int $code=404,string $message=''):never {
    http_response_code($code);
    echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>此页面暂不可用。</p><a href="/">返回浩天娱乐城</a>';
    exit;
}
if(!in_array($_SERVER['REQUEST_METHOD'],['HEAD','GET'],true)) abort(405);
if(str_starts_with($path,'/trial/')) serveTrial(substr($path,7));
if(preg_match('~^/vue/(?:[a-zA-Z0-9_-]+/)*[a-zA-Z0-9_.-]+\.(?:js|css|jpg|png|svg|webp|mp3|txt)$~D',$path)) {
    if(!is_file($_SERVER['DOCUMENT_ROOT'].$path)) abort();
    header('Cache-Control: public, max-age=600');
    return false;
}
if(preg_match('~^/admin(?:/[a-z-]+)?$~D',$path)){
    $_GET=[]; require __DIR__.'/admin.php';exit;
}
if(!preg_match('~^/(?:games(?:/[a-z0-9-]+)?|lobbies|news(?:/[a-z0-9-]+)?|vip|services|me|healthz|search)?$~D',$path)) abort();
foreach($_GET as $key=>$v) if(!is_string($v)||strlen($v)>240||!preg_match('/^[a-z]+$/D',$key)) abort(400);
if(isset($_GET['page'])) $_GET['page']=max(1,min(500,(int)$_GET['page']));
require __DIR__.'/bootstrap.php';
if($path==='/healthz'){
    header('Content-Type: application/json');
    echo json_encode(['games'=>(int)Database::fetchColumn('SELECT COUNT(*) FROM games'),'tables'=>(int)Database::fetchColumn('SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE()')]);exit;
}
$router=new Router;
$router->get('/','HomeController@index');
$router->get('/services','HomeController@index');
$router->get('/lobbies','LobbyController@index');
$router->get('/games','GameController@index');
$router->get('/search','GameController@index');
$router->get('/games/{slug}','GameController@show');
$router->get('/news','NewsController@index');
$router->get('/news/{slug}','NewsController@show');
$router->get('/vip','VipController@index');
$router->get('/me',function(){view('me',['items'=>Database::fetchAll('SELECT name,slug,icon,is_free,demo_url,is_featured FROM games WHERE status="active"')]);});
$router->dispatch('GET',$path);

// The upstream helper loads the unmodified admin / client views in a full install.
// This public guest front controller uses localized versions of the client views.
function view(string $template,array $data=[],?string $layout='layouts/main'):void{
    if(str_starts_with($template,'admin/')){showPanel($template,$data);return;}
    $path=explode('?',$_SERVER['REQUEST_URI'],2)[0];
    extract($data,EXTR_SKIP);
    ob_start();
    require __DIR__.'/views/'.$template.'.php';
    $content=ob_get_clean();
    require __DIR__.'/views/layouts/main.php';
}
function grid(array $gameList):void{
    require __DIR__.'/views/partials/game-grid.php';
}
function labelTitle(string $path):string{
    return ['/' =>'首页','/games'=>'游戏库','/lobbies'=>'厂商大厅','/services'=>'服务中心','/vip'=>'会员等级','/news'=>'资讯','/me'=>'我的'][$path]??'游戏详情';
}
