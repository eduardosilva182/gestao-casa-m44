export const cores = {
  texto: '#0B2545',
  textoSuave: '#3A5570',
  textoAlerta: '#8A2410',
  link: '#1257B8',
  erro: '#B02A14',
  branco: '#FFFFFF',
  azul: '#1257B8',
  azulEscuro: '#0B3F8C',
  campo: '#E6F4FC',
  foco: '#FFC531',
} as const;

/** A cor do fundo mostra o estado da casa. */
export const fundos = {
  certo: '#A9DEF7',
  alerta: '#FFC48C',
  semLeitura: '#CDD5DB',
} as const;

export const fontes = {
  titulo: 'Gabarito_700Bold',
  numero: 'Gabarito_800ExtraBold',
  texto: 'Figtree_400Regular',
  textoMedio: 'Figtree_500Medium',
  textoForte: 'Figtree_600SemiBold',
  textoNegrito: 'Figtree_700Bold',
} as const;

/** Largura máxima do conteúdo em telas grandes, até a versão web ter layout próprio. */
export const LARGURA_MAXIMA = 480;
