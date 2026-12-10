/**
 * Lógica de um cronómetro de faixa, sem ecrã.
 * O tempo é sempre "agora − partida", com o "agora" passado por quem chama,
 * para nunca depender de somar tiques e para se poder testar.
 * As funções não alteram o cronómetro recebido: devolvem um novo.
 *
 * Estados: 'pronto' → 'a_correr' → 'terminado' → (repor) → 'pronto'.
 */

function validarInstante(agora) {
  if (typeof agora !== 'number' || !Number.isFinite(agora)) {
    throw new TypeError('O instante tem de ser um número finito (ms).');
  }
}

export function novoCronometro() {
  return Object.freeze({ estado: 'pronto', inicio: null, fim: null });
}

export function iniciar(c, agora) {
  validarInstante(agora);
  if (c.estado !== 'pronto') return c;
  return Object.freeze({ estado: 'a_correr', inicio: agora, fim: null });
}

export function parar(c, agora) {
  validarInstante(agora);
  if (c.estado !== 'a_correr') return c;
  return Object.freeze({ estado: 'terminado', inicio: c.inicio, fim: agora });
}

export function repor() {
  return novoCronometro();
}

export function decorrido(c, agora) {
  validarInstante(agora);
  if (c.estado === 'pronto') return 0;
  const fim = c.estado === 'terminado' ? c.fim : agora;
  return Math.max(0, fim - c.inicio);
}
