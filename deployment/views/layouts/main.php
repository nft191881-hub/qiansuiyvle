<!doctype html>
<html lang="zh-CN" data-theme="dark"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0c0a14">
<title><?= e($game['name']??$post['title']??labelTitle($path)) ?> · 浩天娱乐城</title>
<link rel="icon" href="/vue/images/logo.svg">
<link rel="stylesheet" href="/vue/vendor/style.css">
<link rel="stylesheet" href="/vue/vendor/theme.css">
<link rel="stylesheet" href="/vue/portal.css?v=portal2">
<?php foreach(['arcade','mahjong','ways'] as $css): ?><link rel="stylesheet" href="/vue/games/<?= $css ?>.css?v=portal2"><?php endforeach ?>
<script type="module" src="/vue/portal.js?v=portal2"></script>
</head><body>
<header class="main-navbar"><div class="bound toolbar">
<a class="navbar-brand" href="/"><span class="brand-logo-fallback">浩</span>浩天娱乐城</a>
<nav class="topnav"><?php foreach(['/','/games','/lobbies','/services','/news','/vip'] as $u): ?><a class="nav-link <?= $u===$path?'active':'' ?>" href="<?= $u ?>"><?=labelTitle($u)?></a><?php endforeach ?></nav>
<form action="/games" class="finder" role="search"><input type="search" name="q" aria-label="搜索游戏" placeholder="搜索游戏" maxlength="60" value="<?=e($q??'')?>"><button aria-label="搜索"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></form>
<a class="my" href="/me" aria-label="我的"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 22a8 8 0 0 1 16 0"/></svg></a></div></header>
<main class="bound"><?= $content ?></main>
<footer class="bound"><a href="/news">资讯</a><a href="/vip">会员等级</a><a href="/vue/LICENSE-Casino-Portal.txt">Casino Portal · MIT</a><p>浩天娱乐城 · 仅限虚拟积分试玩</p></footer>
<nav class="mobile"><?php foreach(['/' => 'M3 11 12 3l9 8v10h-6v-7H9v7H3Z','/games'=>'M8 6h8q4 0 5 6l1 6q-1 4-6-1H8q-5 5-6 1l1-6q1-6 5-6ZM6 12h5m-2.5-2.5v5M16 11h.1M18 13h.1','/lobbies'=>'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z','/services'=>'M4 16a8 8 0 0 1 16 0H4ZM2 20h20M12 8V4M10 4h4','/me'=>'M8 8a4 4 0 1 1 8 0 4 4 0 1 1-8 0ZM4 22a8 8 0 0 1 16 0'] as $u=>$d): ?><a class="<?=($path===$u||($u==='/games'&&str_starts_with($path,'/games/')))?'on':''?>" href="<?=$u?>"><svg viewBox="0 0 24 24"><path d="<?=$d?>"/></svg><?=labelTitle($u)?></a><?php endforeach ?></nav>
<dialog class="arcade" aria-label="游戏试玩"></dialog>
</body></html>
