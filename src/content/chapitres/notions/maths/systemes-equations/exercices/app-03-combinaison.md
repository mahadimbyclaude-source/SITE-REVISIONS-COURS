---
titre: Résoudre par combinaison
type: application
notion: Deux équations
difficulte: Moyen
ordre: 3

enonce: |
  Résoudre les systèmes suivants par combinaison.

  1. $\begin{cases} 2x + 3y = 12 \\ 5x - 2y = 11 \end{cases}$
  2. $\begin{cases} 4x + 6y = 1 \\ 6x - 9y = 4 \end{cases}$

indices:
  - |
    Multiplie les deux équations par des nombres bien choisis pour que les coefficients de $y$ soient opposés, puis additionne.
  - |
    Système 1 : $2L_1 + 3L_2$ élimine $y$. Système 2 : $3L_1 + 2L_2$ élimine $y$, et $3L_1 - 2L_2$ élimine $x$.

correction: |
  > **1. Démarche.** Les coefficients de $y$ sont $3$ et $-2$ : en multipliant $L_1$ par $2$ et $L_2$ par $3$, ils deviennent $6$ et $-6$.

  **Étape 1 : éliminer $y$.** On calcule $2L_1 + 3L_2$ :

  $$
  \begin{aligned}
  2(2x + 3y) + 3(5x - 2y) &= 2 \times 12 + 3 \times 11 \\
  4x + 6y + 15x - 6y &= 24 + 33 \\
  19x &= 57
  \end{aligned}
  $$

  **Étape 2 : résolution.** On garde $L_1$, et on remplace $L_2$ par cette combinaison :

  $$
  \begin{aligned}
  & \begin{cases} 2x + 3y = 12 \\ 5x - 2y = 11 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2x + 3y = 12 \\ 19x = 57 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 3y = 6 \\ x = 3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 3 \\ y = 2 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(3\,;\,2)\}$.

  *Vérification :* $2 \times 3 + 3 \times 2 = 12$ et $5 \times 3 - 2 \times 2 = 11$.

  > **2. Démarche.** Les solutions ne sont pas entières : plutôt que de remplacer, on fait deux combinaisons, une pour chaque inconnue.

  **Étape 1 : éliminer $y$.** Les coefficients de $y$ sont $6$ et $-9$. On calcule $3L_1 + 2L_2$ :

  $$
  \begin{aligned}
  (12x + 18y) + (12x - 18y) &= 3 + 8 \\
  24x &= 11
  \end{aligned}
  $$

  **Étape 2 : éliminer $x$.** Les coefficients de $x$ sont $4$ et $6$. On calcule $3L_1 - 2L_2$ :

  $$
  \begin{aligned}
  (12x + 18y) - (12x - 18y) &= 3 - 8 \\
  36y &= -5
  \end{aligned}
  $$

  **Étape 3 : résolution.**

  $$
  \begin{aligned}
  & \begin{cases} 4x + 6y = 1 \\ 6x - 9y = 4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 24x = 11 \\ 36y = -5 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = \dfrac{11}{24} \\[4pt] y = -\dfrac{5}{36} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\left\{\left(\dfrac{11}{24}\,;\,-\dfrac{5}{36}\right)\right\}$.

  *Vérification :*

  - première équation : $4 \times \dfrac{11}{24} - 6 \times \dfrac{5}{36} = \dfrac{11}{6} - \dfrac{5}{6} = 1$ ;
  - seconde équation : $6 \times \dfrac{11}{24} + 9 \times \dfrac{5}{36} = \dfrac{11}{4} + \dfrac{5}{4} = 4$.

  **À retenir.** Quand les solutions risquent d’être des fractions, deux combinaisons (une qui élimine $y$, une qui élimine $x$) évitent de remplacer une fraction dans une équation.
---
