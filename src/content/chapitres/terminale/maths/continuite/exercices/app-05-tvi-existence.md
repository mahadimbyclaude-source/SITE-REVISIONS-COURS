---
titre: Prouver l’existence de solutions
type: application
notion: Théorème des valeurs intermédiaires
difficulte: Facile
ordre: 5

enonce: |
  1. Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 4x + 1$.
     1. Calculer $f(0)$ et $f(1)$. Montrer que l’équation $f(x) = 0$ admet au moins une solution dans $\interff{0}{1}$.
     2. Calculer $f(-3)$, $f(-2)$ et $f(2)$. Montrer que l’équation $f(x) = 0$ admet au moins trois solutions dans $\interff{-3}{2}$.
  2. Soit $g$ la fonction définie sur $\R$ par $g(x) = \mathrm{e}^x - 3x$. Donner des valeurs approchées de $g(0)$, $g(1)$ et $g(2)$, puis montrer que l’équation $\mathrm{e}^x = 3x$ admet au moins deux solutions dans $\interff{0}{2}$.

indices:
  - |
    Le théorème des valeurs intermédiaires demande deux choses : la fonction est continue sur l’intervalle, et $0$ est compris entre les valeurs aux bornes, c’est-à-dire qu’elles sont de signes contraires.
  - |
    Pour obtenir plusieurs solutions, applique le théorème sur des intervalles qui ne se chevauchent pas : par exemple $\interff{-3}{-2}$, $\interff{0}{1}$ et $\interff{1}{2}$.

correction: |
  **1.a.** $f(0) = 1$ et $f(1) = 1 - 4 + 1 = -2$. La fonction $f$ est un polynôme, donc continue sur $\interff{0}{1}$, et $0$ est compris entre $f(1) = -2$ et $f(0) = 1$. D’après le théorème des valeurs intermédiaires, l’équation $f(x) = 0$ admet au moins une solution dans $\interff{0}{1}$.

  **1.b.** $f(-3) = -27 + 12 + 1 = -14$, $f(-2) = -8 + 8 + 1 = 1$ et $f(2) = 8 - 8 + 1 = 1$. La fonction $f$ est continue sur $\R$, et :

  - sur $\interff{-3}{-2}$ : $f(-3) < 0 < f(-2)$, donc au moins une solution ;
  - sur $\interff{0}{1}$ : au moins une solution (question 1.a) ;
  - sur $\interff{1}{2}$ : $f(1) < 0 < f(2)$, donc au moins une solution.

  Aucune borne n’est solution ($f$ ne s’y annule pas) et les intervalles $\interoo{-3}{-2}$, $\interoo{0}{1}$ et $\interoo{1}{2}$ sont disjoints : ces solutions sont différentes. L’équation admet donc au moins trois solutions dans $\interff{-3}{2}$.

  **2.** $g(0) = 1$, $g(1) = \mathrm{e} - 3 \approx -0,28$ et $g(2) = \mathrm{e}^2 - 6 \approx 1,39$. La fonction $g$ est continue sur $\R$ (différence de fonctions continues), et l’équation $\mathrm{e}^x = 3x$ équivaut à $g(x) = 0$.

  - Sur $\interff{0}{1}$ : $g(1) < 0 < g(0)$, donc au moins une solution, dans $\interoo{0}{1}$.
  - Sur $\interff{1}{2}$ : $g(1) < 0 < g(2)$, donc au moins une solution, dans $\interoo{1}{2}$.

  Ces deux solutions sont différentes : l’équation $\mathrm{e}^x = 3x$ admet au moins deux solutions dans $\interff{0}{2}$.
---
