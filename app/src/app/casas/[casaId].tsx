import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCasas } from '@/casas/CasasContext';
import { resumoDaSituacao, situacaoDaCasa } from '@/casas/situacaoDaCasa';
import { Botao } from '@/componentes/Botao';
import { TelaDeEspera } from '@/componentes/TelaDeEspera';
import { useSessao } from '@/sessao/SessaoContext';
import { cores, fontes, fundos, LARGURA_MAXIMA } from '@/tema';

/** Home da casa. Por enquanto só o cabeçalho; o conteúdo entra na etapa 2. */
export default function Home() {
  const { casaId } = useLocalSearchParams<{ casaId: string }>();
  const router = useRouter();
  const margens = useSafeAreaInsets();
  const { sair } = useSessao();
  const { estado, recarregar, lembrarCasa } = useCasas();
  const casa = estado.situacao === 'pronto' ? estado.casas.find((item) => item.id === casaId) : undefined;
  const idDaCasa = casa?.id;

  useEffect(() => {
    if (idDaCasa) {
      lembrarCasa(idDaCasa);
    }
  }, [idDaCasa, lembrarCasa]);

  if (estado.situacao !== 'pronto') {
    return <TelaDeEspera erro={estado.situacao === 'erro'} onTentarDeNovo={recarregar} />;
  }

  if (!casa) {
    return <Redirect href="/casas" />;
  }

  return (
    <View style={[estilos.tela, { backgroundColor: fundos[situacaoDaCasa(casa)], paddingTop: Math.max(margens.top, 24) }]}>
      <View style={estilos.conteudo}>
        {estado.casas.length > 1 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${casa.nome}. Trocar de casa`}
            onPress={() => router.dismissTo('/casas')}
            style={estilos.cabecalho}
          >
            <Text style={estilos.nome}>{casa.nome}</Text>
            <Text style={estilos.trocar}>Trocar de casa</Text>
          </Pressable>
        ) : (
          <View style={estilos.cabecalho}>
            <Text accessibilityRole="header" style={estilos.nome}>
              {casa.nome}
            </Text>
          </View>
        )}
        <Text style={estilos.resumo}>{resumoDaSituacao(casa)}</Text>
        <View style={[estilos.rodape, { paddingBottom: Math.max(margens.bottom, 34) }]}>
          <Botao titulo="Sair" onPress={sair} />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA, alignSelf: 'center', paddingHorizontal: 24 },
  cabecalho: { minHeight: 52, justifyContent: 'center', alignSelf: 'flex-start' },
  nome: { fontFamily: fontes.titulo, fontSize: 24, lineHeight: 27, color: cores.texto },
  trocar: { fontFamily: fontes.textoForte, fontSize: 14, lineHeight: 20, color: '#0B4A94' },
  resumo: { marginTop: 20, fontFamily: fontes.textoForte, fontSize: 16, color: cores.texto },
  rodape: { marginTop: 'auto' },
});
