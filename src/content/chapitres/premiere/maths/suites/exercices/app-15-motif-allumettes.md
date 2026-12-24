---
titre: Une suite construite à partir d’un motif
type: application
notion: Suites arithmétiques
difficulte: Facile
ordre: 15

enonce: |
  On aligne des carrés construits avec des allumettes : chaque côté d’un carré est une allumette, et deux carrés voisins partagent l’allumette qui les sépare. La figure $1$ (un carré) utilise $4$ allumettes, la figure $2$ (deux carrés côte à côte) en utilise $7$.

  Pour tout entier $n \geq 1$, on note $a_n$ le nombre d’allumettes de la figure $n$, formée de $n$ carrés alignés.

  1. Calculer $a_3$, puis expliquer pourquoi $a_{n+1} = a_n + 3$ pour tout $n \geq 1$.
  2. En déduire la nature de la suite $(a_n)$, puis exprimer $a_n$ en fonction de $n$.
  3. Combien d’allumettes faut-il pour aligner $50$ carrés ?
  4. Avec une boîte de $200$ allumettes, combien de carrés peut-on aligner au maximum ?
  5. On construit séparément les figures $1$, $2$, …, $10$. Combien d’allumettes faut-il en tout ?

indices:
  - |
    Quand on ajoute un carré au bout de la rangée, l’un de ses quatre côtés est déjà en place.
  - |
    Le premier terme est $a_1 = 4$, pas $a_0$ : utilise $a_n = a_1 + (n - 1)r$. Pour la question 4, cherche le plus grand entier $n$ tel que $a_n \leq 200$.
  - |
    Pour la question 5, c’est une somme de termes consécutifs d’une suite arithmétique : (nombre de termes) $\times \dfrac{\text{premier} + \text{dernier}}{2}$.

correction: |
  > **1. Démarche.** Pour passer d’une figure à la suivante, on regarde ce qu’on **ajoute**. On ajoute un carré au bout de la rangée, mais son côté gauche existe déjà : c’est le côté droit du dernier carré.

  **Étape 1 : ce qu’on ajoute.** Pour ajouter un carré au bout de la rangée, on a déjà son côté gauche. Il manque le haut, le bas et le côté droit : il faut $3$ allumettes de plus.

  **Étape 2 : calcul de $a_3$.** La figure $3$ s’obtient en ajoutant un carré à la figure $2$ :

  $$
  \begin{aligned}
  a_3 &= a_2 + 3 \\
  &= 7 + 3 \\
  &= 10.
  \end{aligned}
  $$

  **Étape 3 : cas général.** Le raisonnement est le même pour n’importe quelle figure : la figure $n + 1$ est la figure $n$ à laquelle on ajoute $3$ allumettes.

  **Conclusion.** $a_3 = 10$ et, pour tout $n \geq 1$, $a_{n+1} = a_n + 3$.

  > **2. Démarche.** Une relation de la forme $a_{n+1} = a_n + r$, avec $r$ constant, est exactement la définition d’une suite arithmétique. Attention, le premier terme est $a_1$ : on utilise la formule $a_n = a_p + (n - p)r$ avec $p = 1$.

  **Étape 1 : nature.** On passe d’un terme au suivant en ajoutant toujours $3$ : la suite $(a_n)$ est **arithmétique** de raison $r = 3$ et de premier terme $a_1 = 4$.

  **Étape 2 : expression.** Pour tout $n \geq 1$ :

  $$
  \begin{aligned}
  a_n &= a_1 + (n - 1) \times 3 \\
  &= 4 + 3n - 3 \\
  &= 3n + 1.
  \end{aligned}
  $$

  *Vérification :* $a_2 = 3 \times 2 + 1 = 7$ et $a_3 = 3 \times 3 + 1 = 10$.

  **Conclusion.** Pour tout $n \geq 1$, $a_n = 3n + 1$.

  > **3. Démarche.** On a maintenant une formule explicite : on remplace directement $n$ par $50$, sans calculer les termes un par un.

  $$
  a_{50} = 3 \times 50 + 1 = 151.
  $$

  **Conclusion.** Il faut $151$ allumettes pour aligner $50$ carrés.

  > **4. Démarche.** On cherche le plus grand nombre de carrés $n$ tel que la figure utilise au plus $200$ allumettes, c’est-à-dire tel que $a_n \leq 200$. On résout cette inéquation, puis on garde le plus grand **entier** qui convient.

  **Étape 1 : inéquation.**

  $$
  \begin{aligned}
  a_n \leq 200 &\iff 3n + 1 \leq 200 \\
  &\iff 3n \leq 199 \\
  &\iff n \leq \frac{199}{3}.
  \end{aligned}
  $$

  **Étape 2 : plus grand entier.** $\dfrac{199}{3} \approx 66{,}3$, donc le plus grand entier qui convient est $66$.

  *Vérification :* $a_{66} = 3 \times 66 + 1 = 199 \leq 200$, mais $a_{67} = 202 > 200$.

  **Conclusion.** Avec $200$ allumettes, on peut aligner au maximum $66$ carrés.

  > **5. Démarche.** Le total est $a_1 + a_2 + \cdots + a_{10}$ : une somme de termes consécutifs d’une suite arithmétique. On compte les termes, puis on applique (nombre de termes) $\times \dfrac{\text{premier} + \text{dernier}}{2}$.

  **Étape 1 : nombre de termes et termes extrêmes.** De $a_1$ à $a_{10}$, il y a $10$ termes. Le premier vaut $a_1 = 4$ et le dernier $a_{10} = 3 \times 10 + 1 = 31$.

  **Étape 2 : somme.**

  $$
  \begin{aligned}
  a_1 + a_2 + \cdots + a_{10} &= 10 \times \frac{4 + 31}{2} \\
  &= 10 \times 17{,}5 \\
  &= 175.
  \end{aligned}
  $$

  **Conclusion.** Il faut $175$ allumettes en tout pour construire séparément les dix figures.

  **À retenir.** Dans un motif, on cherche ce qu’on ajoute à chaque étape. Si c’est toujours la même quantité, la suite est arithmétique. Repère bien le rang du premier terme ($a_0$ ou $a_1$) avant d’écrire la formule.
---
