+++
date = '2025-07-02T10:56:44-03:00'
draft = false
title = 'Resolução de Exercícios sobre PDI'
tags = 'Processamento Digital de Imagens'
+++
### 1. Descreva o sistema de cor RGB, considerando a representação das imagens em profundidade de 24-bits

O sistema de cor **RGB** (Red, Green, Blue) é um modelo aditivo de representação de cores baseado na combinação de três componentes primárias: vermelho, verde e azul.

#### Características do RGB em 24-bits

Em uma representação de **24-bits**, cada pixel é composto por:

| Componente | Bits | Faixa de Valores | Total de Cores |
|:-----------|:----:|:----------------:|:--------------:|
| Red (R)    | 8    | 0 - 255          | 256            |
| Green (G)  | 8    | 0 - 255          | 256            |
| Blue (B)   | 8    | 0 - 255          | 256            |
| **Total**  | **24** | **(0,0,0) - (255,255,255)** | **16.777.216** |

#### Representação na Memória

Cada pixel ocupa **3 bytes** na memória:
- **Byte 1**: Componente vermelha (R)
- **Byte 2**: Componente verde (G) 
- **Byte 3**: Componente azul (B)

#### Exemplos de Cores

| Cor      | R   | G   | B   | Representação Hexadecimal |
|:---------|:---:|:---:|:---:|:------------------------:|
| Preto    | 0   | 0   | 0   | #000000                  |
| Branco   | 255 | 255 | 255 | #FFFFFF                  |
| Vermelho | 255 | 0   | 0   | #FF0000                  |
| Verde    | 0   | 255 | 0   | #00FF00                  |
| Azul     | 0   | 0   | 255 | #0000FF                  |
| Amarelo  | 255 | 255 | 0   | #FFFF00                  |
