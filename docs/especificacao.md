# Sistema de gestão da casa: especificação do MVP

31 de dez. de 2026 · @Eduardo Ferreira e Silva

## Visão

Um aplicativo único para o dono gerir tudo o que toca a casa, começando por água e energia solar. Hoje ninguém vê o nível da própria caixa d’água, e os dados das placas ficam em aplicativos isolados e ruins.

- **Público:** classe média alta que mora em casa, principalmente em condomínio fechado.
- **Modelo:** assinatura mensal por casa, com um usuário para cada pessoa.
- **Entrega:** kit de sensor completo, vendido já instalado.
- **Diferencial:** dados centralizados, com design melhor e mais intuitivo que o dos aplicativos dos fornecedores.

### Cobrança

O cliente paga uma taxa de instalação e uma mensalidade por casa. Os valores são iniciais e podem ser reajustados.

| Plano | Instalação | Mensalidade |
| --- | --- | --- |
| Avulso | R$ 490 | R$ 24,90 |
| Fidelidade de 12 meses | R$ 390 | R$ 19,90 |

## Escopo

O piloto roda na casa do Edu e precisa ser simples, barato e rápido, sem desenhar para escala.

| Etapa | O que entra |
| --- | --- |
| Piloto | Caixa d’água, login, seleção de casa, home, três alertas e convites |
| MVP | Piloto + geração solar, começando por inversores WEG |
| MVP2 | Gestão de manutenção da casa e detecção de vazamento |

## Acesso e perfis

O cadastro é fechado: ninguém cria conta sem convite.

1. O admin cadastra a casa e vincula o sensor durante a instalação.
2. O dono recebe um convite e cria o próprio usuário.
3. O dono convida outras pessoas, sempre e somente para a própria casa.

| Perfil | Pode fazer |
| --- | --- |
| Admin (Edu) | Cadastrar casas, vincular sensores, convidar donos e ver o guia de instalação |
| Dono | Ver tudo da casa, ajustar limites de alerta, convidar e remover pessoas |
| Morador | Ver o status da casa e ajustar as próprias notificações |

Uma pessoa pode ter várias casas, com um perfil diferente em cada uma. Cada casa tem a sua assinatura.

O backend valida o acesso à casa em toda chamada. Esconder a opção no aplicativo não basta.

## Telas

O aplicativo é mobile first, para iOS e Android, com versão web.

### Direção visual

O aplicativo precisa parecer vivo, como se as coisas estivessem acontecendo na casa naquele momento.

- **Tudo em 3D:** objetos e ícones são modelos 3D. Não há ícones 2D simples.
- **Água em movimento:** na home, a água da caixa se mexe de leve o tempo todo, no nível da última leitura.
- **Casa em 3D:** cada casa aparece como uma maquete na tela de seleção.
- **Movimento com sentido:** a animação mostra o estado da casa. Sem leitura do sensor, a água para e perde a cor.
- **Acessibilidade:** quem ativou a redução de movimento no celular vê os mesmos objetos parados.

A primeira versão das telas está em [Telas do app de gestão da casa](https://claude.ai/artifact/LCXiLFTFshwBA2Hj3y5vYK). Nela, a cor do fundo também indica o estado: azul quando está tudo certo, laranja quando há alerta e cinza quando o sensor está sem leitura.

### Login

Usuário e senha. A sessão fica salva no celular e reabre com Face ID ou digital.

### Seleção de casa

- Aparece depois do login, só para quem tem mais de uma casa.
- Lista o nome de cada casa e sinaliza as que têm alerta crítico.
- Nas próximas aberturas, o aplicativo vai direto para a última casa usada.
- A troca de casa é feita tocando no nome dela, no cabeçalho da home.

### Home

1. **Alertas críticos:** ficam no topo e só aparecem quando existem. Sem alerta, a tela mostra “tudo certo com a casa”.
2. **Caixa d’água:** desenho da caixa com o nível, porcentagem, litros e hora da última leitura. A cor muda conforme o nível.
3. **Geração solar:** potência atual e total do dia. O espaço fica reservado até a integração existir.

Sem sinal do sensor, o bloco fica cinza com a hora da última leitura. Um número antigo nunca aparece como atual.

A tela se atualiza sozinha enquanto está aberta e também ao puxar para baixo. Tocar em um bloco abre o histórico.

### Guia de instalação (só admin)

O passo a passo de cada instalação e as perguntas frequentes ficam no aplicativo, visíveis somente no perfil de administrador. O conteúdo está no [Guia de instalação do administrador](https://claude.ai/artifact/DJjKMBchTmYJhxGYpJygg1). Dono e morador não veem essa área, e a API também bloqueia o acesso deles.

## Alertas

O piloto tem três alertas, com regras no backend. Os números são pontos de partida, para calibrar na casa piloto.

| Alerta | Regra inicial |
| --- | --- |
| Nível baixo | Abaixo de 30%, ajustável pelo dono |
| Caixa não está enchendo | Abaixo de 80% e sem subir há 2 horas |
| Sensor sem leitura | 30 minutos sem receber dado |

A segunda regra supõe caixa abastecida direto da rua por boia, como na casa piloto. Casas com cisterna e bomba vão exigir outra regra.

As notificações chegam de todas as casas da pessoa, não só da selecionada. Cada uma traz o nome da casa e abre direto nela.

### Texto do alerta de sensor sem leitura

O aviso explica primeiro o caso comum: pode ser queda de internet ou de energia, e o sensor volta sozinho.

A opção “Reconectar sensor” aparece separada, com a condição bem clara: **use somente se você trocou a senha ou a rede Wi-Fi da casa**. O cliente não deve reconfigurar o sensor por uma simples queda de internet.

## Sensor da caixa d’água

O ESP32 só lê a distância até a água e envia o valor cru. Todo o cálculo fica na API, para mudar a lógica sem regravar a placa.

### Hardware

- **Sensor ultrassônico JSN-SR04T:** a sonda vai em um furo na tampa, apontada para baixo, sem tocar na água.
- **ESP32 DevKit V1:** fica com a placa do sensor em uma caixa vedada, perto da tomada.
- **Alimentação:** carregador USB de 5 V ligado ao ESP32, que alimenta o sensor.
- **Resistores de 1k e 2k:** reduzem o sinal de 5 V do sensor para os 3,3 V que o ESP32 aceita.

⚠️ O sensor não mede bem de perto. As lojas informam mínimo de [20 cm](https://www.acheicomponentes.com.br/sensor/sensor-ultrassonico-jsn-sr04t-a-prova-d-agua) ou [25 cm](https://www.raisa.com.br/sensor-ultrassonico-de-distancia-a-prova-de-agua-jsn-sr04t). Se a folga entre a tampa e a água cheia for menor, a sonda precisa subir com um pedaço de cano.

### Cálculo do nível

Na instalação, o admin registra a distância com a caixa vazia, a distância com ela cheia e o volume em litros.

- Nível (%) = (distância vazia − distância lida) ÷ (distância vazia − distância cheia) × 100, limitado entre 0 e 100.
- Litros = nível × volume. O valor é aproximado, porque muitas caixas são mais estreitas no fundo.

### Conexão Wi-Fi

1. Sem Wi-Fi configurado, o ESP32 cria uma rede temporária própria, protegida por uma senha impressa no kit.
2. O instalador conecta o celular nela, escolhe o Wi-Fi da casa e digita a senha.
3. O ESP32 guarda os dados, reinicia e entra na rede da casa. A rede temporária some.
4. Se ficar alguns minutos sem conexão, ele reabre a rede temporária e **continua tentando o Wi-Fi antigo**. Se a rede voltar, reconecta sozinho.
5. Se o cliente trocou a senha ou a rede, ele mesmo refaz os passos 2 e 3, com o passo a passo no aplicativo.

Nenhuma senha do Wi-Fi do cliente fica gravada no código. A senha da rede temporária é única por kit e impede que um vizinho reconfigure o sensor quando essa rede reabrir.

### Identidade

Cada ESP32 sai com um código e uma chave únicos. O admin vincula o código à casa, e a API só aceita leituras com a chave correta.

## Arquitetura

O ESP32 envia uma leitura a cada 5 minutos por REST. A API na nuvem grava, calcula o nível, avalia os alertas e atende o aplicativo.

| Parte | Tecnologia |
| --- | --- |
| Sensor | ESP32, com envio por HTTPS |
| Backend | Java com Spring Boot, em nuvem |
| Banco | PostgreSQL |
| Aplicativo | React Native com Expo (iOS, Android e web) |

### Modelo de dados

| Entidade | Conteúdo principal |
| --- | --- |
| Pessoa | Nome, login, senha com hash, preferências de notificação |
| Casa | Nome |
| Vínculo | Pessoa, casa e perfil naquela casa |
| Convite | Casa, destinatário, perfil e validade |
| Assinatura | Casa, plano, início, fim da fidelidade e situação |
| Sensor | Código, chave, tipo, casa, calibração e limites de alerta |
| Leitura | Sensor, distância crua e data e hora |
| Alerta | Casa, sensor, tipo, início e fim |

Todas as leituras ficam guardadas desde o primeiro dia. Esse histórico vai calibrar os alertas atuais e a detecção de vazamento do MVP2.

### Rotas iniciais

| Rota | Uso |
| --- | --- |
| `POST /v1/leituras` | Sensor envia a distância, autenticado pela chave |
| `POST /v1/login` | Entrada no aplicativo |
| `GET /v1/casas` | Casas da pessoa, para a tela de seleção |
| `GET /v1/casas/{id}/resumo` | Dados da home |
| `GET /v1/casas/{id}/sensores/{sensorId}/leituras` | Histórico |
| `POST /v1/casas/{id}/convites` | Dono convida uma pessoa |
| `POST /v1/admin/casas` | Admin cadastra uma casa |
| `POST /v1/admin/casas/{id}/sensores` | Admin vincula um sensor |

A casa vai em cada chamada, então o servidor não guarda qual está selecionada.

### Fonte solar

Cada cliente pode ter uma marca diferente de inversor. O backend terá uma interface única de fonte solar, com um adaptador por marca, e o aplicativo recebe sempre o mesmo formato. O primeiro adaptador será o da WEG, marca da casa piloto.

### Solar no piloto

O piloto lê a nuvem SunWEG com o login do próprio Edu, sem hardware novo.

- Um job no Spring busca a geração a cada 5 minutos e grava no banco.
- O aplicativo lê sempre do banco próprio. Se a WEG sair do ar, o histórico continua disponível.
- O login fica em segredo de ambiente na nuvem, nunca no repositório.
- A API usada pelo SunWEG é [privada e pode mudar sem aviso](https://github.com/ojaump/SunWEG-Integration). Ela serve para o piloto, não para clientes.

### Solar em produção, clientes WEG

**Regra: o sistema não guarda login nem senha do cliente na WEG.** Os caminhos abaixo estão em ordem de preferência.

1. **Chave de API do WEG Solar Portal.** O cliente cria uma chave em “Gestão de API” e [escolhe quais usinas ela enxerga](https://github.com/ajcorrea/ha-weg-solar-portal). Falta confirmar se as usinas do SunWEG aparecem nesse portal e se qualquer cliente pode criar a chave.
2. **Acesso oficial de integrador.** Depende de contato e acordo com a WEG.
3. **Leitura local no inversor.** Um ESP32 extra no kit lê o inversor pela porta de comunicação, sem passar pela nuvem. Depende do modelo: o [SIW200G](https://static.weg.net/medias/downloadcenter/h49/h7f/WEG-SIW200G-user-manual-pt.pdf) tem RS485 e o [SIW610](https://static.weg.net/medias/downloadcenter/h55/h7e/WEG-SIW610-user-manual-10011407268-pt.pdf) tem Modbus RTU. Aumenta o custo do kit e exige profissional habilitado e consulta à garantia.

A chave de API também é um segredo. Ela fica cifrada no banco, vinculada à casa, e o cliente pode trocá-la sem mudar a senha dele.

### Solar em outras marcas

A estratégia será definida marca a marca, com a mesma regra de não guardar a senha do cliente. Enquanto a marca não tiver adaptador, o cliente usa só o monitoramento da água.

## Pendências

A integração solar é o maior risco do MVP, porque depende do que cada fabricante de inversor libera. Nenhum dos itens abaixo impede começar o piloto da água.

### A definir

- [ ] Solar: testar se a usina do Edu aparece no WEG Solar Portal e se a conta dele cria chave de API
- [ ] Solar: consultar a WEG sobre acesso de integrador e uso comercial da API
- [ ] Modelo do inversor da casa piloto
- [ ] Medidas da caixa piloto: volume, altura e folga entre a tampa e a água cheia
- [ ] Provedor de nuvem
- [ ] Meio de pagamento da taxa e da mensalidade
- [ ] Nome do produto

### Propostas a confirmar

- [ ] PostgreSQL como banco
- [ ] Leitura a cada 5 minutos e os limites da tabela de alertas
- [ ] Código e chave únicos por sensor
- [ ] Modelo de dados e rotas iniciais

## Roadmap do MVP2

O MVP2 traz dois módulos, descritos aqui só em linhas gerais. O detalhamento fica para depois do MVP.

### Gestão de manutenção da casa

O controle que o Edu já mantém no Notion pessoal serve de referência para as funcionalidades.

- **Itens da casa:** o cliente cadastra o que precisa de manutenção e a recorrência desejada.
- **Histórico:** registro de cada manutenção feita e de cada visita recebida.
- **Fornecedores:** cadastro dos prestadores, vinculados aos itens que cada um resolve.
- **Manutenção própria:** o morador também pode ser o fornecedor de um item que ele mesmo cuida.
- **Notificações:** aviso quando a data está próxima e quando a manutenção está atrasada.

### Detecção de vazamento

Um sensor de fluxo no cano de entrada identifica consumo estranho. O ultrassônico sozinho não basta, porque a boia repõe a água e esconde vazamentos pequenos. Até lá, o produto não deve ser vendido como detector de vazamento.
