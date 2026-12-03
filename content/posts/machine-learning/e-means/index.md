+++
date = '2026-12-01T09:36:12-03:00'
draft = false
title = 'e-means'
description = "Desenvolvimento do algoritmo e-means, passando pela evolução dos algoritmos a partir do k-means de Lloyd."
tags = ["Machine Learning", "Statistical Learning", "Clusterização"]
categories = ["Machine Learning"]
featured = true
+++
# K-MEANS

Dado um dataset $X = \{x_1, x_2, \dots, x_n\} \subset \mathbb{R}^d$ e um inteiro $k$, o K-Means tem como objetivo encontrar o conjunto de $k$ centroides $C = \{c_1, c_2, \dots, c_k\}$ que minimiza a distância quadrática média entre as amostras e seu centroide mais próximo.

$$
\text{MSE}(X,C) = \frac{1}{n} \sum_{i=1}^{n} \lVert x_i - c_{a(i)} \rVert^2
$$

Onde:

$$
a(i) = \arg\min_{j \in \{1,\dots,k\}} \lVert x_i - c_j \rVert^2
$$

- $n$: número de amostras do dataset;
- $d$: dimensionalidade das amostras;
- $k$: número de centroides;
- $a(i)$: índice do centroide mais próximo da amostra $x_i$.

A função objetivo também pode ser expressa pela WCSS (Within-Cluster Sum of Squares), conhecida como inércia:

$$
\text{WCSS}(X,C) = n \cdot \text{MSE}(X,C)
$$

Como $n$ é constante, minimizar a MSE é equivalente a minimizar a WCSS.

Esse problema tem aplicações em clusterização, compressão, indexação para recuperação, segmentação de imagens e curadoria de dados, entre outros.

Ao longo do tempo, diferentes algoritmos foram desenvolvidos para resolver esse mesmo problema de otimização. As principais diferenças entre essas abordagens estão na quantidade de amostras processadas a cada iteração, na frequência de atualização dos centroides e na estratégia utilizada para atualizá-los.

## FULL-BATCH K-MEANS (1982)

Também chamado de Algoritmo de Lloyd, inicialmente desenvolvido em 1957 e publicado em 1982, o Full-Batch K-Means representa a abordagem clássica de otimização da função objetivo do K-Means.

Sua principal característica é utilizar todas as $n$ amostras do dataset antes de realizar uma atualização dos centroides.

### Algoritmo

Dado um conjunto inicial de centroides $C^{(0)}$, o algoritmo realiza um processo iterativo de otimização alternada, composto por duas etapas principais:

#### 1. Atribuição (Assignment Step)

Na iteração $t$, cada amostra é atribuída ao centroide mais próximo:

$$
a^{(t)}(i) = \arg\min_{j \in \{1,\dots,k\}}
\lVert x_i - c_j^{(t)} \rVert^2
$$

A partir dessas atribuições, define-se o conjunto de amostras pertencentes ao cluster $j$:

$$
S_j^{(t)} = \{x_i \in X : a^{(t)}(i)=j\}
$$

Nessa etapa, os centroides permanecem fixos, enquanto as atribuições são atualizadas de forma a minimizar a MSE para a configuração atual de centroides.

#### 2. Atualização (Update Step)

Mantendo as atribuições fixas, cada centroide é recalculado a partir da média aritmética das amostras pertencentes ao respectivo cluster:

$$
c_j^{(t+1)} =
\frac{1}{|S_j^{(t)}|}
\sum_{x_i \in S_j^{(t)}} x_i
$$

A média aritmética é utilizada porque corresponde ao ponto que minimiza a soma das distâncias euclidianas quadráticas entre as amostras de um conjunto.

As etapas de atribuição e atualização são repetidas até que um critério de parada seja atingido.

### Complexidade Computacional

Na etapa de atribuição, cada uma das $n$ amostras deve ser comparada com os $k$ centroides. Como cada cálculo de distância envolve $d$ dimensões, a complexidade dessa etapa é:

$$
O(nkd)
$$

Na etapa de atualização, são calculadas as médias das amostras atribuídas a cada cluster, resultando em uma complexidade de:

$$
O(nd+kd)
$$

Como a etapa de atribuição domina o custo computacional, a complexidade por iteração é:

$$
O(nkd)
$$

No Full-Batch K-Means, cada iteração corresponde a uma passagem completa pelo dataset, denominada época (epoch).

Considerando $T$ épocas, a complexidade computacional total da otimização é:

$$
O(Tnkd)
$$

Embora o custo cresça linearmente em relação a cada uma dessas variáveis quando as demais permanecem constantes, o crescimento simultâneo do número de amostras, centroides e dimensões pode tornar o algoritmo computacionalmente custoso.

Além disso, cada atualização dos centroides exige uma passagem completa pelo dataset, mesmo quando apenas uma pequena parcela das amostras muda de cluster.

### Convergência e Mínimos Locais

Uma propriedade do Algoritmo de Lloyd é que a função objetivo é monotonicamente não crescente:

$$
\text{MSE}(X,C^{(t+1)})
\leq
\text{MSE}(X,C^{(t)})
$$

Isso ocorre porque cada etapa minimiza a função objetivo em relação a um conjunto de variáveis, mantendo o outro fixo.

Como a MSE é limitada inferiormente por zero e existe um número finito de possíveis atribuições das amostras, o algoritmo converge em um número finito de iterações, sob condições adequadas de tratamento de empates e clusters vazios.

Entretanto, a convergência não garante que o conjunto de centroides encontrado corresponda ao mínimo global da função objetivo.

O problema pode ser reescrito como:

$$
\min_C \frac{1}{n}
\sum_{i=1}^{n}
\min_{j \in \{1,\dots,k\}}
\lVert x_i-c_j \rVert^2
$$

Embora a otimização dos centroides para atribuições fixas seja um problema convexo, a otimização conjunta das atribuições e dos centroides não é convexa.

Consequentemente, diferentes configurações iniciais de centroides podem conduzir o algoritmo a diferentes mínimos locais.

Uma configuração pode ser estável em relação às etapas de atribuição e atualização, mesmo quando existe outra configuração de centroides capaz de produzir uma MSE inferior.

Como o Algoritmo de Lloyd realiza apenas atualizações que mantêm ou reduzem a função objetivo, ele não possui um mecanismo explícito para escapar dessas configurações estáveis.

### Critérios de Parada

Apesar da garantia teórica de convergência em um número finito de iterações, não existe garantia de que essa convergência ocorrerá em um número computacionalmente viável de épocas.

Na prática, são utilizados critérios de parada como:

- Estabilidade das atribuições entre épocas consecutivas;
- Deslocamento dos centroides inferior a uma tolerância estabelecida;
- Variação da MSE inferior a uma tolerância estabelecida;
- Número máximo de épocas.

O critério baseado na variação da função objetivo pode ser expresso como:

$$
|\text{MSE}(X,C^{(t+1)}) -
\text{MSE}(X,C^{(t)})| < \epsilon
$$

Onde $\epsilon$ representa a tolerância estabelecida.

Limitar o número de épocas permite controlar o orçamento computacional da otimização. Entretanto, caso esse limite seja atingido antes da convergência, o algoritmo pode retornar uma solução que ainda não corresponde a um mínimo local.

### Limitações

As principais limitações do Full-Batch K-Means estão associadas à dependência da inicialização dos centroides, à possibilidade de convergência para mínimos locais e ao elevado custo computacional por atualização.

Enquanto métodos como o K-Means++ (Arthur e Vassilvitskii, 2007) procuram melhorar a inicialização dos centroides, outras abordagens procuram modificar o próprio processo de otimização.

Uma dessas abordagens consiste em substituir as atualizações realizadas sobre o dataset completo por atualizações mais frequentes, utilizando pequenos subconjuntos de amostras.

Essa estratégia deu origem ao Mini-Batch K-Means.

## MINI-BATCH K-MEANS (2010)

Proposto por Sculley (2010), o Mini-Batch K-Means surge como uma alternativa ao Full-Batch K-Means para problemas de clusterização em larga escala.

O objetivo permanece o mesmo: encontrar um conjunto de centroides $C$ que minimize a $\text{MSE}(X,C)$.

Entretanto, em vez de utilizar todas as amostras a cada iteração, o algoritmo realiza atualizações incrementais a partir de subconjuntos do dataset, denominados mini-batches.

Dado um mini-batch $B^{(t)} \subseteq X$, de tamanho $b$:

$$
|B^{(t)}| = b, \qquad b \ll n
$$

Cada atualização passa a depender apenas das amostras contidas nesse subconjunto.

Dessa forma, os centroides podem ser atualizados diversas vezes durante uma única passagem pelo dataset.

### Algoritmo

#### 1. Atribuição (Assignment Step)

Assim como no Full-Batch K-Means, cada amostra é atribuída ao centroide mais próximo.

Entretanto, essa operação é realizada apenas para as amostras pertencentes ao mini-batch atual:

$$
a^{(t)}(i) = \arg\min_{j \in \{1,\dots,k\}}
\lVert x_i-c_j^{(t)} \rVert^2,
\qquad x_i \in B^{(t)}
$$

Define-se o subconjunto de amostras do mini-batch atribuídas ao cluster $j$:

$$
S_j^{(t)} =
\{x_i \in B^{(t)} : a^{(t)}(i)=j\}
$$

#### 2. Atualização (Update Step)

Como o mini-batch representa apenas uma parcela do dataset, substituir diretamente os centroides pela média das amostras do batch poderia produzir atualizações excessivamente instáveis.

Por esse motivo, os centroides são atualizados de forma incremental, incorporando as informações do mini-batch atual às informações acumuladas nas iterações anteriores.

Seja $N_j^{(t)}$ o número acumulado de amostras atribuídas ao cluster $j$ até a iteração anterior, e $m_j^{(t)}$ o número de amostras atribuídas a esse cluster no mini-batch atual:

$$
m_j^{(t)} = |S_j^{(t)}|
$$

O contador acumulado é atualizado como:

$$
N_j^{(t+1)} = N_j^{(t)} + m_j^{(t)}
$$

Para $m_j^{(t)}>0$, define-se a média das amostras do cluster no mini-batch:

$$
\bar{x}_j^{(t)} =
\frac{1}{m_j^{(t)}}
\sum_{x_i \in S_j^{(t)}} x_i
$$

A atualização incremental do centroide pode ser expressa como:

$$
c_j^{(t+1)} =
(1-\eta_j^{(t)})c_j^{(t)}
+\eta_j^{(t)}\bar{x}_j^{(t)}
$$

Onde a taxa de atualização efetiva do cluster é:

$$
\eta_j^{(t)} =
\frac{m_j^{(t)}}{N_j^{(t+1)}}
$$

Caso nenhuma amostra seja atribuída ao cluster no mini-batch atual, seu centroide permanece inalterado.

### Complexidade Computacional

Como apenas $b$ amostras são processadas a cada iteração, a complexidade da etapa de atribuição passa a ser:

$$
O(bkd)
$$

Considerando $b \ll n$, o custo computacional de uma atualização é significativamente inferior ao do Full-Batch K-Means.

Entretanto, é importante distinguir iteração de época.

Enquanto no Full-Batch K-Means uma iteração corresponde a uma época, no Mini-Batch K-Means são realizadas aproximadamente:

$$
\left\lceil \frac{n}{b} \right\rceil
$$

iterações por época, considerando uma passagem pelo dataset dividido em mini-batches.

Dessa forma, a complexidade dominante por época permanece:

$$
O(nkd)
$$

E, considerando $T$ épocas:

$$
O(Tnkd)
$$

Portanto, o principal ganho do Mini-Batch K-Means não está necessariamente na redução da complexidade assintótica por época, mas na possibilidade de atualizar os centroides com maior frequência e alcançar soluções satisfatórias processando menos amostras.

### Convergência e Limitações

Diferentemente do Full-Batch K-Means, as atualizações do Mini-Batch K-Means são realizadas com base em estimativas parciais do dataset.

Consequentemente, não existe garantia de redução monotônica da MSE calculada sobre todo o dataset a cada iteração:

$$
\text{MSE}(X,C^{(t+1)})
\not\leq
\text{MSE}(X,C^{(t)})
$$

Essa natureza estocástica pode permitir que o algoritmo explore diferentes configurações de centroides, mas também pode introduzir instabilidade no processo de otimização.

Outra limitação está associada à taxa de atualização acumulativa.

À medida que novas amostras são processadas, o contador $N_j$ cresce e, para um tamanho de batch fixo, a taxa de atualização $\eta_j$ tende a diminuir.

Consequentemente, os centroides tornam-se progressivamente menos sensíveis às novas amostras.

Além disso, as informações acumuladas nas primeiras iterações continuam influenciando os centroides, mesmo quando foram obtidas a partir de configurações iniciais pouco representativas.

Surge, portanto, uma questão:

Como preservar a eficiência das atualizações por mini-batches sem acumular indefinidamente a influência das atribuições realizadas nas iterações anteriores?

Uma alternativa consiste em substituir as médias acumulativas por médias móveis exponenciais, permitindo controlar a influência das informações históricas sobre as atualizações atuais.

Essa é a principal ideia por trás do E-Means.

## E-MEANS (2026)

Proposto por Bessa et al. (2026), o E-Means representa uma evolução das estratégias de otimização por mini-batches aplicadas ao problema do K-Means.

Assim como as abordagens anteriores, seu objetivo permanece:

$$
\min_C \text{MSE}(X,C)
$$

A principal diferença está na utilização de médias móveis exponenciais (Exponential Moving Averages — EMA) para atualizar os centroides, substituindo a acumulação uniforme das informações históricas por uma acumulação com decaimento exponencial.

### Algoritmo

#### 1. Atribuição (Assignment Step)

Assim como no Mini-Batch K-Means, as amostras são processadas em subconjuntos de tamanho $b$:

$$
a^{(t)}(i) = \arg\min_{j \in \{1,\dots,k\}}
\lVert x_i-c_j^{(t)} \rVert^2,
\qquad x_i \in B^{(t)}
$$

Para cada cluster $j$, são calculadas duas estatísticas referentes ao mini-batch atual:

- $m_j^{(t)}$: quantidade de amostras atribuídas ao cluster;
- $q_j^{(t)}$: soma vetorial dessas amostras.

$$
m_j^{(t)} = |S_j^{(t)}|
$$

$$
q_j^{(t)} =
\sum_{x_i \in S_j^{(t)}} x_i
$$

#### 2. Atualização (Update Step)

Para cada cluster, o algoritmo mantém duas estatísticas históricas:

- $N_j$: média móvel da quantidade de amostras;
- $Q_j$: média móvel da soma vetorial das amostras.

Essas estatísticas são atualizadas a partir de uma taxa de atualização $\alpha^{(t)}$:

$$
N_j^{(t+1)} =
(1-\alpha^{(t)})N_j^{(t)}
+\alpha^{(t)}m_j^{(t)}
$$

$$
Q_j^{(t+1)} =
(1-\alpha^{(t)})Q_j^{(t)}
+\alpha^{(t)}q_j^{(t)}
$$

O centroide é então obtido pela razão entre essas estatísticas:

$$
c_j^{(t+1)} =
\frac{Q_j^{(t+1)}}{N_j^{(t+1)}}
$$

Diferentemente da média acumulativa utilizada no Mini-Batch K-Means, a EMA permite reduzir progressivamente a influência das atribuições anteriores.

### Decaimento Exponencial

Considerando uma taxa de atualização constante $\alpha$, uma informação incorporada à média móvel há $r$ iterações recebe um peso proporcional a:

$$
\alpha(1-\alpha)^r
$$

Como $0<\alpha\leq1$, a influência dessa informação diminui exponencialmente ao longo das iterações.

Esse mecanismo permite controlar o equilíbrio entre:

- Preservação das informações históricas;
- Sensibilidade às informações dos mini-batches recentes;
- Estabilidade das atualizações dos centroides.

Valores maiores de $\alpha$ tornam as estatísticas mais sensíveis aos batches recentes, enquanto valores menores produzem atualizações mais suaves.

No E-Means, essa taxa pode variar ao longo da otimização, permitindo maior capacidade de adaptação nas etapas iniciais e maior estabilidade nas etapas finais.

### Estratégias Complementares de Otimização

Além da utilização de médias móveis exponenciais, o E-Means incorpora mecanismos complementares para melhorar a eficiência da otimização:

- Inicialização dos centroides e de suas estatísticas;
- Redução programada da taxa de atualização (learning rate scheduling);
- Recuperação de clusters vazios ou pouco representados (dead-cluster revival);
- Refinamento dos centroides ao final da otimização;
- Leis de escala (scaling laws) para estimar o tamanho do mini-batch e a taxa inicial de atualização.

Essas estratégias procuram equilibrar a velocidade de adaptação dos centroides, a estabilidade da otimização e a qualidade da solução encontrada.

### Complexidade Computacional

Considerando atribuições exatas, a complexidade dominante por iteração permanece:

$$
O(bkd)
$$

Para uma passagem completa pelo dataset:

$$
O(nkd)
$$

E, considerando $T$ épocas:

$$
O(Tnkd)
$$

Assim como no Mini-Batch K-Means, a principal vantagem não está na alteração da complexidade assintótica por época, mas na eficiência com que cada época contribui para a redução da função objetivo.

Nos experimentos apresentados por Bessa et al. (2026), o E-Means superou a qualidade obtida pelo Algoritmo de Lloyd após 25 épocas utilizando entre 1,4 e 2,6 épocas em diferentes datasets de embeddings.

Os resultados indicam que mudanças na estratégia de atualização dos centroides podem reduzir substancialmente o orçamento computacional necessário para atingir determinado valor de MSE.

Entretanto, esses ganhos são resultados empíricos e não representam uma garantia universal para qualquer distribuição de dados ou configuração do problema.

## EVOLUÇÃO DAS ESTRATÉGIAS DE OTIMIZAÇÃO

As três abordagens procuram minimizar a mesma função objetivo:

$$
\min_C \text{MSE}(X,C)
$$

A evolução entre elas está fundamentalmente associada à maneira como as informações das amostras são utilizadas para atualizar os centroides.

| Característica | Full-Batch K-Means | Mini-Batch K-Means | E-Means |
|---|---|---|---|
| Publicação | 1982 | 2010 | 2026 |
| Amostras por iteração | $n$ | $b$ | $b$ |
| Atualizações por época | $1$ | $\lceil n/b \rceil$ | $\lceil n/b \rceil$ |
| Atualização | Média exata | Média acumulativa | Média móvel exponencial |
| Informações históricas | Não acumula | Acumula indefinidamente | Acumula com decaimento |
| Complexidade por iteração | $O(nkd)$ | $O(bkd)$ | $O(bkd)$ |
| Complexidade dominante por época | $O(nkd)$ | $O(nkd)$ | $O(nkd)$ |
| Redução monotônica da MSE por iteração | Sim | Não garantida | Não garantida |

O Full-Batch K-Means prioriza a precisão de cada atualização, utilizando todas as amostras do dataset.

O Mini-Batch K-Means prioriza a frequência e o menor custo individual das atualizações, utilizando subconjuntos de amostras.

O E-Means procura aprimorar a qualidade dessas atualizações incrementais, controlando a influência das informações históricas e reduzindo o número de épocas necessário para alcançar determinada qualidade de clusterização.

Portanto, essa evolução não representa uma mudança no problema matemático original, mas um aprimoramento progressivo das estratégias utilizadas para resolvê-lo.

## REFERÊNCIAS

- LLOYD, S. P. Least Squares Quantization in PCM. 1982. https://doi.org/10.1109/TIT.1982.1056489

- ARTHUR, D.; VASSILVITSKII, S. k-means++: The Advantages of Careful Seeding. 2007. https://dl.acm.org/doi/10.5555/1283383.1283494

- SCULLEY, D. Web-Scale K-Means Clustering. 2010. https://doi.org/10.1145/1772690.1772862

- BESSA, S. et al. e-means: outperforming k-means (in one-tenth the epochs). 2026. https://arxiv.org/abs/2611.09501
