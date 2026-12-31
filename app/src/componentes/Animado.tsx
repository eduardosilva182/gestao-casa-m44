import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { useReducedMotion, type CSSAnimationProperties } from 'react-native-reanimated';

const movimentos = {
  flutuar: {
    animationName: { from: { transform: [{ translateY: 0 }] }, to: { transform: [{ translateY: -8 }] } },
    animationDuration: '4.5s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
  },
  passar: {
    animationName: { from: { transform: [{ translateX: -30 }] }, to: { transform: [{ translateX: 70 }] } },
    animationDuration: '14s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
  },
  tocar: {
    animationName: {
      '0%': { transform: [{ rotate: '0deg' }] },
      '70%': { transform: [{ rotate: '0deg' }] },
      '76%': { transform: [{ rotate: '12deg' }] },
      '82%': { transform: [{ rotate: '-10deg' }] },
      '88%': { transform: [{ rotate: '7deg' }] },
      '94%': { transform: [{ rotate: '-4deg' }] },
      '100%': { transform: [{ rotate: '0deg' }] },
    },
    animationDuration: '4s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },
} satisfies Record<string, CSSAnimationProperties>;

type Props = PropsWithChildren<{
  movimento: keyof typeof movimentos;
  /** Muda o ritmo, para objetos iguais não andarem juntos. */
  duracao?: `${number}s`;
  style?: StyleProp<ViewStyle>;
}>;

/** Objeto em movimento contínuo. Fica parado para quem ativou a redução de movimento no aparelho. */
export function Animado({ movimento, duracao, style, children }: Props) {
  const movimentoReduzido = useReducedMotion();
  const animacao = movimentoReduzido ? null : movimentos[movimento];

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        style,
        movimento === 'tocar' && { transformOrigin: '50% 18%' },
        animacao,
        animacao && duracao ? { animationDuration: duracao } : null,
      ]}
    >
      {children}
    </Animated.View>
  );
}
