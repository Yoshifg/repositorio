---
title: "Lista de Exercício 1-A - Camada de Rede"
date: 2025-07-20
draft: false
tags: ["redes", "exercicios", "kurose-ross"]
categories: ["Redes de Computadores"]
description: "Respostas detalhadas para as perguntas R7 a R19 do livro Redes de Computadores e a Internet de Kurose e Ross"
---

## Seção 4.3

### **R7. Discuta por que cada porta de entrada em um roteador de alta velocidade armazena uma cópia de sombra da tabela de repasse.**

Em um roteador de alta velocidade, uma cópia da tabela de repasse é armazenada em cada porta de entrada para evitar um gargalo de processamento centralizado. Se houvesse apenas uma única tabela de repasse no processador de roteamento central, todos os pacotes que chegam teriam que ser enviados a esse processador para a decisão de encaminhamento. **Isso limitaria a taxa de repasse total do roteador à velocidade de um único processador**.

Ao ter uma "cópia de sombra" em cada porta de entrada, as decisões de encaminhamento podem ser feitas localmente, em cada porta, de forma descentralizada e em paralelo. Isso permite que o roteador processe pacotes na "velocidade da linha", ou seja, na mesma velocidade em que chegam, o que é crucial para o alto desempenho.

### **R8. Três tipos de elementos de comutação são discutidos na Seção 4.3. Cite e descreva brevemente cada tipo. Qual (se houver algum) pode enviar múltiplos pacotes em paralelo pelo elemento?**

Os três tipos de elementos de comutação discutidos são:

1. **Comutação por Memória:** Os primeiros roteadores funcionavam como computadores tradicionais. Um pacote que chegava a uma porta de entrada era copiado para a memória do processador central. O processador então determinava a porta de saída e copiava o pacote para o buffer dessa porta. **A principal limitação é que apenas um pacote pode ser transferido por vez, pois a memória do sistema é compartilhada**.

2. **Comutação por Barramento:** Neste método, uma porta de entrada transfere um pacote diretamente para a porta de saída através de um barramento compartilhado, sem a intervenção do processador de roteamento. A porta de entrada adiciona um rótulo local que indica a porta de saída. **Como o barramento é um recurso compartilhado, apenas um pacote pode ser transferido de cada vez**.

3. **Comutação por Rede de Interconexão (Crossbar):** Esta é uma rede mais sofisticada que conecta as portas de entrada às de saída. Um comutador do tipo crossbar consiste em uma matriz de barramentos que podem ser abertos ou fechados para criar caminhos paralelos entre as portas. **Este tipo de elemento de comutação pode enviar múltiplos pacotes em paralelo**, desde que os pacotes sejam destinados a portas de saída diferentes.

### **R9. Descreva como pode ocorrer perda de pacotes em portas de entrada. Descreva como a perda de pacotes pode ser eliminada em portas de entrada (sem usar buffers infinitos).**

A perda de pacotes nas portas de entrada pode ocorrer devido a um fenômeno chamado **bloqueio de cabeça de fila (HOL - Head-of-the-Line blocking)**. Isso acontece quando um pacote na frente de uma fila de entrada está esperando para ser transferido para uma porta de saída que está ocupada. Enquanto esse pacote espera, ele bloqueia todos os outros pacotes atrás dele na mesma fila, mesmo que as portas de saída para esses outros pacotes estejam livres. Se o tráfego continuar chegando, a fila de entrada pode encher e os novos pacotes serão descartados.

A perda de pacotes nas portas de entrada pode ser eliminada (sem buffers infinitos) se **a velocidade do elemento de comutação for pelo menos N vezes mais rápida que a taxa da linha de entrada**, onde N é o número de portas. Com essa velocidade, o elemento de comutação pode processar um lote de N pacotes (um de cada porta de entrada) em um tempo menor ou igual ao tempo que leva para um novo lote de pacotes chegar, garantindo que as filas de entrada não se acumulem.

### **R10. Descreva como pode ocorrer perda de pacotes em portas de saída. Essa perda poderia ser impedida aumentando a velocidade de fábrica do comutador?**

A perda de pacotes nas portas de saída ocorre quando a taxa na qual os pacotes chegam do elemento de comutação para uma porta de saída excede a taxa de transmissão dessa porta de saída. Se pacotes de múltiplas portas de entrada são direcionados para a mesma porta de saída simultaneamente, eles precisam ser enfileirados no buffer dessa porta. Se a fila encher, os pacotes que chegarem subsequentemente serão descartados.

Aumentar a velocidade do elemento de comutação **não impediria** esse tipo de perda. O gargalo não está na velocidade com que os pacotes atravessam o comutador, mas na taxa de transmissão do enlace de saída. Se os pacotes chegam à porta de saída mais rápido do que podem ser enviados pelo enlace, a fila inevitavelmente crescerá, independentemente da velocidade do comutador.

### **R11. O que é bloqueio HOL? Ele ocorre em portas de saída ou em portas de entrada?**

O bloqueio de cabeça de fila (HOL - Head-of-the-Line blocking) é um fenômeno que ocorre em comutadores com enfileiramento nas **portas de entrada**. Acontece quando um pacote em uma fila de entrada não pode ser transferido para sua porta de saída porque está bloqueado por outro pacote (na mesma fila) que está esperando por uma porta de saída diferente que está ocupada no momento.

---

## Seção 4.4

### **R12. Roteadores têm endereços IP? Em caso positivo, quantos?**

Sim, roteadores têm endereços IP. Tecnicamente, um endereço IP está associado a uma interface, não ao roteador como um todo. Como a função de um roteador é interconectar múltiplas redes (ou enlaces), ele necessariamente possui múltiplas interfaces. **Portanto, um roteador terá múltiplos endereços IP**, um para cada uma de suas interfaces.

### **R13. Qual é o equivalente binário de 32 bits para o endereço IP 223.1.3.27?**

Para converter o endereço IP 223.1.3.27 para binário, convertemos cada octeto (número decimal) para sua representação de 8 bits:

- **223** = 11011111
- **1** = 00000001
- **3** = 00000011
- **27** = 00011011

O equivalente binário de 32 bits é: **11011111 00000001 00000011 00011011**

### **R14. Visite um hospedeiro que usa DHCP para obter seu endereço IP, máscara de rede, roteador de default e endereço IP de seu servidor DNS local. Faça uma lista desses valores.**

Esta tarefa deve ser executada no seu próprio computador. Veja como encontrar essas informações nos sistemas operacionais mais comuns:

- **Windows:** Abra o "Prompt de Comando" (cmd) e digite `ipconfig /all`.
- **macOS:** Vá para "Preferências do Sistema" > "Rede". Selecione sua conexão ativa (Wi-Fi ou Ethernet) e clique em "Avançado...". As informações estarão nas abas "TCP/IP" e "DNS".
- **Linux:** Abra o terminal e digite `ifconfig` ou `ip addr` para o endereço IP e a máscara. Para o roteador padrão, use `route -n`. Para o servidor DNS, veja o conteúdo do arquivo `/etc/resolv.conf`.

Os valores que você encontrará serão específicos da rede à qual você está conectado.

### **R15. Suponha que haja três roteadores entre os hospedeiros de origem e de destino. Ignorando a fragmentação, um datagrama IP enviado do hospedeiro de origem até o hospedeiro de destino transitará por quantas interfaces? Quantas tabelas de repasse serão indexadas para deslocar o datagrama desde a origem até o destino?**

Um datagrama transitará por **8 interfaces**:

1. Saindo do hospedeiro de origem.
2. Entrando no Roteador 1.
3. Saindo do Roteador 1.
4. Entrando no Roteador 2.
5. Saindo do Roteador 2.
6. Entrando no Roteador 3.
7. Saindo do Roteador 3.
8. Entrando no hospedeiro de destino.

Serão indexadas **4 tabelas de repasse**:

1. A primeira no hospedeiro de origem para determinar o roteador de default.
2. A segunda no Roteador 1.
3. A terceira no Roteador 2.
4. A quarta no Roteador 3.

### **R16. Suponha que uma aplicação gere blocos de 40 bytes de dados a cada 20 ms e que cada bloco seja encapsulado em um segmento TCP e, em seguida, em um datagrama IP. Que porcentagem de cada datagrama será sobrecarga e que porcentagem será dados de aplicação?**

Vamos calcular o tamanho total do datagrama:

- Dados da aplicação: 40 bytes
- Cabeçalho TCP: 20 bytes (típico, sem opções)
- Cabeçalho IP: 20 bytes (típico, sem opções)

**Cálculos:**
- **Tamanho total do datagrama:** 40 (dados) + 20 (TCP) + 20 (IP) = 80 bytes.
- **Sobrecarga (Overhead):** 20 (TCP) + 20 (IP) = 40 bytes.
- **Porcentagem de sobrecarga:** (40 bytes de sobrecarga / 80 bytes totais) × 100% = **50%**
- **Porcentagem de dados da aplicação:** (40 bytes de dados / 80 bytes totais) × 100% = **50%**

### **R17. Suponha que o hospedeiro A envie ao hospedeiro B um segmento TCP encapsulado em um datagrama IP. Quando o hospedeiro B recebe o datagrama, como sua camada de rede sabe que deve passar o segmento (isto é, a carga útil do datagrama) para TCP e não para UDP ou qualquer outra coisa?**

A camada de rede sabe para qual protocolo de camada de transporte entregar a carga útil por meio do **campo "Protocolo"** no cabeçalho do datagrama IP. Este campo de 8 bits contém um número que identifica o protocolo da camada superior. Por exemplo, um valor de **6** indica que a carga útil deve ser passada para o TCP, enquanto um valor de **17** indica que deve ser passada para o UDP.

### **R18. Suponha que você compre um roteador sem fio e o conecte a seu modem a cabo. Suponha também que seu ISP designe dinamicamente um endereço IP a seu dispositivo conectado (isto é, seu roteador sem fio). Suponha ainda que você tenha cinco PCs em casa e que usa 802.11 para conectá-los sem fio ao roteador. Como são designados endereços IP aos cinco PCs? O roteador sem fio usa NAT? Por quê?**

- **Designação de Endereços IP:** O roteador sem fio funciona como um servidor **DHCP (Dynamic Host Configuration Protocol)** para a rede doméstica. Ele recebe um único endereço IP público do ISP. Para os cinco PCs, o roteador designa endereços IP de um bloco de endereços privados (como 192.168.1.0/24).

- **Uso de NAT:** Sim, o roteador sem fio usa **NAT (Network Address Translation)**.

- **Por quê?** O roteador precisa usar NAT porque ele tem apenas **um endereço IP público** fornecido pelo ISP, mas precisa gerenciar o tráfego de múltiplos dispositivos (os cinco PCs) na rede interna, cada um com seu próprio endereço IP privado. O NAT permite que o roteador reescreva o endereço de origem dos pacotes que saem (de privado para público) e o endereço de destino dos pacotes que chegam (de público para o privado correto), usando números de porta para diferenciar as conexões.

### **R19. Compare os campos de cabeçalho do IPv4 e do IPv6 e aponte suas diferenças. Eles têm algum campo em comum?**

Sim, eles têm alguns campos conceituais em comum, mas também muitas diferenças significativas:

#### **Campos em Comum (Conceitualmente):**

- **Versão:** Ambos os cabeçalhos começam com um campo de versão de 4 bits para identificar o protocolo (4 para IPv4, 6 para IPv6).
- **Endereço de Origem e Destino:** Ambos possuem esses campos, mas no IPv6 eles são muito maiores (128 bits contra 32 bits do IPv4).

#### **Diferenças (Campos removidos do IPv4 ou alterados no IPv6):**

- **Comprimento do Cabeçalho:** Removido no IPv6. O cabeçalho IPv6 tem um tamanho fixo de 40 bytes.
- **Tipo de Serviço:** Substituído no IPv6 pelo campo "Classe de Tráfego" de 8 bits.
- **Comprimento do Datagrama:** Substituído pelo campo "Comprimento da Carga Útil" de 16 bits no IPv6.
- **Identificador, Flags, Deslocamento de Fragmentação:** Removidos no IPv6. A fragmentação não é mais realizada pelos roteadores, apenas pelo hospedeiro de origem.
- **Tempo de Vida (TTL):** Renomeado para "Limite de Saltos" no IPv6.
- **Protocolo:** Renomeado para "Próximo Cabeçalho" no IPv6.
- **Soma de Verificação do Cabeçalho:** Removido do IPv6 para acelerar o processamento nos roteadores.
- **Opções:** Removidas do cabeçalho principal do IPv6. Se necessárias, são colocadas em um cabeçalho de extensão opcional.

#### **Novos Campos no IPv6:**

- **Rótulo de Fluxo (Flow Label):** Um campo de 20 bits usado para identificar pacotes que pertencem a um mesmo "fluxo", para os quais o remetente pode solicitar tratamento especial.

---

**Referência:** Kurose, J. F., & Ross, K. W. *Redes de Computadores e a Internet: Uma Abordagem Top-Down*.