---
title: "Lista de Exercícios 1-B - Redes de Computadores"
date: 2025-07-21
draft: false
tags: ["redes", "exercicios", "kurose-ross", "roteamento", "bgp"]
categories: ["Redes de Computadores"]
description: "Respostas detalhadas para as perguntas R22 a R31 do livro Redes de Computadores e a Internet de Kurose e Ross - Roteamento Hierárquico e BGP"
---
## Seção 4.5

### **R22. Discuta como a organização hierárquica da Internet possibilitou estender seu alcance para milhões de usuários.**

A organização hierárquica da Internet, através da divisão em **Sistemas Autônomos (ASs)**, resolveu dois problemas fundamentais que impediam o crescimento da rede: a **escala** e a **autonomia administrativa**.

#### **1. Escala:**
Se a Internet fosse uma rede "plana", cada roteador precisaria saber o caminho para todos os outros roteadores e sub-redes existentes. Com milhões de dispositivos, o custo de armazenamento, comunicação e cálculo dessas rotas se tornaria proibitivo. A hierarquia resolve isso:

- Um roteador dentro de um AS (roteamento **intra-AS**) só precisa conhecer a topologia detalhada de sua própria rede local.
- Para destinos fora do AS, ele só precisa saber como encaminhar o pacote para um roteador de borda, que então utiliza o roteamento **inter-AS** para encaminhar o pacote adiante. Isso reduz drasticamente a quantidade de informação de roteamento que cada roteador precisa manter.

#### **2. Autonomia Administrativa:**
Cada organização (como um ISP ou uma universidade) quer gerenciar sua própria rede de acordo com suas políticas internas, usando o algoritmo de roteamento que preferir. A estrutura de AS permite isso. Cada AS pode executar seu próprio protocolo de roteamento intra-AS (como OSPF ou RIP) sem afetar os outros, contanto que use o protocolo padrão de roteamento inter-AS (BGP) para se comunicar com o mundo exterior.

### **R23. É necessário que todo sistema autônomo use o mesmo algoritmo de roteamento intra-AS? Justifique sua resposta.**

**Não**, não é necessário que todo sistema autônomo use o mesmo algoritmo de roteamento intra-AS. A justificativa está no princípio da **autonomia administrativa**.

Cada AS é uma rede sob um único controle administrativo. O administrador dessa rede tem a liberdade de escolher o protocolo de roteamento interno que melhor se adapta às suas necessidades técnicas e de política. Por exemplo:

- Um AS pequeno pode optar pelo **RIP** por sua simplicidade
- Um AS maior pode usar o **OSPF** por suas funcionalidades mais avançadas

O que é crucial é que todos os ASs usem o mesmo protocolo de roteamento **inter-AS** (BGP) para se comunicarem entre si e trocarem informações de alcançabilidade.

---

## Seção 4.6
{{< figure src="images/redes/lista-1/sist-autonomo.png" title="Sistema Autonomo de Rede" width="400">}} 

### **R24. Considere a seguinte tabela de roteamento no roteador D antes de receber anúncio do roteador A.**
| Sub-rede de destino | Roteador seguinte | Número de saltos até o destino |
|---------------------|-------------------|--------------------------------|
| w                   | A                 | 2                              |
| y                   | B                 | 2                              |
| z                   | B                 | 7                              |
| x                   | —                 | 1                              |
| ...                 | ...               | ...                            |


**Começando com a tabela original em D, suponha que D receba de A o seguinte anúncio:**
| Sub-rede de destino | Roteador seguinte | Número de saltos até o destino |
|---------------------|-------------------|--------------------------------|
| &nbsp;              | &nbsp;            | &nbsp;                         |
| z                   | C                 | 10                             |
| w                   | —                 | 1                              |
| x                   | —                 | 1                              |
| ...                 | ...               | ...                            |

**A tabela em D mudará? Em caso afirmativo, como?**

**Não**, a tabela de roteamento no roteador D **não mudará**.

#### **Justificativa:**

- A tabela original em D mostra que o caminho para a sub-rede `z` é através do roteador B, com um custo de 7 saltos.
- O roteador D recebe um novo anúncio do roteador A. O custo para D alcançar seu vizinho A é de 1 salto. O anúncio de A informa que o custo de A para a sub-rede `z` é de 10 saltos.
- O custo total do novo caminho para `z` via A, do ponto de vista de D, seria: (custo de D para A) + (custo de A para z) = 1 + 10 = **11 saltos**.
- Como o novo custo (11 saltos) é **maior** que o custo atual na tabela de roteamento de D (7 saltos), D ignorará essa nova informação e manterá sua rota original para `z` via B.

### **R25. Compare os anúncios utilizados por RIP e OSPF e aponte suas diferenças.**

As principais diferenças estão no **conteúdo** e no **método de distribuição** dos anúncios:

#### **RIP (Protocolo de Vetor de Distâncias):**
- Um roteador anuncia para seus **vizinhos diretos** uma lista de destinos (sub-redes) e sua **distância (custo, em número de saltos)** para cada um desses destinos.
- É como dizer: *"Eu posso chegar à rede Z em 7 saltos"*.
- Esses anúncios são trocados **periodicamente** (a cada 30 segundos).

#### **OSPF (Protocolo de Estado de Enlace):**
- Um roteador anuncia para **todos os outros roteadores** no mesmo sistema autônomo o **estado de seus próprios enlaces** diretamente conectados (ou seja, quais são seus vizinhos e o custo para alcançá-los).
- É como dizer: *"Eu estou conectado ao roteador X com custo 5 e ao roteador Y com custo 2"*.
- Esses anúncios são enviados **quando há uma mudança** no estado de um enlace.

**Resumo:** RIP anuncia distâncias para destinos, enquanto OSPF anuncia o estado de seus enlaces locais.

### **R26. Complete: anúncios RIP em geral anunciam o número de saltos até vários destinos. Atualizações BGP, por outro lado, anunciam _________________ aos diversos destinos.**

Atualizações BGP, por outro lado, anunciam **o caminho de ASs (AS-PATH) e outros atributos da rota** aos diversos destinos (prefixos).

### **R27. Por que são usados protocolos inter-AS e intra-AS diferentes na Internet?**

Protocolos inter-AS e intra-AS são diferentes porque eles são otimizados para resolver problemas distintos que surgem em contextos diferentes (dentro de uma rede e entre redes). As principais razões são:

#### **1. Política:**
- O roteamento **inter-AS** é dominado por questões de política. Um ISP pode não querer que o tráfego de um concorrente passe por sua rede. O BGP foi projetado para implementar essas políticas.
- No roteamento **intra-AS**, a política é menos importante, pois toda a rede está sob o mesmo controle administrativo.

#### **2. Escalabilidade:**
- O roteamento **inter-AS** precisa escalar para toda a Internet. O BGP consegue isso anunciando rotas para prefixos (blocos de endereços), não para roteadores individuais.
- O roteamento **intra-AS** só precisa escalar para o tamanho de uma única organização, um problema muito menor.

#### **3. Desempenho:**
- O roteamento **intra-AS** foca em encontrar o caminho de melhor desempenho (menor custo) dentro da rede.
- No roteamento **inter-AS**, o desempenho é secundário à política; uma rota mais longa que satisfaça uma política de negócios será preferida a uma rota mais curta que não a satisfaça.

### **R28. Por que considerações políticas são tão importantes para protocolos intra-AS, como o OSPF e o RIP, quanto para um protocolo de roteamento inter-AS, como BGP?**

Esta afirmação está **incorreta**. As considerações políticas **não são** tão importantes para protocolos intra-AS (OSPF, RIP) quanto são para o BGP (inter-AS).

#### **Intra-AS (OSPF/RIP):**
- Dentro de um único AS, o objetivo principal é o **desempenho e a eficiência**.
- Como toda a infraestrutura pertence à mesma entidade administrativa, não há conflitos de política de negócios.
- O foco é encontrar o caminho mais rápido ou de menor custo para o tráfego interno.

#### **Inter-AS (BGP):**
- O BGP opera entre diferentes ISPs, que são frequentemente **concorrentes**.
- As decisões de roteamento são baseadas em acordos comerciais (cliente-provedor, peering), custos de trânsito e políticas para evitar o transporte de tráfego de concorrentes.
- **A política é o fator dominante**.

### **R29. Defina e aponte as diferenças entre os seguintes termos: sub-rede, prefixo e rota BGP.**

#### **Sub-rede:**
Refere-se a uma porção de uma rede maior onde todos os dispositivos compartilham o mesmo endereço de rede. Em redes IP, é uma rede que interconecta as interfaces de hospedeiros e de um roteador, e que pode ser identificada isolando-se essas interfaces do resto da rede. 

**Exemplo:** 192.168.1.0/24.

#### **Prefixo:**
É a porção de rede de um endereço IP, indicada pela notação CIDR (a.b.c.d/x). Um prefixo pode representar uma única sub-rede ou uma agregação de múltiplas sub-redes para simplificar o roteamento.

**Exemplo:** 200.23.16.0/20 é um prefixo que pode conter muitas sub-redes /23 ou /24.

#### **Rota BGP:**
É uma unidade de informação trocada entre roteadores BGP. Uma rota consiste em um **prefixo** e seus **atributos** associados. Os atributos, como o AS-PATH e o NEXT-HOP, fornecem informações cruciais sobre o caminho e as políticas para alcançar aquele prefixo.

#### **Diferença Fundamental:**
- **Sub-rede** = a rede física/lógica
- **Prefixo** = a notação de endereço para essa rede (ou um conjunto delas)
- **Rota BGP** = o anúncio que informa como chegar a um prefixo, incluindo o caminho e as políticas associadas

### **R30. Como o BGP usa o atributo NEXT-HOP? Como ele usa o atributo AS-PATH?**

#### **AS-PATH:**
Este atributo contém a lista dos Sistemas Autônomos (ASs) pelos quais o anúncio de um prefixo passou. Ele é usado para duas finalidades principais:

1. **Prevenção de Loops:** Se um roteador recebe um anúncio e vê o seu próprio ASN no AS-PATH, ele sabe que há um loop e descarta o anúncio.
2. **Seleção de Rota:** Como regra geral, roteadores BGP preferem a rota com o AS-PATH mais curto.

#### **NEXT-HOP:**
Este atributo é o endereço IP da interface do roteador que inicia o AS-PATH. Ele serve como o **elo entre o roteamento inter-AS e o intra-AS**.

Quando um roteador interno a um AS (ex: Roteador 1d) aprende uma rota externa, ele não sabe como chegar diretamente a essa rota. Em vez disso, ele:

1. Usa o endereço IP do NEXT-HOP
2. Usa seu protocolo de roteamento **intra-AS** (como OSPF) para calcular o caminho de menor custo *interno* até aquele roteador NEXT-HOP
3. A primeira interface nesse caminho interno é a que será colocada na sua tabela de repasse

### **R31. Descreva como um administrador de rede de um ISP de nível superior pode executar uma política ao configurar o BGP.**

Um administrador de rede pode executar políticas controlando **quais rotas são anunciadas** e **quais rotas são preferidas**.

#### **Exemplo Prático:**
Para implementar uma relação cliente-provedor, um ISP provedor como o "ISP B" pode ter uma política de **não carregar tráfego de trânsito** entre dois outros ISPs (por exemplo, "A" e "C") com os quais ele tem peering, pois isso seria oferecer um serviço gratuito.

#### **Implementação da Política:**
B pode aplicar a seguinte política:

- B **anunciará** a C as rotas que aprendeu de seus próprios **clientes** (como X).
- B **não anunciará** a C as rotas que aprendeu de outros **provedores** (como A).

#### **Resultado:**
Dessa forma, C nunca saberá que pode alcançar W (cliente de A) através de B, e não tentará enviar tráfego para B com esse destino. Isso força C a usar sua própria conexão com A, se tiver uma, ou a encontrar outro caminho, impedindo que B transporte tráfego de graça entre A e C.
---

**Referência:** Kurose, J. F., & Ross, K. W. *Redes de Computadores e a Internet: Uma Abordagem Top-Down*.