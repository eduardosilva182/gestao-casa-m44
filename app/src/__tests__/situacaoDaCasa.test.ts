import { casaInicial, resumoDaSituacao, situacaoDaCasa } from '@/casas/situacaoDaCasa';
import type { CasaResumo } from '@/dados/tipos';

const casa = (dados: Partial<CasaResumo> = {}): CasaResumo => ({
  id: 'a',
  nome: 'Casa A',
  perfil: 'dono',
  maquete: 'cidade',
  nivelAgua: 78,
  alerta: null,
  ...dados,
});

describe('situação da casa', () => {
  it.each([
    [casa(), 'certo', 'Tudo certo'],
    [casa({ nivelAgua: 22, alerta: 'nivel-baixo' }), 'alerta', 'Água em 22%'],
    [casa({ nivelAgua: 60, alerta: 'nao-esta-enchendo' }), 'alerta', 'Água em 60%'],
    [casa({ alerta: 'sensor-sem-leitura' }), 'semLeitura', 'Sensor sem leitura'],
    [casa({ nivelAgua: null }), 'semLeitura', 'Sensor sem leitura'],
  ] as const)('resume %o como %s', (entrada, situacao, resumo) => {
    expect(situacaoDaCasa(entrada)).toBe(situacao);
    expect(resumoDaSituacao(entrada)).toBe(resumo);
  });
});

describe('casa inicial', () => {
  const a = casa();
  const b = casa({ id: 'b' });

  it('abre direto quando a pessoa só tem uma casa', () => {
    expect(casaInicial([a], null)).toBe(a);
  });

  it('volta para a última casa usada', () => {
    expect(casaInicial([a, b], 'b')).toBe(b);
  });

  it('pede a escolha quando não há última casa ou ela não é mais da pessoa', () => {
    expect(casaInicial([a, b], null)).toBeNull();
    expect(casaInicial([a, b], 'removida')).toBeNull();
    expect(casaInicial([], null)).toBeNull();
  });
});
