+++
date = '2025-10-26T12:36:41-03:00'
draft = false
title = 'Otimização de portfólio com NSGA-II'
description = "Exploração do uso do algoritmo genético multi-objetivo NSGA-II para otimização de portfólios de investimento, incluindo código e explicações detalhadas."
tags = ["Finanças", "Investimentos", "Portfolio", "NSGA-II", "Otimização Multi-Objetivo", "Algoritmos Genéticos", "MPT", "Markowitz"]
categories = ["Finanças Quantitativas"]
featured = true
+++

## Introdução

Este post apresenta e explica o código principal desenvolvido para o meu Trabalho de Conclusão de Curso (TCC). O objetivo do trabalho foi aplicar técnicas de computação, especificamente algoritmos genéticos multi-objetivo, para resolver o problema clássico da otimização de portfólios de investimento.

O problema central em finanças é encontrar uma carteira de ativos que ofereça o melhor equilíbrio entre maximizar o retorno esperado e minimizar o risco associado. Utilizamos o algoritmo genético **NSGA-II (Non-dominated Sorting Genetic Algorithm II)**, implementado através da biblioteca Pymoo em Python, para encontrar um conjunto de carteiras ótimas (a Fronteira de Pareto) considerando restrições práticas, como o peso máximo permitido para cada ativo.

## Estrutura do Código

O código foi desenvolvido em um notebook Jupyter e segue uma estrutura lógica: importação de bibliotecas, configurações, carregamento e tratamento de dados, definição do modelo de otimização, execução da otimização, backtesting da estratégia e análise dos resultados.

### 1. Bibliotecas e Configurações

Começamos importando as bibliotecas necessárias para manipulação de dados (Numpy, Pandas), visualização (Matplotlib) e, crucialmente, para a otimização multi-objetivo (Pymoo).

```python
# Bibliotecas de manipulação de dados
import numpy as np
import pandas as pd
import os

# Bibliotecas de visualização
import matplotlib.pyplot as plt
import matplotlib.dates as mdates

# Bibliotecas PyMOO
from pymoo.core.problem import ElementwiseProblem
from pymoo.core.repair import Repair
from pymoo.algorithms.moo.nsga2 import NSGA2
from pymoo.optimize import minimize
from pymoo.termination import get_termination
from pymoo.operators.crossover.sbx import SBX
from pymoo.operators.mutation.pm import PM

# (Opcional) Bibliotecas de Paralelização
# from multiprocessing import Pool
# from functools import partial
````

Definimos também parâmetros chave para a execução:

```python
# Período de Teste (Backtest)
start_date = "2024-01-01"
end_date = "2024-12-31"

# Caminho arquivos com dados
close_price_file = "data/preco-ativos.csv"
selic_file = "data/SELIC.csv"

# Tickers dos ativos a serem incluídos
tickers_desejados = ['ABEV3', 'BBDC4', 'ELET3', 'EMBR3', 'GGBR4', 'ITUB4', 'JBSS3', 'PETR3', 'SUZB3', 'VALE3',
                     'BNB', 'BTC', 'ETH', 'USDT', 'XRP', # Ações, Criptos
                     'IMA-B5', 'IMA-B5MAIS','IMA-S','IRFM-1','IRFM-1MAIS'] # Índices Renda Fixa

# Parâmetros do Algoritmo NSGA-II e Restrição
max_weight = 0.10 # Peso máximo de 10% por ativo
pop_size = 250    # Tamanho da população

# Diretório para salvar resultados
results_dir = "results/2024/"

# Parâmetros de Backtest
initial_value = 100000 # Valor inicial do portfólio
```

### 2\. Carregamento e Tratamento de Dados

Utilizamos dados históricos de preços de fechamento para os ativos selecionados (ações, criptomoedas e índices de renda fixa brasileiros) e a taxa SELIC como *proxy* da taxa livre de risco.

```python
# Valores de fechamento e de retornos logaritmos diários
close_price_df = pd.read_csv(close_price_file, index_col=0, parse_dates=True)
close_price_df = close_price_df[tickers_desejados]
daily_return_df = np.log(close_price_df / close_price_df.shift(1)).dropna()

# Valores da taxa selic para calcular sharpe
selic_df = pd.read_csv(selic_file, sep=";", parse_dates=["Date"], dayfirst=True, index_col="Date")
selic_df = selic_df[start_date:end_date]

# Datas de rebalanço (último dia útil de cada mês) e de cálculo do valor do portfólio
filtered_df = close_price_df[start_date:end_date]
last_day_months = (filtered_df.groupby(filtered_df.index.to_period("M")).tail(1)).index
first_day_year = pd.Index([filtered_df.index[0]])
portfolio_dates = first_day_year.append(last_day_months) # Datas de avaliação (inclui final)
rebalance_dates = portfolio_dates[:-1] # Datas onde a otimização é refeita
```

Calculamos os retornos logarítmicos diários, que são a base para estimar o retorno esperado e a matriz de covariância. Definimos as datas de rebalanceamento como o último dia útil de cada mês dentro do período de teste.

### 3\. Modelo de Otimização (Pymoo)

Definimos o problema de otimização usando a estrutura da Pymoo.

**Objetivos:**

1.  Minimizar o Risco (Variância do portfólio: $x^T \Sigma x$)
2.  Maximizar o Retorno Esperado (equivalente a minimizar $- \mu^T x$)

**Variáveis:**

  * Os pesos ($x$) de cada ativo na carteira.

**Restrições:**

1.  Peso de cada ativo $\le$ `max_weight` (10% neste caso).
2.  Soma dos pesos = 1 (garantido pelo `SumToOneRepair`).
3.  Pesos $\ge$ 0 (não permitir venda a descoberto - definido por `xl=0.0`).

<!-- end list -->

```python
class PortfolioProblem(ElementwiseProblem):
    # ... (inicialização com mu, cov, max_weight) ...
    def __init__(self, mu, cov, max_weight=0.10, **kwargs):
        self.n_assets = len(mu)
        self.max_weight = max_weight
        super().__init__(n_var=self.n_assets, n_obj=2, n_constr=self.n_assets,
                        xl=0.0, xu=1.0, **kwargs) # xl=0 impede pesos negativos
        self.mu = mu
        self.cov = cov

    def _evaluate(self, x, out, *args, **kwargs):
        # Objetivo 1: Minimizar risco (variância)
        # Objetivo 2: Maximizar retorno (minimizar -retorno)
        expected_return = self.mu.T @ x
        risk = x.T @ self.cov @ x
        out["F"] = [risk, -expected_return]

        # Restrição: peso de cada ativo <= max_weight
        # A restrição é definida como g(x) <= 0, então g1 = x - max_weight
        g1 = x - self.max_weight
        out["G"] = g1

class SumToOneRepair(Repair):
    # Garante que a soma dos pesos seja 1
    def _do(self, problem, X, **kwargs):
        return X / np.sum(X, axis=1, keepdims=True)
```

### 4\. Execução da Otimização (NSGA-II)

A otimização é realizada iterativamente para cada data de rebalanceamento. Utilizamos uma janela móvel de 252 dias úteis (aproximadamente 1 ano) de dados históricos *anteriores* à data de rebalanceamento para estimar o vetor de retornos esperados ($\mu$) e a matriz de covariância ($\Sigma$). Estes parâmetros são então anualizados.

O NSGA-II é configurado com o tamanho da população, o operador de reparo `SumToOneRepair`, operadores de crossover (SBX) e mutação (PM), e um critério de parada (500 gerações).

```python
def portfolio_optimize(daily_return_df, rebalance_dates, max_weight, pop_size):
    pareto_fronts = []
    pareto_weights = []

    for i in range(len(rebalance_dates)):
        period_start = rebalance_dates[i]
        # Janela móvel de 252 dias para estimação
        log_returns = daily_return_df.loc[:period_start].iloc[-252:]

        if log_returns.empty: continue

        # Anualizar parâmetros
        mu = log_returns.mean() * 252
        cov = log_returns.cov() * 252

        # Configurar problema e algoritmo
        problem = PortfolioProblem(mu, cov, max_weight)
        algorithm = NSGA2(
            pop_size=pop_size,
            repair=SumToOneRepair(),
            crossover=SBX(prob=0.9, eta=20.0),
            mutation=PM(prob=1.0 / problem.n_vars, eta=20.0) # Ajustado n_var para n_vars
        )
        termination = get_termination("n_gen", 500)

        # Executar otimização
        res = minimize(problem, algorithm, termination, seed=1, verbose=False)

        pareto_fronts.append(res.F) # Objetivos (risco, -retorno)
        pareto_weights.append(res.X) # Pesos

    return pareto_fronts, pareto_weights

# ... (código para salvar os resultados em arquivos .npz) ...
```

Os resultados (pesos e valores dos objetivos na fronteira de Pareto) de cada período são salvos.

### 5\. Backtesting

Após a otimização (ou carregando resultados salvos), realizamos o backtest para avaliar a performance da estratégia.

**Seleção do Portfólio:** Para cada período de rebalanceamento, selecionamos, dentre as carteiras da Fronteira de Pareto, aquela que apresentou o maior **Índice de Sharpe** ex-ante (calculado com base nos $\mu$ e $\Sigma$ estimados e a taxa SELIC daquele momento).

```python
def get_all_max_sharpe_portfolios(pareto_weights, pareto_fronts, rebalance_dates, selic_df):
    # ... (lógica para buscar SELIC e calcular Sharpe para cada carteira na fronteira) ...
    # ... (encontra o índice com Sharpe máximo) ...
    max_sharpe_idx = np.argmax(sharpe_ratios)
    best_weights = weights[max_sharpe_idx]
    # ... (retorna lista de 'best_weights' para cada período) ...
```

**Simulação Diária:** Implementamos uma função de backtest diário (`daily_backtest_corrected`) que simula a evolução do portfólio dia a dia. Crucialmente, os pesos são *fixados* na data de rebalanceamento e, nos dias seguintes *até* o próximo rebalanceamento, o valor de cada ativo flutua com o mercado, alterando a composição percentual da carteira. Apenas na data de rebalanceamento seguinte os pesos são reajustados para a nova alocação ótima calculada.

```python
def daily_backtest_corrected(all_weights, rebalance_dates, filtered_close_price_df, initial_value=100000):
    all_trading_dates = filtered_close_price_df.index
    portfolio_values = pd.Series(index=all_trading_dates, dtype=float)
    current_asset_values = None # Valor em R$ por ativo
    rebalance_idx = 0
    
    for i in range(len(all_trading_dates)):
        current_date = all_trading_dates[i]
        
        is_rebalance_day = (rebalance_idx < len(rebalance_dates) and
                           current_date >= rebalance_dates[rebalance_idx])
        
        if is_rebalance_day:
            # REBALANCEAR: aplica novos pesos ao valor total atual
            weights = all_weights[rebalance_idx]
            total_value = portfolio_values.iloc[i-1] if i > 0 else initial_value
            current_asset_values = weights * total_value # Calcula R$ por ativo
            rebalance_idx += 1

        # Calcular valor HOJE baseado nos valores de ONTEM e retornos diários
        if i == 0:
            portfolio_values.iloc[i] = initial_value
        elif current_asset_values is not None:
            previous_date = all_trading_dates[i-1]
            prev_prices = filtered_close_price_df.loc[previous_date]
            curr_prices = filtered_close_price_df.loc[current_date]
            asset_returns = (curr_prices / prev_prices) - 1
            
            # Valor de cada ativo flutua com o mercado
            current_asset_values = current_asset_values * (1 + asset_returns)
            portfolio_values.iloc[i] = current_asset_values.sum() # Valor total é a soma
        else: # Antes do primeiro rebalanceamento (se não for no primeiro dia)
             portfolio_values.iloc[i] = portfolio_values.iloc[i-1]

    return portfolio_values.dropna()
```

**Métricas de Performance:** Calculamos métricas padrão para avaliar a estratégia:

```python
def calculate_portfolio_metrics(portfolio_series, risk_free_rate=0.02):
    returns = portfolio_series.pct_change().dropna()
    total_return = (portfolio_series.iloc[-1] / portfolio_series.iloc[0]) - 1
    n_years = (portfolio_series.index[-1] - portfolio_series.index[0]).days / 365.25
    annualized_return = (1 + total_return) ** (1/n_years) - 1 if n_years > 0 else total_return
    annualized_volatility = returns.std() * np.sqrt(252) # Dias úteis
    sharpe_ratio = (annualized_return - risk_free_rate) / annualized_volatility if annualized_volatility > 1e-9 else 0.0
    
    peak = portfolio_series.cummax()
    drawdown = (portfolio_series - peak) / peak
    max_drawdown = drawdown.min()
    
    return { # ... dicionário com as métricas ... }
```

### 6\. Análise de Resultados

Visualizamos e analisamos os resultados do backtest.

**Evolução do Portfólio vs Benchmarks:** Comparamos a evolução do valor do portfólio otimizado com NSGA-II contra benchmarks como o IBOVESPA e o IMA-GERAL (índice ANBIMA de renda fixa).

{{< figure src="2024nsga-ii-portfolio-ibovespa.png" title="Fonte: Comparação do Portfólio NSGA-II com IBOVESPA" width="600">}}

{{< figure src="2024nsga-ii-portfolio-ima-geral.png" title="Fonte: Comparação do Portfólio NSGA-II com IMA-GERAL" width="600">}}

**Composição da Carteira:** Analisamos como a alocação entre os diferentes ativos (incluindo classes como ações, cripto e renda fixa) varia ao longo do tempo em resposta às mudanças nas estimativas de risco e retorno.

{{< figure src="2024nsga-ii-portfolio-composition.png" title="Fonte: Composição do Portfólio NSGA-II" width="600">}}


**Métricas Finais:** As métricas calculadas para o período de backtest (2024) foram:

```
=== MÉTRICAS DE PERFORMANCE (BACKTEST DIÁRIO CORRIGIDO) ===
Retorno anualizado: 34.09%
Volatilidade anualizada: 9.16%
Índice de Sharpe: 2.54
Maximum Drawdown: -3.89%
Valor final do portfólio: R$ 133,844.84
Retorno total: 33.84% 
```

## Conclusão

Este TCC demonstrou a aplicação do algoritmo NSGA-II para a otimização multi-objetivo de portfólios contendo diferentes classes de ativos e sujeitos a restrições de alocação. O backtest indicou que a estratégia baseada na seleção da carteira de máximo Sharpe ex-ante, com rebalanceamento mensal, foi capaz de gerar resultados superiores aos benchmarks no período analisado.

O código serve como um exemplo prático de como algoritmos genéticos podem ser usados em finanças quantitativas. Possíveis extensões incluiriam a incorporação de custos de transação, o uso de modelos de previsão de retorno/risco mais sofisticados ou a comparação com outras técnicas de otimização.