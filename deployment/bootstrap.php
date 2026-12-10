<?php
declare(strict_types=1);
define('BASE_PATH', dirname(__DIR__).'/server');
spl_autoload_register(static function(string $class): void {
    if (!str_starts_with($class,'App\\')) return;
    $f=BASE_PATH.'/app/'.str_replace('\\','/',substr($class,4)).'.php';
    if(is_file($f)) require_once $f;
});
require_once BASE_PATH.'/app/Support/helpers.php';
