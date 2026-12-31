import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCasas } from '@/casas/CasasContext';
import { resumoDaSituacao, situacaoDaCasa } from '@/casas/situacaoDaCasa';
import { Animado } from '@/componentes/Animado';
import { TelaDeEspera } from '@/componentes/TelaDeEspera';
import type { CasaResumo, Maquete } from '@/dados/tipos';
import { cores, fontes, fundos, LARGURA_MAXIMA } from '@/tema';

import cidade from '@imagens/cidade.webp';
import nuvem from '@imagens/nuvem.webp';
import praia from '@imagens/praia.webp';
import sino from '@imagens/sino.webp';

const maquetes: Record<Maquete, number> = { cidade, praia };

export default function SelecaoDeCasa() {
  const router = useRouter();
  const margens = useSafeAreaInsets();
  const { estado, recarregar } = useCasas();

  if (estado.situacao !== 'pronto') {
    return <TelaDeEspera erro={estado.situacao === 'erro'} onTentarDeNovo={recarregar} />;
  }

  const { casas } = estado;
  const corDaCasa = (casa: CasaResumo | undefined) => fundos[casa ? situacaoDaCasa(casa) : 'certo'];

  return (
    <ScrollView
      bounces={false}
      style={{ backgroundColor: corDaCasa(casas.at(-1)) }}
      contentContainerStyle={estilos.conteudo}
    >
      <View style={[estilos.faixa, { backgroundColor: fundos.certo }]}>
        <View style={[estilos.cabecalho, { paddingTop: Math.max(margens.top, 24) + 14 }]}>
          <Text accessibilityRole="header" style={estilos.titulo}>
            Qual casa você quer ver?
          </Text>
          <Animado movimento="passar" duracao="16s" style={estilos.nuvem}>
            <Image source={nuvem} style={estilos.preencher} />
          </Animado>
        </View>
      </View>
      {casas.map((casa, indice) => (
        <CartaoDaCasa
          key={casa.id}
          casa={casa}
          fundoAcima={corDaCasa(casas[indice - 1])}
          margemInferior={indice === casas.length - 1 ? margens.bottom : 0}
          onPress={() => router.navigate({ pathname: '/casas/[casaId]', params: { casaId: casa.id } })}
        />
      ))}
    </ScrollView>
  );
}

type PropsDoCartao = { casa: CasaResumo; fundoAcima: string; margemInferior: number; onPress: () => void };

function CartaoDaCasa({ casa, fundoAcima, margemInferior, onPress }: PropsDoCartao) {
  const situacao = situacaoDaCasa(casa);
  const resumo = resumoDaSituacao(casa);

  return (
    <View style={[estilos.faixa, estilos.faixaDaCasa, { backgroundColor: fundoAcima }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${casa.nome}. ${resumo}`}
        onPress={onPress}
        style={({ pressed }) => [estilos.cartao, { backgroundColor: fundos[situacao] }, pressed && estilos.pressionado]}
      >
        <View style={[estilos.miolo, { paddingBottom: 20 + margemInferior }]}>
          <Animado movimento="flutuar" style={estilos.maquete}>
            <Image source={maquetes[casa.maquete]} contentFit="contain" style={estilos.preencher} />
          </Animado>
          {situacao !== 'certo' && (
            <Animado movimento="tocar" style={estilos.sino}>
              <Image source={sino} style={estilos.preencher} />
            </Animado>
          )}
          <View style={estilos.legenda}>
            <Text style={estilos.nome}>{casa.nome}</Text>
            <Text style={[estilos.resumo, situacao === 'alerta' && estilos.resumoAlerta]}>{resumo}</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  conteudo: { flexGrow: 1 },
  preencher: { width: '100%', height: '100%' },
  faixa: { width: '100%' },
  faixaDaCasa: { flexGrow: 1 },
  cabecalho: { width: '100%', maxWidth: LARGURA_MAXIMA, alignSelf: 'center', paddingHorizontal: 24 },
  titulo: {
    maxWidth: 230,
    fontFamily: fontes.titulo,
    fontSize: 34,
    lineHeight: 36,
    letterSpacing: -0.34,
    color: cores.texto,
  },
  nuvem: { position: 'absolute', right: 26, bottom: 18, width: 92, height: 41 },
  cartao: { flexGrow: 1, borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  pressionado: { opacity: 0.85 },
  miolo: { flexGrow: 1, width: '100%', maxWidth: LARGURA_MAXIMA, alignSelf: 'center', justifyContent: 'flex-end' },
  maquete: { width: '90%', aspectRatio: 1000 / 880, alignSelf: 'center', marginTop: -10 },
  sino: { position: 'absolute', left: 6, top: 6, width: 92, height: 92 },
  legenda: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, paddingHorizontal: 24 },
  nome: { flexShrink: 1, fontFamily: fontes.titulo, fontSize: 23, lineHeight: 26, color: cores.texto },
  resumo: { fontFamily: fontes.textoForte, fontSize: 15, lineHeight: 21, color: cores.texto },
  resumoAlerta: { fontFamily: fontes.textoNegrito, color: cores.textoAlerta },
});
