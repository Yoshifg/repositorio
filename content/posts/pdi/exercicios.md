+++
date = '2025-07-02T10:56:44-03:00'
draft = false
title = 'Resolução de Exercícios sobre PDI'
tags = 'Processamento Digital de Imagens'
+++
## 1. Descreva o sistema de cor RGB, considerando a representação das imagens em profundidade de 24-bits
Em uma representação de **24-bits**, cada pixel é composto por três componentes de 8 bits cada:

- **Red (R)**: 8 bits, variando de 0 a 255 (256 valores possíveis)
- **Green (G)**: 8 bits, variando de 0 a 255 (256 valores possíveis)  
- **Blue (B)**: 8 bits, variando de 0 a 255 (256 valores possíveis)

O **total** é de 24 bits por pixel, permitindo **16.777.216 cores diferentes** (256³), com valores variando de (0,0,0) até (255,255,255).

#### Representação na Memória

Cada pixel ocupa **3 bytes** na memória:
- **Byte 1**: Componente vermelha (R)
- **Byte 2**: Componente verde (G) 
- **Byte 3**: Componente azul (B)

---
### 2. Sobre resolução de imagens:
a) O que é resolução de intensidade e como ela pode ser medida

Resolução de intensidade (ou resolução radiométrica) é o número de níveis diferentes de intensidade (tons de cinza ou cores) que cada pixel de uma imagem pode representar.

Ela é geralmente medida em bits por pixel (bpp). Por exemplo:
- 8 bits por pixel → 256 níveis (0 a 255).
- 4 bits por pixel → 16 níveis (0 a 15).


b) Qual é o número minímo de bits necessários para armazenar uma imagem com 100 pixels de largura e 100 pixels de altura e com valores de intensidade no intervalo [0, 15]?
- Cada pixel tem intensidade no intervalo [0, 15], ou seja, 16 níveis, o que requer 4 bits por pixel (pois $2^4 = 16$).
- A imagem tem: 100 pixels x 100 pixels = 10000 pixels.
- Logo, o número total de bits necessários é: 10000 x 4 = 40000 pixels

---

## 3. Explique a influência da inclinação da reta em LUTs representados por funções lineares quando aplicados como funções de transformações de intensidade

Em transformações lineares de intensidade, a **Look-Up Table (LUT)** é representada por uma função da forma:

$$
T[i] = a \cdot i + b
$$

Onde:
- $i$ é o valor de intensidade de entrada (0 a 255)
- $a$ é o **coeficiente angular** (inclinação da reta)
- $b$ é o **coeficiente linear** (intercepto no eixo y)

#### Influência da Inclinação ($a$)

A inclinação $a$ determina o **contraste** da transformação:

**Quando $a > 1$:**
- A reta tem inclinação **acentuada**
- **Aumenta o contraste** da imagem
- Diferenças pequenas entre pixels são **amplificadas**
- Pixels próximos ficam mais distintos visualmente
- Exemplo: $a = 1.5$ transforma uma diferença de 10 níveis em 15 níveis

**Quando $a = 1$:**
- A reta tem inclinação de **45 graus**
- **Mantém o contraste** original
- Transformação é apenas um deslocamento (se $b \neq 0$)
- Função identidade quando $b = 0$

**Quando $0 < a < 1$:**
- A reta tem inclinação **suave**
- **Reduz o contraste** da imagem
- Diferenças entre pixels são **comprimidas**
- Imagem fica com aparência mais "achatada"
- Exemplo: $a = 0.5$ transforma uma diferença de 20 níveis em 10 níveis

**Quando $a < 0$:**
- A reta tem inclinação **negativa**
- **Inverte a imagem** (negativo)
- Pixels claros tornam-se escuros e vice-versa
- Também pode alterar o contraste dependendo do valor absoluto de $a$

#### Considerações Práticas

**Saturação de Valores:**
- Valores resultantes fora da faixa [0, 255] devem ser **truncados**
- $T[i] < 0$ → $T[i] = 0$
- $T[i] > 255$ → $T[i] = 255$

**Eficiência Computacional:**
- A LUT pré-calcula todos os 256 valores possíveis
- Aplicação da transformação torna-se uma simples **busca em array**
- Muito mais eficiente que calcular $a \cdot i + b$ para cada pixel

**Aplicações Comuns:**
- $a > 1$: Realçar detalhes em imagens de baixo contraste
- $a < 1$: Suavizar imagens com contraste excessivo
- $a = -1, b = 255$: Criar negativo da imagem