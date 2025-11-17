<?php include __DIR__ . '/config.php'; $token = $_GET['token'] ?? ($_GET['t'] ?? ''); $plan = resolvePlan($token, $TOKENS); ?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Área de Membros</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/styles.css">
  <script>window.ACCESS={plan:"<?= htmlspecialchars($plan,ENT_QUOTES) ?>",checkoutUrl:"<?= htmlspecialchars($CHECKOUT_URL,ENT_QUOTES) ?>"};</script>
  <script defer src="assets/script.js"></script>
</head>
<body>
  <header class="hero">
    <div class="container">
      <h1>Área de Membros</h1>
      <p class="subtitle">Seja bem-vindo ao Prime Cortes</p>
      <div class="user-card">
        <div class="user-row">
          <span class="user-label">Usuário</span>
          <span id="user-email" class="user-email"></span>
          <div class="chips-inline">
            <span id="plan-chip" class="chip chip-gold chip-premium"></span>
            <span id="lifetime-chip" class="chip chip-green"></span>
          </div>
        </div>
        <div class="user-meta">
          <span id="access-desc"></span>
        </div>
        <a href="#" class="link">Informações sobre seu acesso</a>
      </div>
    </div>
  </header>

  <main class="container">
    <h2 class="section-title">Pack's Adicionais</h2>
    <section id="cards" class="cards-row"></section>
    <h2 class="section-title">Pack Viral 1.0</h2>
    <section id="cards-pack2" class="cards-row"></section>
    <h2 class="section-title">Pack Viral 2.0</h2>
    <section id="cards-pack3" class="cards-row"></section>
    <h2 class="section-title">TiktokCash</h2>
    <section id="cards-tiktokcash" class="cards-row"></section>
  </main>
  <footer class="py-16 bg-card/40 backdrop-blur-sm border-t border-border">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto">
        <div class="mb-14">
          <h3 class="font-bold text-muted-foreground mb-3">Siga-nos</h3>
          <div class="flex items-center gap-3">
            <a href="#" class="social-btn" aria-label="Facebook"><svg class="social-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M15 3h-3a5 5 0 00-5 5v3H5v4h2v8h4v-8h3l1-4h-4V8a1 1 0 011-1h3z"/></svg></a>
            <a href="#" class="social-btn" aria-label="Instagram"><svg class="social-icon" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg></a>
            <a href="#" class="social-btn" aria-label="X"><svg class="social-icon" viewBox="0 0 24 24" fill="none"><path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
            <a href="#" class="social-btn" aria-label="YouTube"><svg class="social-icon" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="3" stroke="currentColor" stroke-width="1.6"/><polygon points="10,9 16,12 10,15" fill="currentColor"/></svg></a>
          </div>
        </div>
        <div class="border-t border-border mt-14 mb-8"></div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        </div>
        <div class="flex flex-col items-center gap-3 mt-6">
        </div>
        <div class="mt-10 text-center text-muted-foreground text-sm space-y-1">
          <p>© 2025 Prime Cortes. Todos os direitos reservados.</p>
          <p>Desenvolvido com <span class="text-gradient-orange">❤</span> para criadores.</p>
        </div>
      </div>
    </div>
  </footer>
  <div id="modal-backdrop" class="modal-backdrop" hidden></div>
  <div id="modal" class="modal" hidden>
    <div class="modal-header">
      <h3 id="modal-title">Podcasts Gerais</h3>
      <button id="modal-close" class="modal-close">Fechar</button>
    </div>
    <div class="modal-body">
      <p class="text-muted-foreground">Escolha um dos links:</p>
      <div id="modal-links" class="modal-links"></div>
    </div>
  </div>
</body>
</html>