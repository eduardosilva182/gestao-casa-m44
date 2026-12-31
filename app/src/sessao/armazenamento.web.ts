/** O cofre do celular não existe no navegador, então a web usa o localStorage. */
export const armazenamento = {
  ler: async (chave: string): Promise<string | null> => window.localStorage.getItem(chave),
  gravar: async (chave: string, valor: string): Promise<void> => window.localStorage.setItem(chave, valor),
  apagar: async (chave: string): Promise<void> => window.localStorage.removeItem(chave),
};
