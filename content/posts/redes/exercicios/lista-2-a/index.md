---
title: "Lista de Exercícios 2-A - Camada de Enlace"
date: '2025-07-21T12:56:44-03:00'
draft: false
tags: ["redes", "exercicios", "kurose-ross", "camada de enlace"]
categories: ["Redes de Computadores"]
description: "Respostas detalhadas para as questões do capítulo 5 do livro Redes de Computadores e a Internet de Kurose e Ross."
---

## Seções 5.1–5.2

### **R1. Considere a analogia de transporte na Seção 5.1.1. Se o passageiro é comparado com o datagrama, o que é comparado com o quadro da camada de enlace?**

Na analogia de transporte, se o passageiro é o datagrama, então o **veículo de transporte** (ex: limusine, avião, trem) é comparado com o quadro da camada de enlace. Assim como um quadro encapsula o datagrama para transportá-lo por um único enlace, o veículo "encapsula" o passageiro para transportá-lo por um trecho da viagem.

---

### **R2. Se todos os enlaces da Internet fornecessem serviço de entrega confiável, o serviço de entrega confiável do TCP seria redundante? Justifique sua resposta.**

Não, o serviço de entrega confiável do TCP **não seria redundante**. Mesmo que cada enlace individual seja confiável, não há garantia de que um pacote não seja perdido ou corrompido dentro de um roteador (por exemplo, devido a congestionamento ou erro de memória). Portanto, a confiabilidade enlace a enlace não garante a confiabilidade de ponta a ponta. O TCP é necessário para garantir a entrega confiável entre origem e destino.

---

### **R3. Quais alguns possíveis serviços um protocolo da camada de enlace pode oferecer à camada de rede? Quais dos serviços da camada de enlace têm correspondentes no IP? E no TCP?**

- **Enquadramento (Framing):** Encapsular o datagrama da camada de rede em um quadro da camada de enlace. IP e TCP também realizam enquadramento para seus próprios dados.
- **Acesso ao Enlace (Link Access):** Coordena as transmissões de múltiplos nós em um enlace de difusão. Específico da camada de enlace.
- **Entrega Confiável:** Garante a entrega sem erros de cada datagrama através do enlace. O TCP oferece entrega confiável de ponta a ponta; o IP não.
- **Detecção e Correção de Erros:** Detecta e, em alguns casos, corrige erros de bits no quadro. IP e TCP possuem soma de verificação para detecção de erros.

---

## Seção 5.3

### **R4. Suponha que dois nós comecem a transmitir ao mesmo tempo um pacote de comprimento L por um canal broadcast de velocidade R. Denote o atraso de propagação entre os dois nós como dprop. Haverá uma colisão se dprop < L/R? Por quê?**

Sim, haverá uma colisão. Se um nó começa a transmitir antes de detectar a transmissão de outro nó (porque o sinal ainda não chegou), ambos podem transmitir ao mesmo tempo, resultando em colisão. A condição `dprop < L/R` garante apenas que a colisão será detectada antes do fim da transmissão.

---

### **R5. Na Seção 5.3, relacionamos quatro características desejáveis de um canal de difusão. O slotted ALOHA tem quais dessas características? E o protocolo de passagem de permissão, tem quais dessas características?**

- **Slotted ALOHA:**  
  1. Sim, um nó ativo único usa a taxa total R.  
  2. Não, eficiência máxima de 37%.  
  3. Sim, descentralizado.  
  4. Sim, simples.

- **Passagem de Permissão:**  
  1. Não, mesmo um nó ativo precisa esperar o token.  
  2. Sim, eficiente e justo.  
  3. Sim, descentralizado.  
  4. Não, procedimentos de recuperação complexos.

---

## Seção 5.4

### **R9. Que tamanho tem o espaço de endereços MAC? E o espaço de endereços IPv4? E o espaço de endereços IPv6?**

- **MAC:** 48 bits (2⁴⁸ endereços)
- **IPv4:** 32 bits (2³² endereços)
- **IPv6:** 128 bits (2¹²⁸ endereços)

---

### **R10. Suponha que cada um dos nós A, B e C esteja ligado à mesma LAN de difusão. Se A enviar milhares de datagramas IP a B com quadro de encapsulamento endereçado ao endereço MAC de B, o adaptador de C processará esses quadros? E se for endereço de difusão?**

- **Para MAC de B:** O adaptador de C processa, mas descarta, não passa para a camada de rede.
- **Para endereço de difusão:** O adaptador de C processa e passa os datagramas IP para a camada de rede.

---

### **R11. Por que uma pesquisa ARP é enviada dentro de um quadro de difusão? Por que uma resposta ARP é enviada em um quadro com um endereço MAC de destino específico?**

- **Pesquisa ARP:** É enviada em difusão porque o remetente não sabe qual nó possui o IP procurado.
- **Resposta ARP:** É enviada diretamente (unicast) ao solicitante, pois seu endereço MAC já é conhecido.

---

### **R12. Na rede da Figura 5.19, o roteador tem dois módulos ARP, cada um com sua própria tabela ARP. É possível que o mesmo endereço MAC apareça em ambas?**

Não, pois cada tabela ARP corresponde a uma interface de rede distinta, e um endereço MAC só pode estar presente em uma sub-rede por vez.

---

### **R13. Compare as estruturas de quadro das redes 10BASE-T, 100BASE-T e Gigabit Ethernet. Quais as diferenças entre elas?**

A estrutura do quadro é a mesma para todas (Ethernet padrão). As diferenças estão na camada física: velocidade (10, 100, 1000 Mbps) e requisitos de cabo.

---

### **R14. Considere a Figura 5.15. Quantas sub-redes existem no sentido de endereçamento da Seção 4.4?**

Há **apenas uma sub-rede**: todos os dispositivos internos formam uma única "ilha" de rede, conectando-se à Internet por um único roteador.

---

**Referência:** Kurose, J. F., & Ross, K. W. *Redes de Computadores e a Internet: Uma Abordagem Top-Down*.