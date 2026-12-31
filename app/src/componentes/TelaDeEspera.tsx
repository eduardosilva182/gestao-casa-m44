import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { cores, fontes, fundos } from '@/tema';

import { Botao } from './Botao';

/** Ocupa a tela enquanto os dados chegam, ou oferece nova tentativa quando eles não chegam. */
export function TelaDeEspera({ erro = false, onTentarDeNovo }: { erro?: boolean; onTentarDeNovo?: () => void }) {
  return (
    <View style={estilos.tela}>
      {erro ? (
        <View style={estilos.erro}>
          <Text accessibilityRole="header" style={estilos.titulo}>
            Não deu para carregar suas casas
          </Text>
          <Text style={estilos.texto}>Confira sua internet e tente de novo.</Text>
          {onTentarDeNovo && <Botao titulo="Tentar de novo" onPress={onTentarDeNovo} />}
        </View>
      ) : (
        <ActivityIndicator accessibilityLabel="Carregando" size="large" color={cores.azul} />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: fundos.certo },
  erro: { width: '100%', maxWidth: 342, gap: 16 },
  titulo: { fontFamily: fontes.titulo, fontSize: 26, lineHeight: 29, color: cores.texto },
  texto: { fontFamily: fontes.texto, fontSize: 16, lineHeight: 22, color: cores.texto },
});
