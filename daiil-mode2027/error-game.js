(() => {
  const gameUrl = new URL('404.html?game=embed', location.href);
  let panel;

  function showErrorGame(message, placement) {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', () => showErrorGame(message, placement), { once: true });
      return;
    }

    if (!panel) {
      panel = document.createElement('aside');
      panel.className = 'error-game';
      const notice = document.createElement('p');
      notice.setAttribute('role', 'status');
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Сыграть в «Поймай Drop 01»';
      details.append(summary);
      panel.append(notice, details);
      details.addEventListener('toggle', () => {
        if (!details.open) {
          details.querySelector('iframe')?.remove();
          return;
        }
        const frame = document.createElement('iframe');
        frame.title = 'Мини-игра «Поймай Drop 01»';
        frame.src = gameUrl.href;
        details.append(frame);
      });
    }

    const notice = panel.querySelector('p');
    notice.hidden = placement?.textContent === message;
    notice.textContent = message;
    if (placement) placement.after(panel);
    else if (!panel.isConnected) (document.querySelector('main') || document.body).prepend(panel);
  }

  window.dmShowErrorGame = showErrorGame;

  window.addEventListener('error', (event) => {
    const tag = event.target?.tagName;
    if (tag === 'IMG') showErrorGame('Не удалось загрузить изображение.');
    else if (tag === 'SCRIPT' || (tag === 'LINK' && event.target.rel === 'stylesheet')) {
      showErrorGame('Часть страницы не загрузилась. Попробуйте обновить её.');
    } else if (event instanceof ErrorEvent) {
      showErrorGame('На странице возникла ошибка. Попробуйте ещё раз.');
    }
  }, true);

  window.addEventListener('unhandledrejection', () => {
    showErrorGame('На странице возникла ошибка. Попробуйте ещё раз.');
  });
})();
