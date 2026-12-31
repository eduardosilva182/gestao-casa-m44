// O Reanimated 4.7 não carrega no Jest. O movimento é só decorativo, então os testes usam o conteúdo parado.
jest.mock('@/componentes/Animado', () => ({ Animado: ({ children }) => children }));
