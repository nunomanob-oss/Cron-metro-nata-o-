/**
 * Limpa o nome do atleta escrito pelo treinador: iniciais ou alcunha curta.
 * Só letras (com acentos), algarismos, espaço, hífen e apóstrofo; no máximo
 * MAX_NOME caracteres. O limite curto lembra que não se usam nomes completos
 * (muitos atletas são menores e a FC é um dado de saúde).
 */
export const MAX_NOME = 10;

/**
 * @param {unknown} entrada
 * @param {{aEscrever?: boolean}} [opcoes] aEscrever: mantém um espaço final
 * @returns {string}
 */
export function limparNome(entrada, { aEscrever = false } = {}) {
  if (typeof entrada !== 'string') return '';
  let limpo = entrada.replace(/[^\p{L}\p{N}\p{M} '’-]/gu, '').replace(/\s+/g, ' ');
  limpo = aEscrever ? limpo.trimStart() : limpo.trim();
  return Array.from(limpo).slice(0, MAX_NOME).join('');
}
