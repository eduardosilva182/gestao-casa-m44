import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { cores, fontes } from '@/tema';

type Props = {
  titulo: string;
  onPress: () => void;
  carregando?: boolean;
};

export function Botao({ titulo, onPress, carregando = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ busy: carregando, disabled: carregando }}
      disabled={carregando}
      onPress={onPress}
      style={({ pressed }) => [estilos.botao, pressed && estilos.pressionado]}
    >
      {carregando ? <ActivityIndicator color={cores.branco} /> : <Text style={estilos.titulo}>{titulo}</Text>}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: cores.azul,
    boxShadow: `0px 6px 0px ${cores.azulEscuro}, inset 0px 2px 0px rgba(255, 255, 255, 0.35)`,
  },
  pressionado: {
    transform: [{ translateY: 4 }],
    boxShadow: `0px 2px 0px ${cores.azulEscuro}, inset 0px 2px 0px rgba(255, 255, 255, 0.35)`,
  },
  titulo: { fontFamily: fontes.titulo, fontSize: 19, color: cores.branco },
});
