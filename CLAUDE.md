# Sistema de gestão da casa

Aplicativo por assinatura para o dono gerir a própria casa, começando por caixa d'água e energia solar.

## Antes de mexer no código

- Leia `docs/especificacao.md`. É a fonte das decisões de produto, regras de alerta, perfis e arquitetura.
- Itens em "Pendências" ainda não foram decididos. Pergunte antes de assumir.
- O que está em "Roadmap do MVP2" fica fora do escopo atual.

## Stack

- Backend: Java com Spring Boot, PostgreSQL, em nuvem
- Aplicativo: React Native com Expo (iOS, Android e web)
- Sensor: ESP32, enviando a distância crua por HTTPS; o cálculo do nível fica na API

## Referências

- `docs/guia-instalacao-admin.md`: conteúdo do guia que só o perfil admin vê no aplicativo
- `design/captura-*.png`: como as telas devem ficar
- `design/telas/`: marcação das telas, só como referência de medidas, cores e textos; não abre sozinha no navegador
- `design/imagens/`: objetos 3D já prontos; `caixa-ok` (78%) e `caixa-low` (22%) são animadas
- `design/fonte-3d/`: scripts do Blender (`pip install bpy`) que geram as imagens; `python caixa.py <nivel> <prefixo> <quadros> <largura> <altura> <amostras>`

## Regras

- Projeto Java segue as skills `java-spring-conventions` e `java-spring-conventions-tests`, quando disponíveis.
- Nenhuma senha, chave ou token no repositório. O login do SunWEG fica em segredo de ambiente.
- A API valida o acesso à casa em toda chamada.
