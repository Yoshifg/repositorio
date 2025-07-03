+++
date = '2025-06-24T10:56:44-03:00'
draft = false
title = 'Resolução de Exercícios sobre PDI'
tags = 'Processamento Digital de Imagens'
+++
### 1. Considere a função 1D $f$ e o elemento estruturante $B$, dados por:

|   | 0  | 1  | 2  | 3  | 4  | 5  | 6  | 7  | 8  |
|---|----|----|----|----|----|----|----|----|----|
| f | 18 | 76 | 92 | 13 | 50 | 97 | 66 | 54 | 27 |

e 

|   | -1 | 0 | 1 |
|---|----|---|---|
| B | -  | - | - |

Calcule passo-a-passo a **abertura morfológica** de $f$ pelo elemento estruturante B

#### Abertura morfológica de f por B

1. **Erosão**
   - (f ⊖ B)(1) = min(18,76,92) = 18
   - (f ⊖ B)(2) = min(76,92,13) = 13
   - (f ⊖ B)(3) = min(92,13,50) = 13
   - (f ⊖ B)(4) = min(13,50,97) = 13
   - (f ⊖ B)(5) = min(50,97,66) = 50
   - (f ⊖ B)(6) = min(97,66,54) = 54
   - (f ⊖ B)(7) = min(66,54,27) = 27

2. **Dilatação**
   - ((f ⊖ B) ⊕ B)(2) = max(18,13,13) = 18
   - ((f ⊖ B) ⊕ B)(3) = max(13,13,13) = 13
   - ((f ⊖ B) ⊕ B)(4) = max(13,13,50) = 50
   - ((f ⊖ B) ⊕ B)(5) = max(13,50,54) = 54
   - ((f ⊖ B) ⊕ B)(6) = max(50,54,27) = 54

# Resultado final da abertura:
(2:18), (3:13), (4:50), (5:54), (6:54)
