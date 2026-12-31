# Guia de instalação do administrador

31 de dez. de 2026 · @Eduardo Ferreira e Silva

Cada cliente passa por sete etapas, da triagem à entrega. Esta é a primeira versão, a validar na casa piloto antes de usar com clientes.

## 1. Triagem

Confirme estes pontos antes de comprar qualquer peça. Fotos da caixa, da tampa e da tomada resolvem quase tudo à distância.

| O que confirmar | Por que importa |
| --- | --- |
| Quantas caixas, e se são interligadas | Caixas interligadas no mesmo nível usam um kit só; separadas, um kit cada |
| Volume em litros | É usado para mostrar os litros no aplicativo |
| Folga entre a tampa e a água cheia | Abaixo de 25 cm, a sonda precisa subir |
| Tomada a até 2 m da tampa | O cabo da sonda tem de [2 m](https://www.4hobby.com.br/produto/sensor-distancia-ultrassonico-jsn-sr04t-prova-dagua.html) a [2,5 m](https://www.raisa.com.br/sensor-ultrassonico-de-distancia-a-prova-de-agua-jsn-sr04t) |
| Sinal de Wi-Fi de 2,4 GHz perto da caixa | O ESP32 não conecta em redes de 5 GHz |
| Entrada de água: rua com boia ou cisterna com bomba | O alerta “não está enchendo” só foi pensado para boia |
| Acesso à caixa: escada, telhado ou laje | Define equipamento de segurança e se precisa de ajudante |

Se faltar tomada, o cliente precisa resolver com um eletricista antes da visita.

## 2. Compra

As peças de um kit custam de R$ 140 a R$ 245, mais até R$ 40 do carregador, sem frete e com preços de dezembro de 2026. Compre só depois da triagem aprovada.

| Peça | Qtd. | Faixa de preço |
| --- | --- | --- |
| Sensor JSN-SR04T, com sonda, cabo e placa | 1 | [R$ 60](https://www.bitmaker.com.br/sensor-distancia-ultrassonico-a-prova-dagua-jsn-sr04t) a R$ 85 |
| ESP32 DevKit V1 de 30 pinos, com pino soldado | 1 | [R$ 40](https://lista.mercadolivre.com.br/esp-32-devkitv1) a [R$ 70](https://www.usinainfo.com.br/esp32-611) |
| Caixa plástica vedada | 1 | R$ 25 a [R$ 45](https://www.pontofrio.com.br/rohdina-caixa-completa-branca-t-op-160x120x80mm-ip68/p/1571823957) |
| Fios jumper fêmea-fêmea | 1 jogo | R$ 10 a R$ 20 (estimativa) |
| Resistores de 1k e 2k | 1 de cada | R$ 5 a [R$ 25](https://lista.mercadolivre.com.br/ryndack) |
| Carregador USB de 5 V e cabo | 1 | até R$ 40 (estimativa) |

Faltam nessa conta os itens de fixação: prensa-cabo, silicone neutro, abraçadeiras, parafusos e etiqueta. Confira também se o cabo USB combina com a placa, que pode ser micro USB ou USB-C.

## 3. Bancada

O kit sai da bancada montado, gravado e testado. Na casa do cliente, resta fixar, conectar e calibrar.

1. Grave o firmware no ESP32, com o código, a chave e a senha da rede temporária deste kit. Os três são únicos.
2. Com tudo desligado, ligue a placa do sensor ao ESP32: 5V no 5V (VIN), GND no GND e Trig direto no pino definido no firmware.
3. Ligue o Echo ao resistor de 1k. A outra ponta dele vai ao pino do ESP32 e também ao resistor de 2k, que termina no GND.
4. Confira a ligação do Echo antes de energizar. Sem os resistores, os 5 V do sensor podem danificar o ESP32.
5. Monte as placas na caixa vedada, com os cabos saindo por prensa-cabo.
6. Cole a etiqueta com o código do sensor e a senha da rede temporária. A chave não vai na etiqueta.
7. Teste com um balde em três distâncias, por exemplo 30, 50 e 80 cm, e compare com a trena. Aceite até 2 cm de diferença.
8. Deixe o kit ligado por 24 horas e confira se as leituras chegaram a cada 5 minutos.

## 4. Cadastro

Faça o cadastro antes da visita, no perfil de administrador do aplicativo.

1. Cadastre a casa com o nome que o cliente vai ver.
2. Vincule o código do sensor a essa casa.
3. Informe o volume da caixa em litros.
4. Confira o nome e o contato do dono. O convite só é enviado no fim da instalação, com tudo funcionando.

## 5. Instalação física

> ⚠️ **Segurança:** não suba sozinho, nem com chuva, vento ou telhado molhado. A partir de 2 m de altura, siga as regras de trabalho em altura (NR-35), com cinto e ponto de ancoragem. Não mexa na rede elétrica: use só tomada pronta e em bom estado.

### O que levar

- Kit testado, carregador e cabo USB
- Furadeira e serra-copo do diâmetro da sonda, [cerca de 22 mm](https://www.4hobby.com.br/produto/sensor-distancia-ultrassonico-jsn-sr04t-prova-dagua.html)
- Trena, haste limpa para medir o fundo, pano limpo e luvas
- Silicone neutro, abraçadeiras, parafusos e pedaço de cano para subir a sonda
- Escada e equipamento de segurança
- Celular com o aplicativo no perfil de administrador

### Passo a passo

1. Fotografe a caixa, a tampa e a tomada antes de começar.
2. Retire a tampa e fure **longe da caixa**, para não cair plástico na água. Limpe as rebarbas.
3. Escolha um ponto do furo afastado da parede, da boia e da entrada de água, que atrapalham a leitura.
4. Encaixe a sonda apontada para baixo, na vertical. Se a folga até a água cheia for menor que 25 cm, suba a sonda com o cano.
5. Vede o furo com silicone neutro. Não pode sobrar fresta, por causa de sujeira e de mosquito.
6. Espere o silicone secar o tempo indicado na embalagem antes de recolocar a tampa.
7. Fixe a caixa vedada perto da tomada, protegida de sol e chuva.
8. Prenda o cabo com abraçadeiras, com folga suficiente para abrir a tampa na limpeza da caixa.
9. Recoloque a tampa, confira se ficou bem fechada e ligue o carregador na tomada.

## 6. Wi-Fi e calibração

### Conectar o sensor ao Wi-Fi

1. No celular, conecte na rede temporária do kit com a senha da etiqueta.
2. Na página que abrir, escolha a rede de 2,4 GHz da casa.
3. Peça para o próprio cliente digitar a senha. Não anote nem guarde a senha dele.
4. Espere o ESP32 reiniciar. A rede temporária some quando ele conecta.
5. Confira no aplicativo se a primeira leitura chegou.

### Calibrar o nível

1. **Distância vazia:** com a haste limpa, meça da face da sonda até o fundo da caixa.
2. **Distância cheia:** com a boia fechada, meça da face da sonda até a água.
3. Se a caixa não estiver cheia no dia, meça até o ponto em que a boia fecha e confira depois pelo histórico.
4. Registre as duas distâncias no cadastro do sensor.
5. Confira se a porcentagem no aplicativo combina com o que se vê na caixa.

## 7. Teste e entrega

A instalação só termina quando os quatro testes passam e o dono entra no aplicativo.

### Testes

1. **Leitura:** duas leituras seguidas, com até 2 cm de diferença da trena.
2. **Queda de energia:** tire o carregador da tomada, recoloque e veja se o sensor volta sozinho.
3. **Queda de Wi-Fi:** com autorização do cliente, reinicie o roteador e veja se o sensor reconecta sozinho.
4. **Alerta:** suba o limite de nível baixo acima do nível atual, confirme a notificação e volte o limite para 30%.

### Entrega ao cliente

1. Envie o convite e acompanhe o primeiro acesso do dono.
2. Mostre a home, os três alertas e como convidar a família.
3. Explique que, em queda de internet ou de energia, o sensor volta sozinho e não é preciso fazer nada.
4. Mostre “Reconectar sensor”, que serve somente para troca de senha ou de rede Wi-Fi, e onde fica a etiqueta com a senha.
5. Peça para não desligar o carregador e para avisar antes de trocar a caixa ou a tampa.
6. Esclareça que o produto não detecta vazamentos.

### O que registrar

- Data da instalação e código do sensor
- Volume, distância vazia e distância cheia
- Tipo de entrada de água: boia ou cisterna com bomba
- Fotos de antes e depois, com a posição da sonda e da caixa vedada
- Custo das peças e tempo gasto, para formar o preço da instalação

## Perguntas frequentes

### A rede temporária não aparece

Confira se o carregador está ligado e espere alguns minutos. Se o ESP32 já conectou em um Wi-Fi conhecido, a rede temporária não abre.

### O Wi-Fi da casa não aparece na lista

A rede pode ser só de 5 GHz ou o sinal pode estar fraco. Peça ao cliente para ativar a de 2,4 GHz ou instalar um repetidor perto da caixa.

### Conectou no Wi-Fi, mas a leitura não chega

Veja se a internet da casa funciona e se o código do sensor está vinculado à casa certa. Se estiver, confira se a chave gravada é a mesma do cadastro.

### A leitura pula ou fica travada

A sonda pode estar torta, perto demais da água ou captando a parede, a boia ou a entrada de água. Se ela estiver em um cano, teste um mais largo ou mais curto.

### A porcentagem não combina com a caixa

Meça de novo as distâncias vazia e cheia e corrija o cadastro. Não é preciso regravar o ESP32.

### O cliente tem cisterna com bomba

O nível, o alerta de nível baixo e o de sensor sem leitura funcionam. O alerta “não está enchendo” pode dar aviso falso, então combine com o cliente antes de instalar.

### O cliente trocou a senha ou o roteador

Ele mesmo resolve em “Reconectar sensor”, no aplicativo, com a senha da etiqueta. Oriente à distância antes de marcar uma visita.

### O sensor ficou sem leitura

Pergunte primeiro se houve queda de internet ou de energia, porque ele volta sozinho. Só então verifique troca de senha, carregador e cabo.

### O sensor queimou e precisa ser trocado

Vincule o código do kit novo à casa, desvincule o antigo e repita as etapas de Wi-Fi e calibração. O histórico da casa deve ser mantido.
