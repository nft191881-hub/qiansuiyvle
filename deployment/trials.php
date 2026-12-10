<?php
const TRIAL_IDS = ['pg-mahjong'=>18243,'pg-mahjong-2'=>18244];
function trialsReady(): bool {
    return trim((string)getenv('SLOTSLAUNCH_API_KEY'))!=='' && trim((string)getenv('SLOTSLAUNCH_API_SECRET'))!=='';
}
function serveTrial(string $slug): never {
    header('Cache-Control: private, no-store');
    header('Content-Type: application/json');
    if (!isset(TRIAL_IDS[$slug]) || ($_SERVER['HTTP_X_TRIAL']??'')!=='launch') {
        http_response_code(404); exit('{}');
    }
    if (!trialsReady()) { http_response_code(503); exit('{}'); }
    $id=TRIAL_IDS[$slug];
    $exp=time()+300;
    $payload="$id\n$exp\nhaotian-portal.onrender.com";
    $query=http_build_query([
        'token'=>trim(getenv('SLOTSLAUNCH_API_KEY')),
        'exp'=>$exp,
        'sig'=>hash_hmac('sha256',$payload,trim(getenv('SLOTSLAUNCH_API_SECRET')))
    ]);
    echo json_encode(['url'=>"https://slotslaunch.com/iframe/$id?$query"]);
    exit;
}
