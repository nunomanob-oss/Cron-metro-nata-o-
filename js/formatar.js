/**
 * Converte milissegundos em texto para o ecrã: m:ss.d ou h:mm:ss.d.
 * Arredonda sempre para baixo à décima, para nunca mostrar um tempo
 * melhor do que o real.
 * @param {number} ms tempo em milissegundos (finito e >= 0)
 * @returns {string}
 */
export function formatarTempo(ms) {
  if (typeof ms !== 'number' || !Number.isFinite(ms)) {
    throw new TypeError('O tempo tem de ser um número finito.');
  }
  if (ms < 0) {
    throw new RangeError('O tempo não pode ser negativo.');
  }

  const decimasTotais = Math.floor(ms / 100);
  const decimas = decimasTotais % 10;
  const segundosTotais = Math.floor(decimasTotais / 10);
  const segundos = segundosTotais % 60;
  const minutosTotais = Math.floor(segundosTotais / 60);
  const minutos = minutosTotais % 60;
  const horas = Math.floor(minutosTotais / 60);

  const ss = String(segundos).padStart(2, '0');
  if (horas > 0) {
    const mm = String(minutos).padStart(2, '0');
    return `${horas}:${mm}:${ss}.${decimas}`;
  }
  return `${minutos}:${ss}.${decimas}`;
}
