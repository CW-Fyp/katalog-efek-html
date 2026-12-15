<?php
function e($s){return htmlspecialchars((string)$s,ENT_QUOTES,'UTF-8');}
$src=file_get_contents($argv[1]);preg_match('/function csrf_token.*?\ncsrf_check\(\);/s',$src,$m);
$code=str_replace('csrf_check();','',$m[0]);eval($code);
$_SESSION=[];if(($argv[2]??'')==='bad'){$_SESSION['csrf']='abc';$_SERVER['REQUEST_METHOD']='POST';$_POST=['csrf'=>'salah'];csrf_check();echo "TIDAK DISEKAT\n";exit;}
$_SERVER['REQUEST_METHOD']='GET';csrf_check();echo "GET ok\n";
$t=csrf_token();echo strlen($t)==64?"token 64 ok\n":"BAD\n";
echo strpos(csrf_field(),$t)!==false?"field ok\n":"BAD\n";
$_SERVER['REQUEST_METHOD']='POST';$_POST=['csrf'=>$t];csrf_check();echo "POST valid ok\n";
