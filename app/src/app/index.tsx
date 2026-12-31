import { Redirect } from 'expo-router';

import { useCasas } from '@/casas/CasasContext';
import { casaInicial } from '@/casas/situacaoDaCasa';
import { TelaDeEspera } from '@/componentes/TelaDeEspera';
import { useSessao } from '@/sessao/SessaoContext';

/** Porta de entrada: decide entre login, seleção de casa e a última casa usada. */
export default function Inicio() {
  const { sessao } = useSessao();
  const { estado, recarregar } = useCasas();

  if (!sessao) {
    return <Redirect href="/entrar" />;
  }

  if (estado.situacao !== 'pronto') {
    return <TelaDeEspera erro={estado.situacao === 'erro'} onTentarDeNovo={recarregar} />;
  }

  const casa = casaInicial(estado.casas, estado.ultimaCasaId);

  return casa ? <Redirect href={{ pathname: '/casas/[casaId]', params: { casaId: casa.id } }} /> : <Redirect href="/casas" />;
}
