---
titre: Encadrer une suite récurrente
type: application
notion: Raisonnement par récurrence
difficulte: Moyen
ordre: 3

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = \sqrt{u_n + 2}$.

  1. Calculer $u_1$ et $u_2$ : donner les valeurs exactes, puis des valeurs arrondies au centième.
  2. Montrer par récurrence que, pour tout $n \in \N$, $0 \leq u_n \leq 2$.

indices:
  - |
    Dans l’hérédité, pars de l’encadrement $0 \leq u_n \leq 2$ et construis $u_{n+1}$ étape par étape : ajoute $2$, puis prends la racine carrée.
  - |
    La fonction racine carrée est croissante sur $\interfo{0}{+\infty}$ : elle conserve l’ordre. De $2 \leq u_n + 2 \leq 4$, on déduit $\sqrt{2} \leq u_{n+1} \leq 2$.

correction: |
  **1.** $u_1 = \sqrt{1 + 2} = \sqrt{3} \approx 1,73$ et $u_2 = \sqrt{\sqrt{3} + 2} \approx 1,93$.

  **2.** Pour tout $n \in \N$, on note $P(n)$ : $0 \leq u_n \leq 2$.

  **Initialisation.** $u_0 = 1$ et $0 \leq 1 \leq 2$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq 2$. En ajoutant $2$ aux trois membres :

  $$
  2 \leq u_n + 2 \leq 4.
  $$

  En particulier $u_n + 2 \geq 0$, donc $u_{n+1}$ est bien défini. La fonction racine carrée est croissante sur $\interfo{0}{+\infty}$, donc elle conserve l’ordre :

  $$
  \sqrt{2} \leq \sqrt{u_n + 2} \leq \sqrt{4}, \qquad \text{c’est-à-dire} \qquad \sqrt{2} \leq u_{n+1} \leq 2.
  $$

  Comme $\sqrt{2} \geq 0$, on obtient $0 \leq u_{n+1} \leq 2$ : $P(n+1)$ est vraie.

  **Conclusion.** La propriété est initialisée et héréditaire : pour tout $n \in \N$, $0 \leq u_n \leq 2$.
---
