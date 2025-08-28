+++
date = '2025-07-22T10:26:02-03:00'
draft = false
title = 'Provas'
description = 'Respostas da Prova sobre endereçamento IP, sub-redes, roteadores e algoritmos de roteamento.'
+++
## Sobre Endereçamento

### **5. Suponha que o host A envie um pacote para o host B com um segmento TCP no payload. Quando o host B recebe o pacote, como a camada de rede (IP) sabe que deve enviar o segmento para o TCP e não outro protocolo de transporte?**

Quando o host B recebe o pacote, a camada IP verifica o campo **Protocol** do cabeçalho IP. Esse campo indica qual protocolo de transporte está sendo transportado (por exemplo, TCP, UDP, ICMP). Se o valor for referente ao TCP, o segmento é entregue à camada TCP.

---

### **6. Como obter o primeiro endereço (da rede) e o último endereço (de broadcast) por meio de um endereço IP e sua máscara?**

- **Endereço de rede:** Realiza-se um **AND lógico bit a bit** entre o endereço IP e a máscara de rede.
- **Endereço de broadcast:** Realiza-se um **OR lógico bit a bit** entre o endereço IP e o complemento da máscara de rede.

**Exemplo:**
- IP: 192.168.1.130
- Máscara: 255.255.255.0

- Endereço de rede:  
  192.168.1.130 AND 255.255.255.0 = **192.168.1.0**
- Endereço de broadcast:  
  192.168.1.130 OR 0.0.0.255 = **192.168.1.255**

---

### **7. Suponha que um ISP possua o prefixo 128.119.40.128/25. Suponha que ele queira criar quatro sub-redes a partir deste prefixo e que cada sub-rede tenha o mesmo número de endereços IP disponíveis. Quais são os endereços de rede e de broadcast para cada uma das quatro sub-redes?**

Como a máscara do prefixo é 25, não é possível, neste caso, ter um número menor que 128 para o último octeto. Transformando este octeto em binário, temos: 10000000. Neste caso, o primeiro bit deve permanecer sem modificação. Assim, podemos trabalhar com os demais 7 bits.

Como precisamos de 4 sub-redes, precisamos de 2 dos 7 bits. Assim, temos a máscara /27 e os seguintes endereços de rede possíveis, sendo cada rede com 32 endereços (25,pois sobraram 5 bits):

- **Sub-rede 1:**  
  Rede: 128.119.40.128/27  
  Broadcast: 128.119.40.159/27

- **Sub-rede 2:**  
  Rede: 128.119.40.160/27  
  Broadcast: 128.119.40.191/27

- **Sub-rede 3:**  
  Rede: 128.119.40.192/27  
  Broadcast: 128.119.40.223/27

- **Sub-rede 4:**  
  Rede: 128.119.40.224/27  
  Broadcast: 128.119.40.255/27

---

### **8. Roteadores têm endereço IP? Quantos? Justifique.**

Sim, roteadores têm endereço IP.  
O número de endereços IP de um roteador depende da quantidade de redes/sub-redes às quais ele está conectado. Cada interface de rede do roteador recebe um endereço IP diferente, correspondente à sub-rede que ela conecta.

---

## Sobre Roteamento

### **9. Quais são os objetivos de um algoritmo de roteamento?**

O objetivo de um algoritmo de roteamento é determinar **bons caminhos** para que os pacotes sejam encaminhados até o destino, considerando eficiência, desempenho, confiabilidade e políticas de rede.

---

### **10. Diferença entre roteamento direto e indireto. Como o host identifica cada caso?**

- **Roteamento direto:**  
  O remetente e o destinatário estão na mesma rede. O host verifica, usando a máscara de rede e os endereços IP, que o destino está na mesma sub-rede. O envio é feito diretamente via switch, usando os endereços MAC.

- **Roteamento indireto:**  
  O remetente e o destinatário estão em redes diferentes. O host verifica, pela máscara e IPs, que o destino está fora da sua sub-rede. O pacote é enviado ao **gateway padrão** (roteador), que encaminha para a rede de destino.

---

**Referência:** Kurose, J. F., & Ross, K. W. *Redes de Computadores e a Internet: Uma Abordagem Top-Down*.