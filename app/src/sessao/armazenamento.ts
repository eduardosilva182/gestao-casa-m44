import * as SecureStore from 'expo-secure-store';

/** Guarda pequenos valores no cofre do celular (Keychain no iOS, Keystore no Android). */
export const armazenamento = {
  ler: (chave: string): Promise<string | null> => SecureStore.getItemAsync(chave),
  gravar: (chave: string, valor: string): Promise<void> => SecureStore.setItemAsync(chave, valor),
  apagar: (chave: string): Promise<void> => SecureStore.deleteItemAsync(chave),
};
