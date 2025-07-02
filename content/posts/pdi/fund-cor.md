+++
date = '2025-06-21T10:56:44-03:00'
draft = false
title = 'Fundamentos de Cor'
tags = 'Processamento Digital de Imagens'
+++
Resumo do conteúdo apresentado nos slides da disciplina de Processamento Digital de Imagens, do Departamento de Informática da Universidade Estadual de Maringá, ministrada pelo Prof. Dr. Franklin César Flores sobre os fundamentos de cor em processamento digital de imagens.

---

### **Roteiro da Apresentação**

* Fundamentos Físicos e Perceptuais da Cor
* Caracterizando a Cor
* Modelos de Cor Digitais
* Conversões entre Modelos de Cor

---

### **1. Fundamentos Físicos e Perceptuais da Cor**

O estudo da cor é um pilar fundamental no campo do Processamento Digital de Imagens. Compreender como a cor é formada, percebida e representada digitalmente é essencial para qualquer pessoa que trabalhe com imagens.

O processamento de imagens coloridas pode ser dividido em duas áreas principais:
* **Processamento de imagens full-color:** Onde as imagens já são coloridas e são processadas como tal.
* **Processamento de pseudocores:** Onde atribuímos cores a imagens em tons de cinza para realçar detalhes e facilitar a análise visual.

**Base Física da Cor:**
A base para nossa compreensão da cor vem de observações físicas e experimentais. Em 1666, Isaac Newton demonstrou que um feixe de luz solar branca, ao passar por um prisma de vidro, se decompõe em um espectro contínuo de cores, do vermelho ao violeta.

* **Espectro Eletromagnético:** A luz que conseguimos ver é apenas uma pequena faixa de frequências dentro do vasto espectro eletromagnético. Nesse espectro visível, cada cor se mescla suavemente com a seguinte.
* **Reflexão e Percepção:** As cores que percebemos em um objeto são determinadas pela natureza da luz que ele reflete.
    * Um corpo que reflete a luz de forma balanceada em todos os comprimentos de onda visíveis é percebido como **branco**.
    * Um corpo que absorve a maioria da luz e favorece a reflexão de uma faixa de frequência específica nos parecerá colorido.
* **Luz Acromática vs. Cromática:** A luz sem cor é chamada de acromática (tons de cinza), enquanto a luz que abrange o espectro visível é chamada de cromática.

**Percepção Visual da Cor:**
Nossos olhos percebem as cores através de células chamadas **cones**. Existem três categorias de cones, com sensibilidades aproximadas a diferentes comprimentos de onda:
* ~65% dos cones são mais sensíveis à luz **vermelha**
* ~33% são mais sensíveis à luz **verde**
* ~2% são mais sensíveis à luz **azul**

Devido a essa característica biológica, vemos as cores como uma combinação das chamadas **cores primárias**: Vermelho (Red), Verde (Green) e Azul (Blue). A mistura aditiva dessas três cores primárias em intensidades iguais produz a luz branca.

---

### **2. Caracterizando a Cor: Brilho, Matiz e Saturação**

Qualquer cor pode ser caracterizada por três atributos principais:

1. **Brilho (Intensity):** Refere-se à intensidade da luz, sendo a componente acromática.
2. **Matiz (Hue):** É a cor pura dominante percebida (por exemplo, vermelho puro, amarelo, azul).
3. **Saturação (Saturation):** Descreve o quão "pura" uma cor é. É a quantidade de luz branca misturada a uma matiz. Uma cor altamente saturada tem pouca ou nenhuma mistura de branco.

A combinação de matiz e saturação é chamada de **cromaticidade**. Portanto, uma cor é definida por sua cromaticidade e seu brilho.

**O Diagrama de Cromaticidade CIE:**
Para padronizar a especificação de cores, a Comissão Internacional de Iluminação (CIE) definiu o **modelo XYZ**. As quantidades de vermelho (X), verde (Y) e azul (Z) necessárias para formar uma cor são chamadas de **valores de triestímulos**.

A partir desses valores, podemos calcular os **coeficientes tricromáticos** x, y e z, que especificam a cor de forma normalizada:

$$x = \frac{X}{X+Y+Z}$$

$$y = \frac{Y}{X+Y+Z}$$

$$z = \frac{Z}{X+Y+Z}$$

Como a soma `x + y + z` é sempre igual a 1, podemos representar qualquer cor usando apenas os coeficientes x e y. O coeficiente z pode ser derivado com `z = 1 - (x + y)`. Isso nos leva ao **diagrama de cromaticidade da CIE**, que mapeia todas as cores visíveis.

Um triângulo desenhado dentro deste diagrama, conectando três cores primárias, define um **gamute de cores** (ou gama). Este gamute representa o subconjunto de todas as cores que um determinado modelo (como o sRGB de monitores) pode reproduzir. Nenhum triângulo formado por três cores consegue abranger todas as cores visíveis pelo olho humano.

---

### **3. Modelos de Cor Digitais**

Modelos de cor, também chamados de espaços de cor, são sistemas de coordenadas tridimensionais que nos permitem especificar cores de forma padronizada. Cada cor é um ponto nesse espaço. Os modelos mais comuns são RGB, CMYK e HSI.

**Modelo RGB (Red, Green, Blue):**
O RGB é um **modelo aditivo**, usado em dispositivos que emitem luz, como monitores e telas de celular.
* **Componentes:** Vermelho (Red), Verde (Green) e Azul (Blue).
* **Representação:** O espaço de cores RGB é um cubo 3D.
    * A origem (0, 0, 0) é o **preto**.
    * O vértice oposto (1, 1, 1) é o **branco**.
    * As cores primárias (Vermelho, Verde, Azul) estão nos vértices (1,0,0), (0,1,0) e (0,0,1).
    * As cores secundárias (Ciano, Magenta, Amarelo) estão nos vértices (0,1,1), (1,0,1) e (1,1,0).
* **Profundidade de Pixel:** Uma imagem colorida no sistema RGB com 8 bits para cada um dos três canais (R, G e B) tem uma profundidade de 24 bits (3 x 8). Isso é conhecido como **true color** ou **full-color** e permite representar aproximadamente 16.7 milhões de cores (2²⁴).

**Modelo CMY(K) (Cyan, Magenta, Yellow, Black):**
O CMY é um **modelo subtrativo**, usado para impressão, onde os pigmentos sobre o papel subtraem (absorvem) a luz.
* **Componentes:** Ciano (Cyan), Magenta (Magenta) e Amarelo (Yellow).
* **Relação com RGB:** É o complemento do modelo RGB. O branco é a origem (0,0,0) e o preto é o ponto (1,1,1).
* **Por que o 'K' (Preto)?** O modelo CMYK adiciona um pigmento preto (Black) por três razões principais:
    1. A mistura de C+M+Y puros na prática resulta em um preto "sujo" ou turvo, não um preto profundo.
    2. Usar três tintas para criar o preto deposita uma quantidade excessiva de tinta no papel.
    3. A tinta preta é geralmente mais barata que as coloridas, reduzindo o custo de impressão.

**Modelo HSI (Hue, Saturation, Intensity):**
O HSI é um modelo de cor perceptual que se alinha melhor com a forma como os humanos descrevem as cores, sendo mais intuitivo. É um sistema aditivo.
* **Componentes:**
    * **Hue (Matiz):** A cor pura, representada como um ângulo em um círculo (Vermelho a 0°, Verde a 120°, Azul a 240°).
    * **Saturation (Saturação):** A pureza da cor, variando de 0 (cinza) no centro a 1 (cor pura) na borda do círculo.
    * **Intensity (Intensidade):** O brilho, que é um eixo vertical que vai de 0 (preto) a 1 (branco).

---

### **4. Conversão entre RGB e HSI**

Para converter uma cor do espaço RGB para o HSI, usamos as seguintes fórmulas:

**Intensidade (I):**
$$I = \frac{R+G+B}{3}$$

**Saturação (S):**
$$S = 1 - \frac{3 \cdot \min\{R,G,B\}}{R+G+B}$$

**Matiz (H):**
$$\theta = \cos^{-1}\left(\frac{\frac{1}{2}[(R-G)+(R-B)]}{\sqrt{(R-G)^2 + (R-B)(G-B)}}\right)$$


$$H = \begin{cases} \theta, & \text{se } B \le G \\ 360 - \theta, & \text{se } B > G \end{cases}$$

A conversão de HSI para RGB é mais complexa e depende do setor em que o ângulo H se encontra:

**Setor RG ($0^\circ \le H < 120^\circ$):**
$$B = I(1-S)$$
$$R = I \left[ 1 + \frac{S \cos H}{\cos(60^\circ - H)} \right]$$
$$G = 3I - (R+B)$$

**Setor GB ($120^\circ \le H < 240^\circ$):**
Primeiro, ajusta-se H: $H = H - 120^\circ$.
$$R = I(1-S)$$
$$G = I \left[ 1 + \frac{S \cos H}{\cos(60^\circ - H)} \right]$$
$$B = 3I - (R+G)$$

**Setor BR ($240^\circ \le H < 360^\circ$):**
Primeiro, ajusta-se H: $H = H - 240^\circ$.
$$G = I(1-S)$$
$$B = I \left[ 1 + \frac{S \cos H}{\cos(60^\circ - H)} \right]$$
$$R = 3I - (G+B)$$

> **Nota:** Cuidado com divisões por zero ao implementar estas conversões.

---

### **5. Outros Modelos de Cor Notáveis**

Existem muitos outros modelos de cor, cada um com uma finalidade específica:

* **Espaços Perceptuais:** Similares ao HSI, incluem **HSV** (Hue, Saturation, Value) e **HSL** (Hue, Saturation, Lightness).
* **Modelos Perceptualmente Uniformes:** Espaços onde a distância geométrica entre duas cores corresponde melhor à diferença percebida. Incluem **L*a*b*** e **L*u*v***.
* **Modelos para Televisão:** Otimizados para transmissão de sinal de TV, separando a luminância (brilho) da crominância (cor). Incluem **YCbCr**, **YIQ** e **YUV**.
