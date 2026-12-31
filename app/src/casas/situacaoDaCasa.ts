import type { CasaResumo } from '@/dados/tipos';

export type SituacaoDaCasa = 'certo' | 'alerta' | 'semLeitura';

export function situacaoDaCasa(casa: CasaResumo): SituacaoDaCasa {
  if (casa.alerta === 'sensor-sem-leitura' || casa.nivelAgua === null) {
    return 'semLeitura';
  }

  return casa.alerta ? 'alerta' : 'certo';
}

/** Frase curta que acompanha o nome da casa na tela de seleção. */
export function resumoDaSituacao(casa: CasaResumo): string {
  const frases: Record<SituacaoDaCasa, string> = {
    certo: 'Tudo certo',
    alerta: `Água em ${casa.nivelAgua}%`,
    semLeitura: 'Sensor sem leitura',
  };

  return frases[situacaoDaCasa(casa)];
}

/** Casa que abre direto, sem passar pela seleção. Devolve null quando a pessoa precisa escolher. */
export function casaInicial(casas: CasaResumo[], ultimaCasaId: string | null): CasaResumo | null {
  if (casas.length === 1) {
    return casas[0];
  }

  return casas.find((casa) => casa.id === ultimaCasaId) ?? null;
}
