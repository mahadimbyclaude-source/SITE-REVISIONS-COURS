---
titre: Résoudre des équations $y' = ay + b$
type: application
notion: "Équation $y' = ay + b$"
difficulte: Facile
ordre: 7

enonce: |
  1. Résoudre sur $\R$ l’équation $y' = 2y - 6$.
  2. Déterminer la solution de $y' = -3y + 12$ telle que $y(0) = 1$, puis sa limite en $+\infty$.
  3. Déterminer la solution de $y' + 0,5y = 10$ telle que $y(0) = 0$, puis sa limite en $+\infty$.

indices:
  - |
    Les solutions de $y' = ay + b$ (avec $a \neq 0$) sont les fonctions $x \mapsto C\mathrm{e}^{ax} - \dfrac{b}{a}$. Repère bien $a$ et $b$, avec leurs signes.
  - |
    Pour la question 3, isole $y'$ : $y' = -0,5y + 10$. La limite de $\mathrm{e}^{ax}$ en $+\infty$ vaut $0$ quand $a < 0$.

correction: |
  > **Démarche générale.** On identifie $a$ et $b$ dans la forme $y' = ay + b$, on calcule la solution constante $-\dfrac{b}{a}$, puis on écrit $C\mathrm{e}^{ax} - \dfrac{b}{a}$. La condition initiale donne $C$.

  **1.** **Étape 1 : coefficients.** C’est une équation $y' = ay + b$ avec $a = 2$ et $b = -6$.

  **Étape 2 : solution constante.** $-\dfrac{b}{a} = -\dfrac{-6}{2} = 3$.

  **Conclusion.** Les solutions sur $\R$ sont les fonctions $x \mapsto C\mathrm{e}^{2x} + 3$, avec $C \in \R$.

  *Vérification :* la fonction constante égale à $3$ a pour dérivée $0$, et $2 \times 3 - 6 = 0$.

  **2.** **Étape 1 : toutes les solutions.** $a = -3$ et $b = 12$, donc la solution constante est $-\dfrac{12}{-3} = 4$. Les solutions sont $x \mapsto C\mathrm{e}^{-3x} + 4$, avec $C \in \R$.

  **Étape 2 : condition initiale.** $y(0) = 1$ donne $C + 4 = 1$, donc $C = -3$. La solution cherchée est $x \mapsto 4 - 3\mathrm{e}^{-3x}$.

  **Étape 3 : limite.** Quand $x$ tend vers $+\infty$, $-3x$ tend vers $-\infty$, donc $\mathrm{e}^{-3x}$ tend vers $0$.

  **Conclusion.** La solution est $x \mapsto 4 - 3\mathrm{e}^{-3x}$, et sa limite en $+\infty$ est $4$ : elle se rapproche de la solution constante.

  **3.** **Étape 1 : forme $y' = ay + b$.** $y' + 0{,}5y = 10 \iff y' = -0{,}5y + 10$, donc $a = -0{,}5$ et $b = 10$.

  **Étape 2 : toutes les solutions.** La solution constante est $-\dfrac{10}{-0{,}5} = 20$. Les solutions sont $x \mapsto C\mathrm{e}^{-0{,}5x} + 20$, avec $C \in \R$.

  **Étape 3 : condition initiale.** $y(0) = 0$ donne $C + 20 = 0$, donc $C = -20$.

  **Conclusion.** La solution est $x \mapsto 20 - 20\mathrm{e}^{-0{,}5x}$. Comme $\mathrm{e}^{-0{,}5x}$ tend vers $0$ en $+\infty$, sa limite est $20$.

  **À retenir.** La solution constante de $y' = ay + b$ est $-\dfrac{b}{a}$. Quand $a < 0$, toutes les solutions tendent vers cette valeur en $+\infty$ : c’est un état d’équilibre (température de la pièce, vitesse limite…).
---
