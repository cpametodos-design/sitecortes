<?php
$TOKENS = [
  'basico' => '',
  'premium' => '',
];
$CHECKOUT_URL = '#';
if (file_exists(__DIR__ . '/config.local.php')) {
  include __DIR__ . '/config.local.php';
}
function resolvePlan($token, $TOKENS) {
  if (!$token) return 'Acesso Restrito';
  if (isset($TOKENS['premium']) && $token === $TOKENS['premium']) return 'Premium';
  if (isset($TOKENS['basico']) && $token === $TOKENS['basico']) return 'Básico';
  return 'Acesso Restrito';
}
?>