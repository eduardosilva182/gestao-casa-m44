import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { Figtree_700Bold } from '@expo-google-fonts/figtree/700Bold';
import { Gabarito_700Bold } from '@expo-google-fonts/gabarito/700Bold';
import { Gabarito_800ExtraBold } from '@expo-google-fonts/gabarito/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { CasasProvider } from '@/casas/CasasContext';
import { SessaoProvider, useSessao } from '@/sessao/SessaoContext';
import { fundos } from '@/tema';

void SplashScreen.preventAutoHideAsync();

export default function LayoutRaiz() {
  return (
    <SessaoProvider>
      <CasasProvider>
        <Navegacao />
      </CasasProvider>
    </SessaoProvider>
  );
}

function Navegacao() {
  const { carregando, sessao } = useSessao();
  const [fontesCarregadas, erroNasFontes] = useFonts({
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Gabarito_700Bold,
    Gabarito_800ExtraBold,
  });
  const pronto = !carregando && (fontesCarregadas || erroNasFontes !== null);

  useEffect(() => {
    if (pronto) {
      void SplashScreen.hideAsync();
    }
  }, [pronto]);

  if (!pronto) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: fundos.certo } }}>
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Protected guard={sessao === null} redirectTo="index">
          <Stack.Screen name="entrar" options={{ title: 'Entrar', animation: 'none' }} />
        </Stack.Protected>
        <Stack.Protected guard={sessao !== null} redirectTo="entrar">
          <Stack.Screen name="casas/index" options={{ title: 'Suas casas', animation: 'fade' }} />
          <Stack.Screen name="casas/[casaId]" options={{ title: 'Casa' }} />
        </Stack.Protected>
      </Stack>
    </>
  );
}
