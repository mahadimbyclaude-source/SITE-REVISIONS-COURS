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
  > **1.a. Démarche.** On ne sait pas résoudre cette équation du troisième degré. On montre qu’une solution **existe** avec le théorème des valeurs intermédiaires : il faut une fonction continue qui change de signe.

  **Étape 1 : valeurs aux bornes.**

  $$
  \begin{aligned}
  f(0) &= 0 - 0 + 1 = 1 \\
  f(1) &= 1 - 4 + 1 = -2
  \end{aligned}
  $$

  **Étape 2 : hypothèses.** $f$ est un polynôme, donc elle est continue sur $\interff{0}{1}$. De plus, $0$ est compris entre $f(1) = -2$ et $f(0) = 1$.

  **Conclusion.** D’après le théorème des valeurs intermédiaires, l’équation $f(x) = 0$ admet au moins une solution dans $\interff{0}{1}$.

  > **1.b. Démarche.** On applique le théorème sur plusieurs intervalles séparés : chaque changement de signe donne une solution.

  **Étape 1 : valeurs.**

  $$
  \begin{aligned}
  f(-3) &= -27 + 12 + 1 = -14 \\
  f(-2) &= -8 + 8 + 1 = 1 \\
  f(2) &= 8 - 8 + 1 = 1
  \end{aligned}
  $$

  **Étape 2 : changements de signe.** $f$ est continue sur $\R$, et :

  - sur $\interff{-3}{-2}$, $f(-3) < 0 < f(-2)$ : au moins une solution ;
  - sur $\interff{0}{1}$, $f(1) < 0 < f(0)$ : au moins une solution ;
  - sur $\interff{1}{2}$, $f(1) < 0 < f(2)$ : au moins une solution.

  **Étape 3 : ces solutions sont différentes.** $f$ ne s’annule en aucune des bornes $-3$, $-2$, $0$, $1$, $2$. Les solutions sont donc dans $\interoo{-3}{-2}$, $\interoo{0}{1}$ et $\interoo{1}{2}$, qui n’ont aucun point commun.

  **Conclusion.** L’équation $f(x) = 0$ admet au moins trois solutions dans $\interff{-3}{2}$.

  > **2. Démarche.** On ramène l’équation à la forme $g(x) = 0$, puis on cherche deux changements de signe.

  **Étape 1 : transformation.** $\mathrm{e}^x = 3x \iff \mathrm{e}^x - 3x = 0 \iff g(x) = 0$.

  **Étape 2 : valeurs.**

  $$
  \begin{aligned}
  g(0) &= \mathrm{e}^0 - 0 = 1 \\
  g(1) &= \mathrm{e} - 3 \approx -0{,}28 \\
  g(2) &= \mathrm{e}^2 - 6 \approx 1{,}39
  \end{aligned}
  $$

  **Étape 3 : théorème.** $g$ est la différence de deux fonctions continues, donc elle est continue sur $\R$.

  - Sur $\interff{0}{1}$, $g(1) < 0 < g(0)$ : au moins une solution, dans $\interoo{0}{1}$.
  - Sur $\interff{1}{2}$, $g(1) < 0 < g(2)$ : au moins une solution, dans $\interoo{1}{2}$.

  Les deux intervalles ouverts n’ont aucun point commun : ces solutions sont différentes.

  **Conclusion.** L’équation $\mathrm{e}^x = 3x$ admet au moins deux solutions dans $\interff{0}{2}$.

  **À retenir.** Le théorème des valeurs intermédiaires donne « **au moins** une solution ». Pour avoir « exactement une », il faut ajouter la stricte monotonie.
---
