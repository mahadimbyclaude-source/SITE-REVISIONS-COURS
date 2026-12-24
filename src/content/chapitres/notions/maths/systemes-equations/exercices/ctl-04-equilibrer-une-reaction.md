---
titre: Équilibrer une équation de réaction
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - systemes-equations
  - Évolution d’un système chimique (Première, physique-chimie)
ordre: 4

enonce: |
  Équilibrer une équation de réaction, c’est trouver des nombres stœchiométriques (des entiers naturels non nuls, les plus petits possible) tels que chaque élément chimique soit présent en même quantité dans les réactifs et dans les produits. Chaque élément donne une équation.

  **Partie A. La combustion du propane**

  On cherche $a$, $b$, $c$, $d$ tels que $a\,\mathrm{C_3H_8} + b\,\mathrm{O_2} \to c\,\mathrm{CO_2} + d\,\mathrm{H_2O}$.

  1. En comptant les atomes de carbone, d’hydrogène et d’oxygène, montrer que $a$, $b$, $c$, $d$ vérifient le système
     $$
     \begin{cases} 3a = c \\ 8a = 2d \\ 2b = 2c + d \end{cases}
     $$
  2. Ce système a-t-il une unique solution ? Exprimer $b$, $c$ et $d$ en fonction de $a$.
  3. En déduire l’équation équilibrée.

  **Partie B. La combustion de l’éthanol**

  4. Équilibrer de même $a\,\mathrm{C_2H_6O} + b\,\mathrm{O_2} \to c\,\mathrm{CO_2} + d\,\mathrm{H_2O}$.

  **Partie C. Le cuivre et l’acide nitrique**

  On cherche des entiers $a$, $b$, $c$, $d$, $e$ tels que
  $$
  a\,\mathrm{Cu} + b\,\mathrm{HNO_3} \to c\,\mathrm{Cu(NO_3)_2} + d\,\mathrm{NO} + e\,\mathrm{H_2O}.
  $$

  5. Écrire le système de quatre équations (une par élément : $\mathrm{Cu}$, $\mathrm{H}$, $\mathrm{N}$, $\mathrm{O}$) vérifié par $a$, $b$, $c$, $d$, $e$.
  6. Exprimer $a$, $b$, $d$ et $e$ en fonction de $c$.
  7. En déduire l’équation équilibrée.

indices:
  - |
    Dans $\mathrm{C_3H_8}$ il y a $3$ atomes de carbone et $8$ d’hydrogène ; dans $c\,\mathrm{CO_2}$, il y a $c$ atomes de carbone et $2c$ atomes d’oxygène. Il y a toujours une inconnue de plus que d’équations : on exprime tout en fonction d’une inconnue, puis on choisit sa valeur pour que tous les nombres soient entiers.
  - |
    Partie C : $\mathrm{Cu(NO_3)_2}$ contient $1$ cuivre, $2$ azotes et $6$ oxygènes. Le système s’écrit $a = c$, $b = 2e$, $b = 2c + d$, $3b = 6c + d + e$. Remplace $d = b - 2c$ et $e = \dfrac{b}{2}$ dans la dernière équation pour obtenir $b$ en fonction de $c$.

correction: |
  > **1. Démarche.** Pour chaque élément, on compte ses atomes à gauche et à droite de la flèche ; on écrit qu’ils sont en même nombre.

  On compte les atomes de chaque élément de part et d’autre de la flèche :

  | Élément | À gauche | À droite |
  | --- | --- | --- |
  | Carbone | $3a$ | $c$ |
  | Hydrogène | $8a$ | $2d$ |
  | Oxygène | $2b$ | $2c + d$ |

  **Conclusion.** Les nombres d’atomes doivent être égaux :

  $$
  \begin{cases} 3a = c \\ 8a = 2d \\ 2b = 2c + d \end{cases}
  $$

  > **2. Démarche.** Trois équations pour quatre inconnues : on exprime trois inconnues en fonction de la quatrième.

  **Étape 1 : nombre de solutions.** Si $(a\,;\,b\,;\,c\,;\,d)$ est solution, alors $(2a\,;\,2b\,;\,2c\,;\,2d)$ l’est aussi : le système n’a pas une unique solution.

  **Étape 2 : tout exprimer en fonction de $a$.**

  $$
  \begin{aligned}
  & \begin{cases} 3a = c \\ 8a = 2d \\ 2b = 2c + d \end{cases} \\[6pt]
  \iff\ & \begin{cases} c = 3a \\ d = 4a \\ 2b = 6a + 4a \end{cases} \\[6pt]
  \iff\ & \begin{cases} c = 3a \\ d = 4a \\ b = 5a \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $b = 5a$, $c = 3a$ et $d = 4a$.

  > **3. Démarche.** On choisit la plus petite valeur de $a$ qui rend tous les nombres entiers.

  La plus petite valeur possible est $a = 1$. On obtient $b = 5$, $c = 3$ et $d = 4$, qui sont bien des entiers.

  **Conclusion.** L’équation équilibrée est :

  $$
  \mathrm{C_3H_8} + 5\,\mathrm{O_2} \to 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}.
  $$

  *Vérification :* il y a $3$ carbones, $8$ hydrogènes et $10$ oxygènes de chaque côté.

  > **4. Démarche.** Même méthode ; attention, l’éthanol contient un atome d’oxygène.

  **Étape 1 : système.** On n’oublie pas l’atome d’oxygène de l’éthanol :

  | Élément | À gauche | À droite |
  | --- | --- | --- |
  | Carbone | $2a$ | $c$ |
  | Hydrogène | $6a$ | $2d$ |
  | Oxygène | $a + 2b$ | $2c + d$ |

  **Étape 2 : résolution.**

  $$
  \begin{aligned}
  & \begin{cases} 2a = c \\ 6a = 2d \\ a + 2b = 2c + d \end{cases} \\[6pt]
  \iff\ & \begin{cases} c = 2a \\ d = 3a \\ 2b = 4a + 3a - a \end{cases} \\[6pt]
  \iff\ & \begin{cases} c = 2a \\ d = 3a \\ b = 3a \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Avec $a = 1$, on obtient :

  $$
  \mathrm{C_2H_6O} + 3\,\mathrm{O_2} \to 2\,\mathrm{CO_2} + 3\,\mathrm{H_2O}.
  $$

  *Vérification :* il y a $2$ carbones, $6$ hydrogènes et $7$ oxygènes de chaque côté.

  > **5. Démarche.** On compte chaque élément de part et d’autre.

  Dans $\mathrm{Cu(NO_3)_2}$, il y a $1$ cuivre, $2$ azotes et $6$ oxygènes :

  $$
  \begin{cases} a = c & (\mathrm{Cu}) \\ b = 2e & (\mathrm{H}) \\ b = 2c + d & (\mathrm{N}) \\ 3b = 6c + d + e & (\mathrm{O}) \end{cases}
  $$

  > **6. Démarche.** On exprime $d$ et $e$ en fonction de $b$ et $c$ grâce aux équations de l’azote et de l’hydrogène, puis on remplace dans celle de l’oxygène.

  **Étape 1 : $d$ et $e$ en fonction de $b$ et $c$.** L’azote donne $d = b - 2c$, et l’hydrogène donne $e = \dfrac{b}{2}$.

  **Étape 2 : remplacement dans l’équation de l’oxygène.**

  $$
  \begin{aligned}
  3b &= 6c + (b - 2c) + \frac{b}{2} \\
  3b - b - \frac{b}{2} &= 4c \\
  \frac{3b}{2} &= 4c \\
  b &= \frac{8c}{3}
  \end{aligned}
  $$

  **Étape 3 : les autres nombres.**

  $$
  \begin{aligned}
  d &= \frac{8c}{3} - 2c = \frac{2c}{3} \\
  e &= \frac{1}{2} \times \frac{8c}{3} = \frac{4c}{3}
  \end{aligned}
  $$

  **Conclusion.** $a = c$, $b = \dfrac{8c}{3}$, $d = \dfrac{2c}{3}$ et $e = \dfrac{4c}{3}$.

  > **7. Démarche.** On choisit $c$ pour que tous les nombres soient des entiers, le plus petits possible.

  **Étape 1 : choix de $c$.** Pour que $b$, $d$ et $e$ soient entiers, $c$ doit être un multiple de $3$. La plus petite valeur est $c = 3$.

  **Étape 2 : calcul.** $a = 3$, $b = 8$, $d = 2$ et $e = 4$.

  **Conclusion.** L’équation équilibrée est :

  $$
  3\,\mathrm{Cu} + 8\,\mathrm{HNO_3} \to 3\,\mathrm{Cu(NO_3)_2} + 2\,\mathrm{NO} + 4\,\mathrm{H_2O}.
  $$

  *Vérification :* de chaque côté, il y a $3$ cuivres, $8$ hydrogènes, $8$ azotes ($6 + 2$) et $24$ oxygènes ($18 + 2 + 4$).

  **À retenir.** Un système avec plus d’inconnues que d’équations a en général une infinité de solutions. On exprime les inconnues en fonction de l’une d’elles, puis une condition supplémentaire (ici : des entiers les plus petits possible) fixe la solution.
---
