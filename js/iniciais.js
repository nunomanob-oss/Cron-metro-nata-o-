/**
 * Limpa as iniciais escritas pelo treinador: só letras (com acentos) e
 * algarismos, em maiúsculas, no máximo 3. Assim nunca se guardam nomes
 * completos e o texto é sempre seguro de mostrar.
 * @param {unknown} entrada
 * @returns {string}
 */
export function limparIniciais(entrada) {
  if (typeof entrada !== 'string') return '';
  const soLetras = entrada.replace(/[^\p{L}\p{N}]/gu, '');
  return Array.from(soLetras.toLocaleUpperCase('pt-PT')).slice(0, 3).join('');
}
