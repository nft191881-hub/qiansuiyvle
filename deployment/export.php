<?php
// Pre-render the PHP homepage to keep the existing Render Static Site instant.
if(PHP_SAPI!=='cli') exit;
$host='https://haotian-portal.onrender.com';
$_SERVER['REQUEST_METHOD']='GET';
$_SERVER['REQUEST_URI']='/';
ob_start();
require __DIR__.'/guest.php';
$page=ob_get_clean();
if(!str_contains($page,'pg-mahjong-2')||substr_count($page,'data-slug=')<9) throw new RuntimeException('Invalid portal homepage');
$page=str_replace('action="/games"','action="'.$host.'/games"',$page);
$page=preg_replace('~href="/(?!vue/|")~','href="'.$host.'/',$page);
$page=str_replace('href="#','href="'.$host.'/#',$page);
$page=str_replace('/vue/portal.js?', '/vue/lobby.js?', $page);
file_put_contents(dirname(__DIR__).'/index.html',$page);
