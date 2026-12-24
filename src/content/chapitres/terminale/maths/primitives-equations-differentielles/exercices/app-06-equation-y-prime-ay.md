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

  **1.** C’est une équation $y' = ay$ avec $a = 3$.

  **Conclusion.** Les solutions sur $\R$ sont les fonctions $x \mapsto C\mathrm{e}^{3x}$, avec $C \in \R$.

  **2.** **Étape 1 : toutes les solutions.** C’est une équation $y' = ay$ avec $a = -0{,}5$ : les solutions sont $x \mapsto C\mathrm{e}^{-0{,}5x}$, avec $C \in \R$.

  **Étape 2 : condition initiale.** $y(0) = 4$ donne $C\mathrm{e}^0 = 4$, donc $C = 4$.

  **Conclusion.** La solution cherchée est $x \mapsto 4\mathrm{e}^{-0{,}5x}$.

  **3.** **Étape 1 : forme $y' = ay$.**

  $$
  \begin{aligned}
  2y' + y = 0 &\iff 2y' = -y \\
  &\iff y' = -\frac{1}{2}y.
  \end{aligned}
  $$

  **Étape 2 : solutions.** Ici $a = -\dfrac{1}{2}$.

  **Conclusion.** Les solutions sur $\R$ sont les fonctions $x \mapsto C\mathrm{e}^{-\frac{x}{2}}$, avec $C \in \R$.

  > **4. Démarche.** On résout l’équation avec la condition initiale, puis on traduit « doubler » par $N(t) = 2N(0)$, qu’on résout avec $\ln$.

  **4.a.** C’est une équation $y' = ay$ avec $a = 0{,}02$ : $N(t) = C\mathrm{e}^{0{,}02t}$. La condition $N(0) = 1\,000$ donne $C = 1\,000$. Donc $N(t) = 1\,000\,\mathrm{e}^{0{,}02t}$.

  **4.b.** On cherche $t$ tel que $N(t) = 2 \times 1\,000$ :

  $$
  \begin{aligned}
  & 1\,000\,\mathrm{e}^{0{,}02t} = 2\,000 \\
  \iff\ & \mathrm{e}^{0{,}02t} = 2 \\
  \iff\ & 0{,}02t = \ln 2 \\
  \iff\ & t = \frac{\ln 2}{0{,}02} \\
  \iff\ & t = 50\ln 2.
  \end{aligned}
  $$

  **Conclusion.** La population double en $50\ln 2 \approx 34{,}7$ heures, quelle que soit la population de départ.

  **À retenir.** Pour $y' = ay$, la solution vérifiant $y(0) = y_0$ est $y_0\mathrm{e}^{ax}$. Le temps de doublement (si $a > 0$) ou la demi-vie (si $a < 0$) se calcule avec $\ln$ et ne dépend pas de la quantité initiale.
---
