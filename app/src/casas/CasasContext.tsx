import { createContext, use, useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react';

import { fonteDeDados } from '@/dados';
import type { CasaResumo } from '@/dados/tipos';
import { armazenamento } from '@/sessao/armazenamento';
import { CHAVE_ULTIMA_CASA, useSessao } from '@/sessao/SessaoContext';

type EstadoDasCasas =
  | { situacao: 'carregando' }
  | { situacao: 'erro' }
  | { situacao: 'pronto'; casas: CasaResumo[]; ultimaCasaId: string | null };

type ContextoDasCasas = {
  estado: EstadoDasCasas;
  recarregar: () => void;
  /** Lembra a casa aberta, para o aplicativo voltar direto a ela na próxima abertura. */
  lembrarCasa: (casaId: string) => void;
};

const CasasContext = createContext<ContextoDasCasas | null>(null);

export function CasasProvider({ children }: PropsWithChildren) {
  const { sessao } = useSessao();

  // A chave descarta as casas da pessoa anterior quando a sessão muda.
  return (
    <CasasDaSessao key={sessao?.token ?? 'sem-sessao'} token={sessao?.token ?? null}>
      {children}
    </CasasDaSessao>
  );
}

function CasasDaSessao({ token, children }: PropsWithChildren<{ token: string | null }>) {
  const [estado, setEstado] = useState<EstadoDasCasas>({ situacao: 'carregando' });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (!token) {
      return;
    }

    let ativo = true;

    Promise.all([fonteDeDados.listarCasas(token), armazenamento.ler(CHAVE_ULTIMA_CASA)])
      .then(([casas, ultimaCasaId]) => ativo && setEstado({ situacao: 'pronto', casas, ultimaCasaId }))
      .catch(() => ativo && setEstado({ situacao: 'erro' }));

    return () => {
      ativo = false;
    };
  }, [token, tentativa]);

  const recarregar = useCallback(() => {
    setEstado({ situacao: 'carregando' });
    setTentativa((atual) => atual + 1);
  }, []);

  const lembrarCasa = useCallback((casaId: string) => {
    void armazenamento.gravar(CHAVE_ULTIMA_CASA, casaId);
  }, []);

  const valor = useMemo(() => ({ estado, recarregar, lembrarCasa }), [estado, recarregar, lembrarCasa]);

  return <CasasContext value={valor}>{children}</CasasContext>;
}

export function useCasas(): ContextoDasCasas {
  const contexto = use(CasasContext);

  if (!contexto) {
    throw new Error('useCasas precisa estar dentro de CasasProvider');
  }

  return contexto;
}
