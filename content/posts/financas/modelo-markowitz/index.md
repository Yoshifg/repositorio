+++
date = '2025-10-25T15:05:30-03:00'
draft = false
title = 'A Teoria de Seleção de Portfólios de Markowitz'
tags = ["Finanças", "Investimentos", "Portfolio", "Markowitz", "MPT"]
categories = ["Finanças Quantitativas"]
description = "Uma análise formal do Modelo de Markowitz, o arcabouço seminal da Teoria Moderna do Portfólio (MPT) que quantificou os princípios da diversificação e otimização de carteiras."
featured = true
+++

## Introdução ao Modelo de Markowitz

O Modelo de Markowitz, formalmente conhecido como **Teoria Moderna do Portfólio (MPT)**, constitui um arcabouço seminal no campo das finanças. Desenvolvido em 1952 por Harry Markowitz, trabalho pelo qual foi laureado com o Prêmio Nobel de Ciências Econômicas, o modelo estabelece uma estrutura matemática para a alocação de ativos, visando a otimização de carteiras de investimentos sob a ótica de maximizar o retorno esperado para um nível de risco pré-determinado.

A contribuição central de Markowitz não reside meramente na sugestão da diversificação, mas na **formalização matemática da diversificação eficiente**. Ele foi pioneiro ao quantificar o risco de um portfólio não como a simples média ponderada dos riscos dos ativos componentes, mas como uma função que depende crucialmente da covariância entre eles.

## Componentes Fundamentais do Modelo Média-Variância

O modelo é frequentemente designado como "modelo média-variância", pois opera sobre três parâmetros estatísticos principais:

### 1. Retorno Esperado ($E(R)$)

O retorno esperado de um portfólio ($E(R_p)$) é definido como a média ponderada dos retornos esperados ($E(R_i)$) dos $n$ ativos individuais que o compõem, onde $w_i$ representa o peso alocado ao ativo $i$.

A formulação matemática é:

$$
E(R_p) = \sum_{i=1}^{n} w_i E(R_i)
$$

Sujeito à restrição de que a soma dos pesos deve ser unitária: $\sum_{i=1}^{n} w_i = 1$.

### 2. Risco (Variância / Desvio Padrão - $\sigma$)

A mensuração do risco é o aspecto central do modelo. O risco do portfólio é quantificado pela **variância ($\sigma_p^2$)** (ou seu equivalente, o desvio padrão, $\sigma_p$) dos seus retornos. A variância não é uma agregação linear dos riscos individuais, mas incorpora a inter-relação entre os ativos através de suas **covariâncias**.

Para um portfólio de dois ativos (A e B), a variância é expressa como:

$$
\sigma_p^2 = w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2 w_A w_B \rho_{AB} \sigma_A \sigma_B
$$

Onde:
* $\sigma_p^2$: Variância total do portfólio.
* $w_A, w_B$: Pesos (proporções) dos ativos A e B.
* $\sigma_A^2, \sigma_B^2$: Variâncias individuais dos ativos A e B.
* $\rho_{AB}$: **Coeficiente de correlação** entre os retornos de A e B.

### 3. Correlação ($\rho$)

A correlação ($\rho$) é a variável-chave que permite os ganhos da diversificação. Ela mensura o grau de interdependência linear entre os retornos de dois ativos, assumindo valores no intervalo $[-1, +1]$:

* **$\rho = +1$ (Correlação Positiva Perfeita):** Os retornos dos ativos movem-se em perfeita sincronia. Neste cenário, a diversificação não mitiga o risco da carteira.
* **$\rho < +1$ (Correlação Imperfeita):** Os retornos não se movem de forma perfeitamente síncrona.
* **$\rho = 0$ (Não Correlacionados):** O movimento de um ativo não possui relação linear com o outro. A diversificação reduz o risco.
* **$\rho = -1$ (Correlação Negativa Perfeita):** Os retornos movem-se em direções perfeitamente opostas. Este é o cenário ótimo de diversificação, possibilitando, teoricamente, a construção de uma carteira com risco nulo.

O modelo de Markowitz demonstra formalmente que, ao combinar ativos com correlação inferior a +1, um investidor pode **reduzir o risco idiossincrático total do portfólio sem detrimento do retorno esperado**.

## A Fronteira Eficiente

O objetivo do modelo não é prescrever um portfólio único, mas identificar um conjunto de soluções ótimas. Ao plotar todas as combinações de portfólios possíveis em um gráfico de Risco (Desvio Padrão, eixo X) versus Retorno Esperado (eixo Y), emerge uma região factível de investimentos.

A **Fronteira Eficiente** é o *locus* dos portfólios que dominam todas as outras soluções possíveis.

{{< figure src="fronteira-eficiente.png" title="Fonte: Retirado de Bodie, Kane e Marcus (2024)" width="600">}}

Um portfólio é considerado "eficiente" (situado sobre a fronteira) se:

1.  Nenhum outro portfólio oferece um **retorno esperado maior** para o **mesmo nível de risco**.
2.  Nenhum outro portfólio oferece um **risco menor** para o **mesmo nível de retorno esperado**.

Sob a premissa de racionalidade e aversão ao risco, um investidor selecionará exclusivamente portfólios que pertençam à Fronteira Eficiente.

## Seleção do Portfólio Ótimo

A Fronteira Eficiente apresenta um conjunto de carteiras ótimas. A seleção de um ponto específico na curva é uma função da **função-utilidade** individual do investidor, que quantifica sua tolerância ao risco:

* **Investidores com maior aversão ao risco:** Optarão por portfólios na porção inferior esquerda da curva (menor risco, menor retorno).
* **Investidores com menor aversão ao risco:** Optarão por portfólios na porção superior direita (maior risco, maior retorno).

Uma extensão posterior do modelo, notavelmente desenvolvida por James Tobin, introduz o conceito de um **"ativo livre de risco"**. Isso altera o problema, levando à **Capital Market Line (CML)**. A carteira ótima de ativos arriscados passa a ser única para todos os investidores: o "Portfólio de Tangência", que é o ponto na Fronteira Eficiente que maximiza o **Índice de Sharpe** (retorno excedente por unidade de risco). A alocação final do investidor será uma combinação linear entre este portfólio de tangência e o ativo livre de risco.

## Limitações e Críticas ao Modelo

Embora seminal, o modelo MPT apresenta limitações teóricas e práticas significativas:

1.  **Sensibilidade aos Parâmetros de Entrada:** O modelo é um otimizador quadrático altamente sensível às estimativas de retornos esperados, variâncias e covariâncias. A estabilidade da solução de otimização é vulnerável a pequenas variações nesses *inputs*, que são, por natureza, estimativas baseadas em dados históricos ou projeções subjetivas.
2.  **Pressuposto de Normalidade dos Retornos:** O modelo assume implicitamente que os retornos dos ativos seguem uma distribuição de probabilidade normal (Gaussiana). Evidências empíricas demonstram que os retornos dos mercados financeiros são, na verdade, assimétricos e apresentam **leptocurtose** (distribuições de "caudas pesadas"), onde eventos extremos são mais frequentes do que o previsto pelo modelo gaussiano.
3.  **Definição de Risco como Volatilidade:** A MPT equaciona risco à volatilidade (desvio padrão). Esta métrica é simétrica, penalizando tanto desvios positivos (lucros acima da média) quanto negativos. Na prática, investidores estão primordialmente preocupados com o **risco de queda (*downside risk*)**, levando ao desenvolvimento de métricas alternativas (ex: Semivariância, VaR, CVaR) e da Teoria Pós-Moderna do Portfólio (PMPT).

## Conclusão

O Modelo de Markowitz representou uma mudança de paradigma na gestão de investimentos, instituindo uma abordagem quantitativa e sistemática para a construção de portfólios. Ele forneceu a estrutura matemática para validar e aplicar o conceito de diversificação. Apesar de suas limitações reconhecidas, que impulsionaram o desenvolvimento de modelos subsequentes (como o CAPM, APT, e abordagens de *downside risk*), a Teoria Moderna do Portfólio permanece como a fundação teórica sobre a qual a alocação de ativos moderna e a otimização de carteiras são construídas.