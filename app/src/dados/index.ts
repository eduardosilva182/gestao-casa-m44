import type { FonteDeDados } from './fonteDeDados';
import { FonteDeExemplo } from './fonteDeExemplo';

/** Único ponto de troca entre os dados de exemplo e a API. */
export const fonteDeDados: FonteDeDados = new FonteDeExemplo();
