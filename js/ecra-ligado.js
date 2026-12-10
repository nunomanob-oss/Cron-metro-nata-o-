/**
 * Pede ao browser para não apagar o ecrã (Wake Lock) e volta a pedir
 * sempre que a app regressa ao primeiro plano, porque o iPadOS liberta
 * o pedido quando se muda de app ou se bloqueia o iPad.
 * @param {Navigator|object} nav
 * @param {Document|object} doc
 * @param {(estado: 'ligado'|'indisponivel') => void} aoMudar
 * @returns {Promise<() => Promise<void>>} função para voltar a pedir (ex.: num toque)
 */
export async function manterEcraLigado(nav, doc, aoMudar) {
  async function pedir() {
    if (doc.visibilityState !== 'visible') return;
    if (!nav?.wakeLock?.request) {
      aoMudar('indisponivel');
      return;
    }
    try {
      const bloqueio = await nav.wakeLock.request('screen');
      bloqueio.addEventListener('release', () => aoMudar('indisponivel'));
      aoMudar('ligado');
    } catch {
      aoMudar('indisponivel');
    }
  }

  doc.addEventListener('visibilitychange', pedir);
  await pedir();
  return pedir;
}
