import { fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';

import { fonteDeDados } from '@/dados';
import { SessaoInvalidaError } from '@/dados/fonteDeDados';

const mockCofre = new Map<string, string>();

jest.mock('expo-secure-store', () => ({
  getItemAsync: async (chave: string) => mockCofre.get(chave) ?? null,
  setItemAsync: async (chave: string, valor: string) => void mockCofre.set(chave, valor),
  deleteItemAsync: async (chave: string) => void mockCofre.delete(chave),
}));

jest.mock('@/dados', () => {
  const { FonteDeExemplo } = jest.requireActual('@/dados/fonteDeExemplo');

  return { fonteDeDados: new FonteDeExemplo(0) };
});

async function abrirApp(url = '/') {
  await renderRouter('./src/app', { initialUrl: url });
}

async function entrarComo(usuario: string, senha = 'qualquer') {
  await fireEvent.changeText(await screen.findByLabelText('Usuário'), usuario);
  await fireEvent.changeText(screen.getByLabelText('Senha'), senha);
  await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
}

beforeEach(() => mockCofre.clear());
afterEach(() => jest.restoreAllMocks());

it('leva quem tem mais de uma casa para a seleção', async () => {
  await abrirApp();
  await entrarComo('dono');

  expect(await screen.findByText('Qual casa você quer ver?')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Casa do condomínio. Tudo certo' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Casa da praia. Água em 22%' })).toBeTruthy();
});

it('abre direto a casa de quem só tem uma, sem opção de troca', async () => {
  await abrirApp();
  await entrarComo('morador');

  await waitFor(() => expect(screen).toHavePathname('/casas/condominio'));
  expect(screen.queryByText('Trocar de casa')).toBeNull();
});

it('recusa usuário desconhecido e campos vazios', async () => {
  await abrirApp();
  await entrarComo('', '');
  expect(await screen.findByText('Preencha o usuário e a senha.')).toBeTruthy();

  await entrarComo('estranho');
  expect(await screen.findByText('Usuário ou senha incorretos.')).toBeTruthy();
  expect(screen).toHavePathname('/entrar');
});

it('reabre na última casa usada com a sessão salva', async () => {
  mockCofre.set('sessao.token', 'exemplo-dono').set('casas.ultima', 'praia');
  await abrirApp();

  await waitFor(() => expect(screen).toHavePathname('/casas/praia'));
});

it('volta ao login e esquece a última casa ao sair', async () => {
  mockCofre.set('sessao.token', 'exemplo-dono').set('casas.ultima', 'praia');
  await abrirApp();
  await fireEvent.press(await screen.findByRole('button', { name: 'Sair' }));

  expect(await screen.findByText('Entre na sua casa')).toBeTruthy();
  expect(mockCofre.size).toBe(0);
});

it('não abre uma casa sem login', async () => {
  await abrirApp('/casas/praia');

  expect(await screen.findByText('Entre na sua casa')).toBeTruthy();
});

it('não abre uma casa que não é da pessoa', async () => {
  mockCofre.set('sessao.token', 'exemplo-morador');
  await abrirApp('/casas/praia');

  await waitFor(() => expect(screen).toHavePathname('/casas'));
});

it('pede login de novo quando a sessão salva não vale mais', async () => {
  mockCofre.set('sessao.token', 'exemplo-dono');
  jest.spyOn(fonteDeDados, 'retomarSessao').mockRejectedValue(new SessaoInvalidaError());
  await abrirApp();

  expect(await screen.findByText('Entre na sua casa')).toBeTruthy();
});

it('oferece nova tentativa quando as casas não carregam', async () => {
  mockCofre.set('sessao.token', 'exemplo-dono');
  jest.spyOn(fonteDeDados, 'listarCasas').mockRejectedValueOnce(new Error('sem rede'));
  await abrirApp();
  await fireEvent.press(await screen.findByRole('button', { name: 'Tentar de novo' }));

  expect(await screen.findByText('Qual casa você quer ver?')).toBeTruthy();
});
