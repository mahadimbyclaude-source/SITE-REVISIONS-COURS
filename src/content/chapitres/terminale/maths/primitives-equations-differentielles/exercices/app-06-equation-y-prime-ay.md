---
titre: Résoudre des équations $y' = ay$
type: application
notion: "Équation $y' = ay$"
difficulte: Facile
ordre: 6

enonce: |
  1. Résoudre sur $\R$ l’équation différentielle $y' = 3y$.
  2. Déterminer la solution de $y' = -0,5y$ telle que $y(0) = 4$.
  3. Résoudre sur $\R$ l’équation $2y' + y = 0$.
  4. Une population de bactéries $N(t)$ ($t$ en heures) vérifie $N' = 0,02N$ et $N(0) = 1000$.
     1. Exprimer $N(t)$ en fonction de $t$.
     2. Au bout de combien de temps la population aura-t-elle doublé ?

indices:
  - |
    Les solutions de $y' = ay$ sont les fonctions $x \mapsto C\mathrm{e}^{ax}$. Pour la question 3, isole d’abord $y'$ pour faire apparaître la forme $y' = ay$.
  - |
    Une condition initiale $y(0) = y_0$ donne directement $C = y_0$. Pour le doublement, résous $\mathrm{e}^{0,02t} = 2$ avec $\ln$.

correction: |
  > **Démarche générale.** On met l’équation sous la forme $y' = ay$ pour lire la valeur de $a$, puis on applique le théorème du cours : les solutions sont $C\mathrm{e}^{ax}$. Une condition initiale fixe la constante $C$.

  **1.** Ici $a = 3$ : les solutions sont les fonctions $x \mapsto C\mathrm{e}^{3x}$, $C \in \R$.

  **2.** Les solutions sont $x \mapsto C\mathrm{e}^{-0,5x}$. La condition $y(0) = 4$ donne $C\mathrm{e}^0 = C = 4$. La solution est $x \mapsto 4\mathrm{e}^{-0,5x}$.

  **3.** $2y' + y = 0 \iff y' = -\dfrac{1}{2}y$. Les solutions sont les fonctions $x \mapsto C\mathrm{e}^{-\frac{x}{2}}$, $C \in \R$.

  > **4. Démarche.** On résout l’équation avec la condition initiale, puis on traduit « doubler » par $N(t) = 2N(0)$, qu’on résout avec $\ln$.

  **a.** $N(t) = C\mathrm{e}^{0,02t}$ et $N(0) = C = 1000$, donc $N(t) = 1000\,\mathrm{e}^{0,02t}$.

  **b.** $N(t) = 2000 \iff \mathrm{e}^{0,02t} = 2 \iff 0,02t = \ln 2 \iff t = 50\ln 2 \approx 34,7$. La population double en environ $34,7$ heures, quelle que soit la population de départ.

  **À retenir.** Pour $y' = ay$, la solution vérifiant $y(0) = y_0$ est $y_0\mathrm{e}^{ax}$. Le temps de doublement (si $a > 0$) ou la demi-vie (si $a < 0$) se calcule avec $\ln$ et ne dépend pas de la quantité initiale.
---
