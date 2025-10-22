+++
date = '2025-07-21T14:26:14-03:00'
draft = false
title = 'Lista de Exrecíco 2-B: Camada de Enlace'
description = 'Respostas para as questões do capítulo 5 do livro Redes de Computadores e a Internet de Kurose e Ross.'
+++
# **Olá pessoal!**
### **Problemas de Cálculo (P5 e P6)**

Para resolver estes problemas, utilizamos o método de Verificação de Redundância Cíclica (CRC) descrito na Seção 5.2.3 do livro. O gerador `G = 10011` tem 5 bits, portanto, o número de bits de redundância é `r = 5 - 1 = 4`. O valor de `R` é o resto da divisão de `D * 2^r` (ou seja, `D` com 4 zeros anexados) por `G`, usando aritmética de módulo-2 (XOR).

**P5. Considere o gerador de 7 bits G =10011 e suponha que D tenha o valor de 1010101010. Qual é o valor de R?**

*(Nota: A pergunta menciona um "gerador de 7 bits", mas o valor G=10011 tem 5 bits. Seguiremos o cálculo com G=10011, que implica r=4).*

1.  **Dados:**
      * `D = 1010101010`
      * `G = 10011`
      * `r = 4`
2.  **Anexar r zeros a D:** `D * 2^r = 10101010100000`
3.  **Realizar a divisão (usando XOR):**
    ```
          1011011101  <-- Quociente (não utilizado)
        ------------
    10011|10101010100000
          10011
          -----
            11001
            10011
            -----
             10100
             10011
             -----
               11110
               10011
               -----
                11010
                10011
                -----
                 10010
                 10011
                 -----
                    0100
    ```
4.  **Resultado:** O resto da divisão é **0100**.

O valor de R é **0100**.

**P6. Considere o problema acima, mas suponha que D tenha o valor de:**

**a. 1001010101**

1.  **Anexar 4 zeros a D:** `10010101010000`
2.  **Realizar a divisão:**
    ```
          1000010100
        ------------
    10011|10010101010000
          10011
          -----
              11010
              10011
              -----
               10011
               10011
               -----
                 00000
    ```
3.  **Resultado:** O valor de R é **0000**.

**b. 0101101010**

1.  **Anexar 4 zeros a D:** `01011010100000`
2.  **Realizar a divisão:**
    ```
          1010100011
        ------------
    10011|1011010100000
          10011
          -----
            10110
            10011
            -----
              10110
              10011
              -----
                10100
                10011
                -----
                  11100
                  10011
                  -----
                   1111
    ```
3.  **Resultado:** O valor de R é **1111**.

**c. 1010100000**

1.  **Anexar 4 zeros a D:** `10101000000000`
2.  **Realizar a divisão:**
    ```
          1011000101
        ------------
    10011|10101000000000
          10011
          -----
            11000
            10011
            -----
             10110
             10011
             -----
               10100
               10011
               -----
                 11100
                 10011
                 -----
                  11110
                  10011
                  -----
                   11010
                   10011
                   -----
                    1001
    ```
3.  **Resultado:** O valor de R é **1001**.

---

## **Questões sobre endereçamento e encaminhamento (baseadas na Figura 5.33)**

{{< figure src="sub-redes.png" width="600">}} 

### **P14. Considere três LANs interconectadas por dois roteadores, como mostrado na Figura 5.33.**

#### a. Atribua endereços IP a todas as interfaces. Para a Sub-rede 1, use endereços do tipo 192.168.1.xxx; para a Sub-rede 2, use endereços do tipo 192.168.2.xxx, e para a Sub-rede 3 use endereços do tipo 192.168.3.xxx.

Exemplo de atribuição de IPs

- **Sub-rede 1 (192.168.1.0/24):**
  - A: 192.168.1.1
  - B: 192.168.1.2
  - Interface do roteador (esquerda): 192.168.1.254
- **Sub-rede 2 (192.168.2.0/24):**
  - D: 192.168.2.1
  - Interface do roteador (meio): 192.168.2.254
  - Interface do roteador (direita): 192.168.2.253
- **Sub-rede 3 (192.168.3.0/24):**
  - E: 192.168.3.1
  - F: 192.168.3.2
  - Interface do roteador (direita): 192.168.3.254

#### b. Atribua endereços MAC a todos os adaptadores.

- A: AA-AA-AA-AA-AA-AA
- B: BB-BB-BB-BB-BB-BB
- C: CC-CC-CC-CC-CC-CC
- D: DD-DD-DD-DD-DD-DD
- E: EE-EE-EE-EE-EE-EE
- F: FF-FF-FF-FF-FF-FF
- Roteador esquerda: RE-RE-RE-RE-RE-RE
- Roteador meio: RM1 (interface com RE): RM-RM-RM-RM-01
- Roteador meio: RM2 (interface com RD): RM-RM-RM-RM-02
- Roteador direita: RD-RD-RD-RD-RD-RD

#### c. Considere o envio de um datagrama IP do hospedeiro A ao hospedeiro F. Suponha que todas as tabelas ARP estejam atualizadas. Enumere todas as etapas, como foi feito no exemplo de um único roteador na Seção 5.4.1.

1. A cria datagrama IP com origem 192.168.1.1 e destino 192.168.3.2
2. A verifica que F não está em sua sub-rede e envia para o gateway padrão: 192.168.1.254
3. Quadro Ethernet: MAC origem AA-AA..., MAC destino RE-RE...
4. Roteador RE encaminha para RM1 → RM2 → RD
5. Roteador RD envia quadro Ethernet: MAC origem RD-RD..., MAC destino FF-FF...

#### d. Repita (c), admitindo agora que a tabela ARP do hospedeiro remetente esteja vazia (e que as outras tabelas estejam atualizadas).

1. A envia ARP Request para 192.168.1.254
2. Roteador RE responde com seu MAC
3. A envia o quadro como no item (c)

### **P15. Considere a Figura 5.33. Agora substituímos o roteador entre as sub-redes 1 e 2 pelo comutador S1, e chamamos de R1 o roteador entre as sub-redes 2 e 3.**

#### a. Envio de E para F

- Não pede ajuda ao roteador R1, pois E e F estão na mesma sub-rede (192.168.3.0/24)
- Quadro Ethernet: IP origem 192.168.3.1, IP destino 192.168.3.2, MAC origem EE-EE..., MAC destino FF-FF...

#### b. Envio de E para B (sub-redes diferentes)

- E consulta ARP para o gateway (R1) → 192.168.3.254
- Quadro Ethernet: IP origem 192.168.3.1, IP destino 192.168.1.2, MAC origem EE-EE..., MAC destino MAC de R1 (RD-RD...)

#### c. Envio de A para B, sem ARP conhecido e S1 só conhece B e R1

- A envia ARP Request em broadcast
- Switch S1 encaminha para todas portas exceto a de origem (incluindo R1 e B)
- R1 recebe o ARP Request, mas não responde
- B responde com MAC → A
- B não envia nova requisição ARP para A, pois já tem MAC de A na resposta
- S1 atualiza sua tabela MAC com entrada para A

### **P16.** (roteador entre sub-redes 2 e 3 agora é um switch)

#### a. Envio de E para F

- Mesmo comportamento, estão na mesma sub-rede. Envio direto via switch.
- MAC origem: EE-EE..., MAC destino: FF-FF...

#### b. Envio de E para B

- Sub-redes diferentes: comutador não encaminha pacotes entre sub-redes IP
- O pacote não chega a B
- E não consegue se comunicar com B sem roteador

#### c. Envio de A para B

- Igual ao item anterior do P15c
- S1 trata como switch: difusão ARP
- B responde, S1 atualiza tabela

### **P21.**

#### Endereços IP e MAC

- A: IP 192.168.1.1, MAC AA-AA...
- Roteador esquerdo: IP 192.168.1.254, MAC RE-RE...
- Roteador direito: IP 192.168.3.254, MAC RD-RD...
- F: IP 192.168.3.2, MAC FF-FF...

#### Quadros e IPs

1. De A ao roteador esquerdo:
   - IP origem: 192.168.1.1
   - IP destino: 192.168.3.2
   - MAC origem: AA-AA...
   - MAC destino: RE-RE...
2. Do roteador esquerdo ao roteador direito (meio):
   - IP origem: 192.168.1.1
   - IP destino: 192.168.3.2
   - MAC origem: RE-RE...
   - MAC destino: RD-RD...
3. Do roteador direito a F:
   - IP origem: 192.168.1.1
   - IP destino: 192.168.3.2
   - MAC origem: RD-RD...
   - MAC destino: FF-FF...

### **P22.** (roteador esquerdo substituído por comutador)

#### (i) De A ao comutador

- IP origem: 192.168.1.1
- IP destino: 192.168.3.2
- MAC origem: AA-AA...
- MAC destino: MAC do gateway 192.168.1.254 (agora interface do roteador direito)

#### (ii) Do comutador ao roteador direito

- Igual ao anterior:
  - IPs não mudam
  - MAC destino: MAC do roteador direito (diretamente conectado ao comutador)

#### (iii) Do roteador direito a F

- IP origem: 192.168.1.1
- IP destino: 192.168.3.2
- MAC origem: RD-RD...
- MAC destino: FF-FF...  

---

**P31. Suponha que você entre em uma sala, conecte-se à Ethernet e queira fazer o download de uma página. Quais são as etapas de protocolo utilizadas, desde ligar o computador até receber a página? Indique explicitamente em suas etapas como obter os endereços IP e MAC de um roteador de borda.**

Este processo envolve uma cadeia de protocolos que operam em diferentes camadas para preparar e executar a solicitação. Com base na Seção 5.7 do livro, as etapas são as seguintes:

#### **Fase 1: Conectando à Rede e Obtendo um Endereço IP (DHCP/UDP/IP/Ethernet)**

1.  **Criação da Solicitação DHCP:** O sistema operacional do seu notebook cria uma mensagem de **solicitação DHCP** para obter um endereço IP.
2.  **Encapsulamento para Transmissão:** A mensagem DHCP é encapsulada sucessivamente:
      * Dentro de um segmento **UDP** com porta de destino 67 (servidor DHCP) e porta de origem 68 (cliente DHCP).
      * Dentro de um datagrama **IP** com endereço de origem 0.0.0.0 (pois o notebook ainda não tem um IP) e endereço de destino de difusão 255.255.255.255.
      * Dentro de um quadro **Ethernet** com o endereço MAC do seu notebook como origem e o endereço MAC de difusão (FF:FF:FF:FF:FF:FF) como destino.
3.  **Envio na LAN:** O quadro de difusão é enviado ao comutador Ethernet, que o encaminha para todas as suas portas, incluindo a que está conectada ao roteador de borda da rede.
4.  **Resposta do Servidor DHCP:** O roteador (que atua como servidor DHCP) recebe o quadro, processa a solicitação e formula uma mensagem **DHCP ACK**. Esta mensagem contém:
      * O endereço IP alocado para o seu notebook (ex: 68.85.2.101).
      * O endereço IP do servidor DNS (ex: 68.87.71.226).
      * O **endereço IP do roteador de borda (gateway padrão)** (ex: 68.85.2.1).
      * A máscara de sub-rede.
5.  **Configuração do Notebook:** O roteador envia o DHCP ACK em um quadro Ethernet unicast para o MAC do seu notebook. Seu notebook recebe a mensagem, configura seu endereço IP e armazena os endereços do servidor DNS e do roteador de borda.

#### **Fase 2: Resolvendo o Nome do Site (DNS/ARP/UDP/IP/Ethernet)**

6.  **Início da Consulta DNS:** Você digita a URL (ex: `www.google.com`) no navegador. O sistema operacional cria uma mensagem de **consulta DNS** para resolver o nome do host.
7.  **Encapsulamento da Consulta DNS:** A consulta DNS é encapsulada em UDP e depois em IP. O datagrama IP tem como destino o endereço do servidor DNS obtido via DHCP.
8.  **Necessidade do Endereço MAC do Roteador (ARP):** Para enviar o datagrama IP para a Internet, o notebook precisa primeiro enviá-lo ao roteador de borda. Ele conhece o endereço IP do roteador (da etapa 5), mas não o seu endereço MAC. A tabela ARP está vazia.
9.  **Processo ARP para Obter o Endereço MAC:**
      * Seu notebook cria uma **mensagem de consulta ARP** perguntando "Quem tem o endereço IP [endereço IP do roteador]?".
      * Esta consulta é colocada em um quadro Ethernet de **difusão** e enviada ao comutador.
      * O roteador recebe a consulta, reconhece seu próprio endereço IP e envia de volta uma **resposta ARP** em um quadro **unicast** diretamente para o endereço MAC do seu notebook, contendo seu próprio endereço MAC.
10. **Envio da Consulta DNS:** Agora com o endereço MAC do roteador, seu notebook pode finalmente enviar o quadro Ethernet contendo a consulta DNS. Este quadro é endereçado ao MAC do roteador, mas o datagrama IP dentro dele ainda está endereçado ao servidor DNS.
11. **Resposta do DNS:** O datagrama é roteado pela Internet até o servidor DNS, que responde com o endereço IP do site (`www.google.com`). Essa resposta retorna pela rede até o seu notebook.

#### **Fase 3: Baixando a Página Web (HTTP/TCP/IP/Ethernet)**

12. **Estabelecimento da Conexão TCP:** Agora que seu notebook conhece o endereço IP do servidor web, ele inicia uma **apresentação de três vias (3-way handshake) TCP** para estabelecer uma conexão.
      * Um segmento **TCP SYN** é enviado ao endereço IP do servidor web.
      * O servidor responde com um **TCP SYNACK**.
      * Seu notebook responde com um **TCP ACK**.
      * Cada um desses segmentos é encapsulado em IP e Ethernet e roteado pela Internet.
13. **Solicitação HTTP:** Com a conexão TCP estabelecida, o navegador cria e envia uma **mensagem de solicitação HTTP GET** pela conexão, pedindo o arquivo da página web.
14. **Resposta HTTP:** O servidor web recebe a solicitação, recupera a página e a envia de volta em uma **mensagem de resposta HTTP**, que é transportada por um ou mais segmentos TCP.
15. **Recepção e Exibição:** Seu notebook recebe os segmentos TCP, a camada TCP os remonta e passa a mensagem de resposta HTTP para o navegador. O navegador então renderiza o HTML e exibe a página web.

---

**Referência:** Kurose, J. F., & Ross, K. W. *Redes de Computadores e a Internet: Uma Abordagem Top-Down*.