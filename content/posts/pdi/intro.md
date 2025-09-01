+++
date = '2025-06-11T10:56:44-03:00'
draft = false
title = 'Introdução Processamento Digital de Imagens'
tags = 'Processamento Digital de Imagens'
toc = true
+++
Resumo do conteúdo ministrado pelo Professor Dr. Franklin Cẽsdar Flores na disciplina de Processamento Digital de Imagens da Universidade Estadual de Maringá

---

### **Roteiro da Apresentação**

* Imagens Digitais
* Processamento Digital de Imagens
* Aplicações em Processamento Digital de Imagens

---

### **1. Imagens Digitais**

Uma imagem é definida como uma representação gráfica, plástica ou fotográfica de um modelo físico. Matematicamente, pode ser descrita como uma função $f(x)$, onde $x$ é uma coordenada espacial. A amplitude ou valor de $f$ em qualquer coordenada $x$ é conhecida como a intensidade ou nível de cinza da imagem naquele ponto.

Para uma imagem bidimensional, a função é representada como:
$f:\mathbb{R}\times\mathbb{R}\rightarrow\mathbb{R}_{+}$

Quando tanto as coordenadas espaciais ($x$) quanto os valores de intensidade ($f(x)$) são finitos e discretos, a imagem é chamada de **imagem digital**.

Uma imagem digital é, portanto, formada por um número finito de elementos, cada um com uma localização e um valor específicos. Esses elementos são conhecidos por vários nomes, como elementos pictóricos, elementos de imagem, "pels" e **pixels**, sendo "pixel" o termo mais comum.

**Fontes de Imagens:**
As imagens podem ser obtidas a partir de diversas fontes, incluindo:

* **Espectro Eletromagnético:** É a principal fonte de energia para a formação de imagens.
    * Raios gama (raios-$\gamma$)
    * Raios X
    * Banda ultravioleta
    * Espectro visível
    * Banda infravermelha
    * Banda de micro-ondas
    * Banda de rádio
* **Acústica:** Por exemplo, o ultrassom.
* **Eletrônica:** Como na microscopia eletrônica.
* **Sintética:** Imagens geradas por computador.

---

### **2. Processamento Digital de Imagens (PDI)**

O Processamento Digital de Imagens (PDI) refere-se ao processamento de imagens digitais utilizando um computador digital.

É importante notar que não há um consenso claro sobre os limites entre o PDI e áreas correlatas como a **análise de imagens** e a **visão computacional**.

* **Análise de Imagens:** Situa-se como um campo intermediário entre o PDI e a visão computacional.
* **Visão Computacional:** É um campo mais amplo que visa emular a visão humana, permitindo que computadores aprendam e façam inferências a partir de informações visuais.

**Níveis de Processos em PDI e Visão Computacional:**

1.  **Processos de Nível Baixo:** Envolvem operações primitivas onde tanto a entrada quanto a saída são imagens. Exemplos incluem:
    * Pré-processamento para redução de ruído
    * Realce de contraste
    * Aguçamento (sharpening) de imagens

2.  **Processos de Nível Médio:** As entradas são geralmente imagens, mas as saídas são atributos extraídos delas. Exemplos de tarefas:
    * **Segmentação:** Divisão de uma imagem em regiões ou objetos.
    * Descrição de objetos de forma adequada para processamento.
    * Classificação e reconhecimento de objetos individuais.

3.  **Processos de Nível Alto:** Envolvem a "interpretação" de um conjunto de objetos já reconhecidos, o que se relaciona com a análise de imagens.

---

### **3. Aplicações de PDI**

O Processamento Digital de Imagens possui uma vasta gama de aplicações práticas, tais como:

* Análise de documentos
* Análise de materiais
* Controle de qualidade
* Internet
* Medicina
* Monitoramento de ambientes
* Reconhecimento Ótico de Caracteres (OCR)
* Robótica
* Sensoriamento remoto
* Sistemas de identificação pessoal
* Vídeo digital