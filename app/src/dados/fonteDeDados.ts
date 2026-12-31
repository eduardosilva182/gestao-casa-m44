import type { CasaResumo, Sessao } from './tipos';

/** Usuário ou senha incorretos. */
export class CredenciaisInvalidasError extends Error {}

/** A sessão expirou ou foi encerrada; é preciso entrar de novo. */
export class SessaoInvalidaError extends Error {}

/**
 * Tudo o que as telas pedem ao servidor passa por aqui.
 * Hoje a implementação é a de exemplo; a da API entra no lugar dela sem mudar as telas.
 */
export interface FonteDeDados {
  /** Orientação mostrada no login enquanto os dados são fictícios. A API não define este texto. */
  readonly dicaDeAcesso?: string;
  entrar(usuario: string, senha: string): Promise<Sessao>;
  retomarSessao(token: string): Promise<Sessao>;
  listarCasas(token: string): Promise<CasaResumo[]>;
}
