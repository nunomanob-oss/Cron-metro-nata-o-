/**
 * Relógio usado por toda a app, num só sítio para se poder trocar.
 * Usa o relógio do sistema (Date.now), que continua a contar quando o
 * iPad bloqueia. A confirmar no teste do iPad (bloquear 30 s).
 */
export function agora() {
  return Date.now();
}
