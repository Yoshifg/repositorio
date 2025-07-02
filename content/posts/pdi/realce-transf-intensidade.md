+++
date = '2025-06-24T10:56:44-03:00'
draft = false
title = 'Realce: Transformações de Intensidade'
tags = 'Processamento Digital de Imagens'
+++
Resumo do conteúdo da apresentação "Fundamentos da Imagem Digital" ministrado pelo Professor Dr. Franklin César Flores sobre conceitos essenciais no processamento digital de imagens, desde a biologia da visão humana até a representação e relações entre pixels em imagens digitais.

O realce de imagens é um conjunto de técnicas fundamentais no processamento digital de imagens (PDI) cujo objetivo é manipular uma imagem para torná-la mais adequada a uma aplicação específica. Seja para melhorar a visualização para um observador humano ou para pré-processar a imagem para uma etapa subsequente, como detecção de objetos, as transformações de intensidade são o ponto de partida mais poderoso e intuitivo.

Este artigo explora o processamento no **domínio espacial**, onde as operações são aplicadas diretamente sobre os pixels da imagem. A forma geral de uma transformação espacial é:

$$
g(x) = T[f(x)]
$$

Onde $f(x)$ é a imagem de entrada, $g(x)$ é a imagem processada, e $T$ é um operador. Focaremos no caso mais simples e comum: as **transformações de intensidade**, onde o operador $T$ atua em uma vizinhança de tamanho $1 \times 1$. Isso significa que o novo valor de um pixel depende **apenas** do seu valor original, caracterizando um processamento ponto a ponto.

### O Histograma: O DNA de uma Imagem

Antes de modificar uma imagem, precisamos entendê-la. A ferramenta mais importante para isso é o **histograma**.

O histograma de uma imagem digital é simplesmente um gráfico que mostra a frequência de cada nível de intensidade (ou tom de cinza). Para uma imagem com níveis de intensidade no intervalo $[0, L-1]$, o histograma é uma função $h(r_i) = n_i$, onde $r_i$ é o i-ésimo nível de intensidade e $n_i$ é o número de pixels na imagem com essa intensidade.

Podemos também **normalizar** o histograma dividindo cada contagem pelo número total de pixels da imagem ($M \times N$):

$$
p(r_i) = \frac{n_i}{MN}
$$

O valor $p(r_i)$ pode ser visto como uma estimativa da probabilidade de ocorrência do nível de cinza $r_i$.

A forma do histograma nos dá pistas valiosas sobre a imagem:
* **Brilho**: É a luminosidade geral da imagem. Um histograma concentrado à esquerda (valores baixos) indica uma imagem escura. Um histograma concentrado à direita (valores altos) indica uma imagem clara.
* **Contraste**: É a diferença entre os valores mais claros e mais escuros. Um histograma estreito, concentrado em uma pequena faixa de cinzas, indica uma imagem de baixo contraste. Um histograma bem distribuído por toda a faixa de intensidades indica uma imagem de alto contraste.

Com esse entendimento, podemos agora explorar funções de transformação para manipular o brilho e o contraste de forma controlada.

### Funções de Transformação de Intensidade

Uma função de transformação de intensidade, $s = T[r]$, mapeia cada nível de cinza de entrada $r$ para um novo nível de cinza de saída $s$.

#### 1. Negativo da Imagem (Inversão)

Esta é uma das transformações mais simples. Ela inverte os níveis de intensidade, transformando preto em branco, branco em preto e todos os tons intermediários. É útil para realçar detalhes brancos ou cinzas embutidos em regiões escuras.

$$
T[i] = (L-1) - i
$$

Onde $L-1$ é o valor máximo de intensidade (por exemplo, 255 para uma imagem de 8 bits).

#### 2. Ajuste de Brilho

Para clarear ou escurecer uma imagem, simplesmente adicionamos ou subtraímos um valor constante $b$ de cada pixel.

$$
T[i] = i \pm b
$$

Na prática, precisamos garantir que o resultado permaneça no intervalo válido $[0, L-1]$. Isso é feito "cortando" (clipping) os valores:
* **Aumento de Brilho**: $T[i] = \min\{i + b, L-1\}$
* **Diminuição de Brilho**: $T[i] = \max\{i - b, 0\}$

#### 3. Ajuste de Contraste (Alargamento e Compressão)

O contraste pode ser ajustado com uma transformação linear. Uma inclinação maior que 45° ($>1$) aumenta o contraste, enquanto uma inclinação menor (<1) o diminui.

A forma mais comum de aumento de contraste é o **alargamento de contraste** ou **normalização do histograma**. A ideia é pegar a faixa de intensidades que a imagem realmente utiliza, `[min(f), max(f)]`, e esticá-la para ocupar toda a faixa disponível, `[0, L-1]`.

$$
T[i] = \left\lfloor \frac{i - \min(f)}{\max(f) - \min(f)} \cdot (L-1) \right\rfloor
$$

Essa técnica é extremamente eficaz para imagens de baixo contraste.

#### 4. Limiarização (Thresholding)

A limiarização é uma transformação que converte uma imagem em tons de cinza para uma imagem binária (preto e branco). Escolhemos um limiar $t$ e a regra é simples:

$$
T[i] = \begin{cases} L-1, & \text{se } i \ge t \\ 0, & \text{caso contrário} \end{cases}
$$

A grande questão é: **como escolher o valor ideal de $t$?**
* **Manual**: O usuário escolhe o valor.
* **Automática**: Algoritmos podem encontrar um limiar ótimo. Um dos mais famosos é o **Método de Otsu**, que escolhe o limiar que melhor separa os pixels em duas classes (fundo e objeto), minimizando a variância dentro de cada classe.

#### 5. Correção Gama (Transformação de Potência)

A correção gama é uma transformação não-linear poderosa, definida por:

$$
T[i] = c \cdot i^\gamma
$$

Onde $c$ é uma constante de normalização. O comportamento da função depende do valor de $\gamma$:
* **$\gamma > 1$**: Mapeia tons escuros para valores ainda mais escuros. Comprime a faixa de tons escuros e expande a faixa de tons claros.
* **$\gamma < 1$**: Mapeia tons escuros para valores mais claros. Expande a faixa de tons escuros e comprime a de tons claros. Isso é excelente para realçar detalhes em áreas subexpostas (sombrias) de uma imagem.

### Equalização do Histograma

A equalização do histograma é uma técnica automática e robusta para aumento de contraste. Seu objetivo é redistribuir os níveis de intensidade de modo que o histograma da imagem resultante seja o mais plano (ou uniforme) possível. Isso força os pixels a ocuparem toda a faixa de tons de cinza, maximizando o contraste.

A função de transformação é derivada do **histograma acumulado** da imagem. O histograma acumulado, $h_{acc}(i)$, para um dado nível de cinza $i$, é a soma de todas as contagens do histograma desde o nível 0 até $i$.

$$
h_{acc}(i) = \sum_{c=0}^{i} h(c)
$$

A função de transformação para a equalização é então o histograma acumulado normalizado:

$$
T[i] = k \cdot \frac{h_{acc}(i)}{MN}
$$

Onde $k = L-1$ e $MN$ é o número total de pixels. Em regiões de alta frequência de pixels no histograma original, a função de transformação terá uma inclinação maior, "esticando" mais o contraste nessas áreas.

### Otimização com Look-Up Tables (LUTs)

Calcular a transformação para cada pixel de uma imagem grande pode ser computacionalmente caro. Se temos uma imagem de $1000 \times 1000$ pixels, realizamos a operação um milhão de vezes.

Uma abordagem muito mais eficiente é usar uma **Look-Up Table (LUT)**. Uma LUT é simplesmente um vetor (array) onde pré-calculamos o resultado da transformação para todos os $L$ níveis de intensidade possíveis (geralmente 256).

O processo se torna:
1.  **Criação da LUT (cálculo prévio)**: Crie um array `T` de tamanho $L$. Para cada `i` de $0$ a $L-1$, calcule `T[i] = transformação(i)`. Esta etapa executa apenas $L$ operações.
2.  **Aplicação**: Varra a imagem. Para cada pixel com valor `f[i, j]`, o novo valor é simplesmente `g[i, j] = T[f[i, j]]`. Esta etapa é uma busca rápida na tabela, muito mais eficiente que um cálculo matemático.

Como geralmente $L \ll MN$, o ganho de performance é imenso.

### Leitura Suplementar

Para aprofundar, considere explorar os seguintes tópicos:
* Equalização Local de Histograma (adapta o realce a diferentes regiões da imagem).
* Especificação do Histograma (transformar uma imagem para que ela tenha um histograma específico).
* Limiarização com múltiplos limiares.