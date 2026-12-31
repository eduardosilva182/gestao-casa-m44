import { createContext, use, useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react';

import { fonteDeDados } from '@/dados';
import type { Sessao } from '@/dados/tipos';

import { armazenamento } from './armazenamento';

const CHAVE_TOKEN = 'sessao.token';
export const CHAVE_ULTIMA_CASA = 'casas.ultima';

type ContextoDaSessao = {
  /** Verdadeiro enquanto a sessão salva no aparelho ainda está sendo conferida. */
  carregando: boolean;
  sessao: Sessao | null;
  entrar: (usuario: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
};

const SessaoContext = createContext<ContextoDaSessao | null>(null);

export function SessaoProvider({ children }: PropsWithChildren) {
  const [carregando, setCarregando] = useState(true);
  const [sessao, setSessao] = useState<Sessao | null>(null);

  useEffect(() => {
    async function retomar() {
      try {
        const token = await armazenamento.ler(CHAVE_TOKEN);

        if (token) {
          setSessao(await fonteDeDados.retomarSessao(token));
        }
      } catch {
        // Sem sessão válida, o aplicativo abre na tela de login.
        setSessao(null);
      } finally {
        setCarregando(false);
      }
    }

    void retomar();
  }, []);

  const entrar = useCallback(async (usuario: string, senha: string) => {
    const nova = await fonteDeDados.entrar(usuario, senha);
    await armazenamento.gravar(CHAVE_TOKEN, nova.token);
    setSessao(nova);
  }, []);

  const sair = useCallback(async () => {
    await armazenamento.apagar(CHAVE_TOKEN);
    await armazenamento.apagar(CHAVE_ULTIMA_CASA);
    setSessao(null);
  }, []);

  const valor = useMemo(() => ({ carregando, sessao, entrar, sair }), [carregando, sessao, entrar, sair]);

  return <SessaoContext value={valor}>{children}</SessaoContext>;
}

export function useSessao(): ContextoDaSessao {
  const contexto = use(SessaoContext);

  if (!contexto) {
    throw new Error('useSessao precisa estar dentro de SessaoProvider');
  }

  return contexto;
}
