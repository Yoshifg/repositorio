+++
date = '2025-06-19T10:56:44-03:00'
draft = false
title = 'Fundamentos da Imagem Digital'
tags = 'Processamento Digital de Imagens'
+++
Resumo do conteúdo da apresentação "Fundamentos da Imagem Digital" ministrado pelo Professor Dr. Franklin César Flores sobre conceitos essenciais no processamento digital de imagens, desde a biologia da visão humana até a representação e relações entre pixels em imagens digitais.

---

### **Roteiro da Apresentação**

* A Visão Humana
* Sensores e Aquisição de Imagens
* Formação de Imagem
* Imagem Digital
* Amostragem e Quantização
* Relações entre Pixels

---

### **1. A Visão Humana**

O olho humano é revestido por três membranas: **córnea e esclera**, **coróide**, e a **retina**. A retina é a membrana mais interna e atua como o plano-imagem onde a luz forma a imagem, similar a um filme fotográfico.

A visão é possível pela distribuição de dois tipos de receptores de luz na retina:

**Cones:**
* Cerca de 6 a 7 milhões por olho
* Concentram-se na **fóvea** (porção central da retina)
* Muito sensíveis à cor
* Três categorias sensíveis à luz: vermelha (65%), verde (33%) e azul (2%)
* Permitem a **maior distinção de detalhes** (visão fotópica ou de luz clara)
* Cada cone está conectado à sua própria terminação nervosa

**Bastonetes:**
* Cerca de 75 a 150 milhões por olho
* Amplamente distribuídos na retina
* Fornecem uma imagem geral do campo de visão com **redução de detalhes**
* Não estão envolvidos na visualização de cores
* Sensíveis a baixos níveis de iluminação (visão escotópica)

A fóvea, com cerca de 1,5 mm de diâmetro, tem uma densidade de aproximadamente 150.000 cones por mm², totalizando cerca de 337.000 cones na região de maior acuidade visual. A percepção visual ocorre pela excitação desses receptores que transformam energia radiante em impulsos elétricos, decodificados pelo cérebro.

---

### **2. Sensores e Aquisição de Imagens**

Sensores convertem energia luminosa em imagens digitais. A energia recebida é transformada em tensão, que é então digitalizada.

**Os três principais arranjos de sensores são:**

1.  **Um único sensor:** Como o fotodiodo, utilizado na aquisição de imagens bidimensionais.

2.  **Sensores de linha:** Adquirem imagens em uma direção, e o movimento perpendicular gera a imagem na outra direção. São usados em configurações em anel para imagens médicas e industriais, como em:
    * Tomografia Axial Computadorizada (raios X)
    * Ressonância Magnética (rádio)
    * Tomografia por Emissão de Prótons (raios gama)

3.  **Sensores de área (matricial):** Predominantemente encontrados em câmeras digitais, com o sensor CCD (charge-coupled device) sendo um tipo comum.

---

### **3. Formação de Imagem**

Uma imagem é definida como uma função $f(x)$, onde $x$ é uma coordenada espacial, e sua amplitude é proporcional à energia irradiada.

A função $f(x)$ é caracterizada por dois componentes:
* **Iluminação** ($i(x)$): quantidade de luz que incide na cena
* **Refletância** ($r(x)$): quantidade de luz refletida pelos objetos

A imagem é o **produto dessas funções**: 
$$f(x) = i(x) \times r(x)$$

Onde:
* A iluminação $i(x)$ é não nula e finita: $0 < i(x) < \infty$
* A refletância $r(x)$ varia de 0 (absorção total) a 1 (refletância total)

O valor de $f(x)$ é a **intensidade** ou **nível de cinza**. A faixa de valores de $f(x)$ é $L_{min} \leq f(x) \leq L_{max}$. O intervalo $[L_{min}, L_{max}]$ é conhecido como **escala de cinza** e é comumente deslocado para $[0, L-1]$, onde 0 é preto e $L-1$ é branco, com valores intermediários sendo tons de cinza.

---

### **4. Imagem Digital**

Uma imagem contínua é uma função $f: \mathbb{R}^n \rightarrow \mathbb{R}^m$, com domínio espacial ($\mathbb{R}^n$) e contradomínio de cor ($\mathbb{R}^m$).

Uma imagem discreta é uma função $f: \mathbb{Z}^n \rightarrow \mathbb{Z}^m$. Uma **imagem digital** é uma imagem onde os valores de domínio e contradomínio são **finitos e discretos**. Imagens contínuas precisam ser discretizadas (digitalizadas).

**Exemplos de imagens digitais em relação ao domínio ($n$):**
* **Unidimensional (1D):** $n = 1$
* **Bidimensional (2D):** $n = 2$
* **Tridimensional (3D):** $n = 3$ (elementos são chamados de **Voxel**)
* **Vídeo Digital (2D + 1t):** $n = 2$ para espaço e $1$ para tempo. Uma imagem 2D em um instante $t$ é chamada de **quadro** (ou frame)

**Exemplos de imagens digitais em relação ao contradomínio ($m$):**
* **Imagem em tons de cinza:** $m = 1$
* **Imagem binária:** Caso particular de imagem em tons de cinza, $m = 1$
* **Imagem multiespectral/colorida:** $m = 3$ para espaços de cor. Imagens multiespectrais podem ter $m$ maior, como 10 para o Solar Dynamics Observatory

---

### **5. Amostragem e Quantização**

A conversão de uma imagem contínua para o formato digital envolve dois processos:

**Amostragem:**
* Digitalização do domínio espacial em uma matriz $n$-dimensional
* Uma imagem 2D pode ser representada por uma matriz $M \times N$

**Quantização:**
* Digitalização dos valores de amplitude (intensidade)
* Os níveis de intensidade geralmente são uma **potência inteira de 2** ($L = 2^k$)
* Imagens com $2^k$ níveis de cinza são chamadas de **imagens de k bits**
* O número de bits $b$ necessários para armazenar uma imagem digitalizada de dimensões $M \times N$ com $k$ bits por pixel é: $b = M \times N \times k$

**Resolução Espacial:**
* Medida do menor detalhe discernível na imagem
* Expressa em unidades espaciais como **Pixels Por Polegada (PPI)** ou **Dots Per Inch (DPI)**
* Exemplos de resoluções de mídia: Full HD (1920x1080) e 4K (3840x2160)

**Resolução de Intensidade:**
* A menor variação discernível de nível de intensidade
* O número de bits $k$ utilizado para quantizar os valores de intensidade denota esta resolução
* **8 bits (0-255)** é o uso mais comum
* **16 bits (0-65535)** também é utilizado

---

### **6. Relações entre Pixels**

**Vizinhança:**
* Define relações entre pixels considerando uma grade de pontos
* Exemplos em 2D: **vizinhança-4** (horizontal e vertical) e **vizinhança-8** (inclui diagonais)
* Em 3D (voxels): **vizinhança-6** e **vizinhança-26**

**Adjacência:**
* Definida pela vizinhança e por um conjunto $V$ de valores de intensidade
* Dois pixels $p$ e $q$ são adjacentes se ambos têm valores de intensidade em $V$ e $q$ pertence à vizinhança de $p$

**Caminho:**
* Uma sequência de pixels distintos adjacentes de um pixel $p$ a um pixel $q$

**Componente Conexa:**
* Um subconjunto de pixels onde existe um caminho entre qualquer par de pixels dentro do subconjunto

**Fronteira:**
* O conjunto de pontos de uma componente conexa que são adjacentes ao seu complemento (também chamado de borda ou contorno)

**Frente (foreground) e Fundo (background):**
* A frente da imagem é o conjunto de componentes conexas que não tocam as laterais da imagem
* O complemento deste conjunto define o fundo
* Um **buraco** é uma região de fundo que não está conectada às laterais da imagem

**Medidas de Distância:**
Funções que quantificam a distância entre dois pixels $p$ e $q$. As principais são:

* **Distância Euclidiana:** $D_e(p, q) = \sqrt{(x-s)^2 + (y-t)^2}$
* **Distância Quarteirão (City block, Manhattan):** $D_4(p, q) = |x-s| + |y-t|$
* **Distância Chessboard:** $D_8(p, q) = \max(|x-s|, |y-t|)$