# Aplicativo

React Native com Expo, para iOS, Android e web. Por enquanto usa dados de exemplo, sem servidor.

## Rodar

```bash
npm install
```

```bash
npm start
```

No terminal, `w` abre no navegador. No celular, leia o QR code com o aplicativo Expo Go.

## Usuários de exemplo

Qualquer senha preenchida é aceita.

| Usuário | O que mostra |
| --- | --- |
| `dono` | Duas casas, uma delas com alerta |
| `morador` | Uma casa só, que abre direto |
| `admin` | As duas casas, com perfil de administrador |

## Organização

- `src/app/`: telas e rotas
- `src/componentes/`: peças visuais reaproveitadas
- `src/dados/`: contrato com o servidor (`fonteDeDados.ts`) e a versão de exemplo. A troca pela API acontece só em `src/dados/index.ts`
- `src/sessao/` e `src/casas/`: sessão da pessoa e casas dela

## Verificar

```bash
npm run typecheck && npm run lint && npm test
```
