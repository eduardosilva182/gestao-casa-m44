import { Image } from 'expo-image';
import { useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View, type TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Animado } from '@/componentes/Animado';
import { Botao } from '@/componentes/Botao';
import { CampoTexto } from '@/componentes/CampoTexto';
import { fonteDeDados } from '@/dados';
import { CredenciaisInvalidasError } from '@/dados/fonteDeDados';
import { useSessao } from '@/sessao/SessaoContext';
import { cores, fontes, fundos, LARGURA_MAXIMA } from '@/tema';

import cidade from '@imagens/cidade.webp';
import nuvem from '@imagens/nuvem.webp';

type Aviso = { tipo: 'erro' | 'ajuda'; texto: string };

export default function Entrar() {
  const { entrar } = useSessao();
  const margens = useSafeAreaInsets();
  const campoSenha = useRef<ComponentRef<typeof TextInput>>(null);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState<Aviso | null>(null);

  async function enviar() {
    if (enviando) {
      return;
    }

    if (!usuario.trim() || !senha) {
      setAviso({ tipo: 'erro', texto: 'Preencha o usuário e a senha.' });
      return;
    }

    setAviso(null);
    setEnviando(true);

    try {
      await entrar(usuario, senha);
    } catch (erro) {
      const texto =
        erro instanceof CredenciaisInvalidasError
          ? 'Usuário ou senha incorretos.'
          : 'Não deu para entrar agora. Confira sua internet e tente de novo.';
      setAviso({ tipo: 'erro', texto });
      setEnviando(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={estilos.tela}>
      <ScrollView bounces={false} keyboardShouldPersistTaps="handled" contentContainerStyle={estilos.conteudo}>
        <View style={estilos.cena}>
          <Animado movimento="passar" style={[estilos.nuvemGrande, { top: margens.top + 27 }]}>
            <Image source={nuvem} style={estilos.preencher} />
          </Animado>
          <Animado movimento="passar" duracao="19s" style={[estilos.nuvemPequena, { top: margens.top + 75 }]}>
            <Image source={nuvem} style={estilos.preencher} />
          </Animado>
          <Animado movimento="flutuar" style={[estilos.casa, { top: margens.top + 15 }]}>
            <Image
              source={cidade}
              accessibilityLabel="Maquete 3D de uma casa com placas solares, piscina e caixa d'água"
              contentFit="contain"
              contentPosition="bottom"
              style={estilos.preencher}
            />
          </Animado>
        </View>

        <View style={[estilos.painel, { paddingBottom: Math.max(margens.bottom, 34) }]}>
          <Text accessibilityRole="header" style={estilos.titulo}>
            Entre na sua casa
          </Text>
          {fonteDeDados.dicaDeAcesso && <Text style={estilos.dica}>{fonteDeDados.dicaDeAcesso}</Text>}
          <CampoTexto
            rotulo="Usuário"
            value={usuario}
            onChangeText={setUsuario}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="username"
            textContentType="username"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => campoSenha.current?.focus()}
          />
          <CampoTexto
            ref={campoSenha}
            rotulo="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="go"
            onSubmitEditing={enviar}
          />
          {aviso && (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={[estilos.aviso, aviso.tipo === 'erro' && estilos.avisoErro]}
            >
              {aviso.texto}
            </Text>
          )}
          <View style={estilos.botao}>
            <Botao titulo="Entrar" carregando={enviando} onPress={enviar} />
          </View>
          <View style={estilos.rodape}>
            <Text style={estilos.convite}>Novo aqui? O dono da casa envia o convite.</Text>
            <Pressable
              accessibilityRole="button"
              hitSlop={8}
              style={estilos.esqueci}
              onPress={() =>
                setAviso({ tipo: 'ajuda', texto: 'Peça um link novo ao dono da casa ou a quem instalou o sensor.' })
              }
            >
              <Text style={estilos.textoEsqueci}>Esqueci a senha</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: fundos.certo },
  conteudo: { flexGrow: 1, width: '100%', maxWidth: LARGURA_MAXIMA, alignSelf: 'center' },
  cena: { flex: 1, minHeight: 240 },
  preencher: { width: '100%', height: '100%' },
  nuvemGrande: { position: 'absolute', left: '6%', width: 132, height: 59 },
  nuvemPequena: { position: 'absolute', left: '67%', width: 82, height: 36 },
  // A maquete passa um pouco por trás do painel branco.
  casa: { position: 'absolute', left: '-6.4%', right: '-6.4%', bottom: -38 },
  painel: {
    gap: 18,
    paddingTop: 32,
    paddingHorizontal: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: cores.branco,
  },
  titulo: { fontFamily: fontes.titulo, fontSize: 34, lineHeight: 36, letterSpacing: -0.34, color: cores.texto },
  dica: { marginTop: -8, fontFamily: fontes.texto, fontSize: 14, lineHeight: 20, color: cores.textoSuave },
  aviso: { fontFamily: fontes.textoForte, fontSize: 15, lineHeight: 20, color: cores.texto },
  avisoErro: { color: cores.erro },
  botao: { marginTop: 4 },
  rodape: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 4 },
  convite: { flex: 1, fontFamily: fontes.texto, fontSize: 14, lineHeight: 20, color: cores.textoSuave },
  esqueci: { paddingVertical: 12 },
  textoEsqueci: { fontFamily: fontes.textoForte, fontSize: 14, textDecorationLine: 'underline', color: cores.link },
});
