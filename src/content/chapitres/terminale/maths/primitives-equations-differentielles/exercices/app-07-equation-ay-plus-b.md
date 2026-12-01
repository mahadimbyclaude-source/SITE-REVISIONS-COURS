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

  **1.** Ici $a = 2$ et $b = -6$, donc $-\dfrac{b}{a} = 3$. Les solutions sont les fonctions $x \mapsto C\mathrm{e}^{2x} + 3$, $C \in \R$.

  Vérification : la fonction constante $3$ vérifie bien $0 = 2 \times 3 - 6$.

  **2.** Ici $a = -3$ et $b = 12$, donc $-\dfrac{b}{a} = 4$. Les solutions sont $x \mapsto C\mathrm{e}^{-3x} + 4$. La condition $y(0) = 1$ donne $C + 4 = 1$, soit $C = -3$. La solution est $x \mapsto 4 - 3\mathrm{e}^{-3x}$.

  Comme $\lim\limits_{x \to +\infty} \mathrm{e}^{-3x} = 0$, la limite en $+\infty$ vaut $4$ : la solution se rapproche de la solution constante.

  **3.** $y' + 0,5y = 10 \iff y' = -0,5y + 10$, donc $a = -0,5$, $b = 10$ et $-\dfrac{b}{a} = 20$. Les solutions sont $x \mapsto C\mathrm{e}^{-0,5x} + 20$, et $y(0) = 0$ donne $C = -20$. La solution est $x \mapsto 20 - 20\mathrm{e}^{-0,5x}$, de limite $20$ en $+\infty$.

  **À retenir.** La solution constante de $y' = ay + b$ est $-\dfrac{b}{a}$. Quand $a < 0$, toutes les solutions tendent vers cette valeur en $+\infty$ : c’est un état d’équilibre (température de la pièce, vitesse limite…).
---
