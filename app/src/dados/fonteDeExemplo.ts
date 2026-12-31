import { CredenciaisInvalidasError, SessaoInvalidaError, type FonteDeDados } from './fonteDeDados';
import type { CasaResumo, Pessoa, Sessao } from './tipos';

const casaDoCondominio: CasaResumo = {
  id: 'condominio',
  nome: 'Casa do condomínio',
  perfil: 'dono',
  maquete: 'cidade',
  nivelAgua: 78,
  alerta: null,
};

const casaDaPraia: CasaResumo = {
  id: 'praia',
  nome: 'Casa da praia',
  perfil: 'dono',
  maquete: 'praia',
  nivelAgua: 22,
  alerta: 'nao-esta-enchendo',
};

type UsuarioDeExemplo = { pessoa: Pessoa; casas: CasaResumo[] };

const usuarios = new Map<string, UsuarioDeExemplo>([
  ['dono', { pessoa: { nome: 'Dono de exemplo', admin: false }, casas: [casaDoCondominio, casaDaPraia] }],
  ['morador', { pessoa: { nome: 'Morador de exemplo', admin: false }, casas: [{ ...casaDoCondominio, perfil: 'morador' }] }],
  ['admin', { pessoa: { nome: 'Admin de exemplo', admin: true }, casas: [casaDoCondominio, casaDaPraia] }],
]);

const PREFIXO_TOKEN = 'exemplo-';

/** Dados fictícios em memória. Aceita qualquer senha preenchida: não há autenticação de verdade aqui. */
export class FonteDeExemplo implements FonteDeDados {
  readonly dicaDeAcesso = 'Versão de teste: entre como dono, morador ou admin. Digite qualquer senha, menos uma sua de verdade.';

  constructor(private readonly atrasoMs = 500) {}

  async entrar(usuario: string, senha: string): Promise<Sessao> {
    await this.esperar();
    const login = usuario.trim().toLowerCase();
    const encontrado = usuarios.get(login);

    if (!encontrado || !senha) {
      throw new CredenciaisInvalidasError();
    }

    return { token: PREFIXO_TOKEN + login, pessoa: encontrado.pessoa };
  }

  async retomarSessao(token: string): Promise<Sessao> {
    await this.esperar();

    return { token, pessoa: this.buscarPorToken(token).pessoa };
  }

  async listarCasas(token: string): Promise<CasaResumo[]> {
    await this.esperar();

    return this.buscarPorToken(token).casas;
  }

  private buscarPorToken(token: string): UsuarioDeExemplo {
    const encontrado = token.startsWith(PREFIXO_TOKEN) ? usuarios.get(token.slice(PREFIXO_TOKEN.length)) : undefined;

    if (!encontrado) {
      throw new SessaoInvalidaError();
    }

    return encontrado;
  }

  /** Imita a demora da rede, para as telas mostrarem o carregamento. */
  private async esperar(): Promise<void> {
    if (this.atrasoMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, this.atrasoMs));
    }
  }
}
