/** Textos da interface em português de Portugal e em inglês. */
export const TEXTOS = Object.freeze({
  pt: Object.freeze({
    titulo: 'Cronómetro',
    iniciar_todos: 'Iniciar todos',
    parar: 'Parar',
    repor: 'Repor',
    toque_para_iniciar: 'Toque para iniciar',
    a_correr: 'A correr',
    terminado: 'Terminado',
    nome_atleta: 'Iniciais ou alcunha do atleta',
    atleta: 'Atleta',
    faixa: 'Faixa',
    lingua: 'EN',
    lingua_nome: 'Mudar para inglês',
    ecra_ligado: 'Ecrã sempre ligado',
    ecra_pode_apagar: 'O ecrã pode apagar: ponha o Bloqueio automático em "Nunca" (Definições > Ecrã e brilho).',
  }),
  en: Object.freeze({
    titulo: 'Stopwatch',
    iniciar_todos: 'Start all',
    parar: 'Stop',
    repor: 'Reset',
    toque_para_iniciar: 'Tap to start',
    a_correr: 'Running',
    terminado: 'Finished',
    nome_atleta: 'Athlete initials or nickname',
    atleta: 'Athlete',
    faixa: 'Lane',
    lingua: 'PT',
    lingua_nome: 'Switch to Portuguese',
    ecra_ligado: 'Screen kept on',
    ecra_pode_apagar: 'The screen may turn off: set Auto-Lock to "Never" (Settings > Display & Brightness).',
  }),
});

export function texto(lingua, chave) {
  const tabela = TEXTOS[lingua] ?? TEXTOS.pt;
  return tabela[chave] ?? chave;
}
