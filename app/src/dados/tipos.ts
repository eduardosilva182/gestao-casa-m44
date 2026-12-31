export type Perfil = 'dono' | 'morador';

export type TipoAlerta = 'nivel-baixo' | 'nao-esta-enchendo' | 'sensor-sem-leitura';

/** Miniatura 3D que representa a casa na tela de seleção. */
export type Maquete = 'cidade' | 'praia';

export type Pessoa = {
  nome: string;
  admin: boolean;
};

export type Sessao = {
  token: string;
  pessoa: Pessoa;
};

export type CasaResumo = {
  id: string;
  nome: string;
  perfil: Perfil;
  maquete: Maquete;
  /** Percentual da última leitura, ou null se nunca houve leitura. */
  nivelAgua: number | null;
  alerta: TipoAlerta | null;
};
