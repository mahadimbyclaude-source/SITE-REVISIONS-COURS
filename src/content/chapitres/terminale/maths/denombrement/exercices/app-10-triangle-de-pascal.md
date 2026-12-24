---
titre: Le triangle de Pascal
type: application
notion: Propriétés des coefficients binomiaux
difficulte: Facile
ordre: 10

enonce: |
  1. On donne la ligne $n = 6$ du triangle de Pascal : $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$. Écrire les lignes $n = 7$ et $n = 8$.
  2. Sans calculatrice, donner $\dbinom{20}{18}$, $\dbinom{100}{99}$ et $\dbinom{12}{0}$.
  3. Vérifier la relation de Pascal $\dbinom{8}{3} + \dbinom{8}{4} = \dbinom{9}{4}$ avec la formule des coefficients binomiaux.
  4. Calculer la somme des coefficients de la ligne $n = 8$. Était-ce prévisible ?
  5. Déterminer l’entier $n \geq 2$ tel que $\dbinom{n}{2} = 45$.

indices:
  - |
    Chaque coefficient est la somme du coefficient situé juste au-dessus et de celui situé au-dessus à gauche : $\dbinom{n}{k} = \dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k}$. Chaque ligne commence et finit par $1$.
  - |
    Symétrie : $\dbinom{n}{k} = \dbinom{n}{n - k}$. Pour la question 5, $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$.

correction: |
  > **1. Démarche.** On applique la relation de Pascal : chaque coefficient est la somme des deux voisins de la ligne précédente.

  **Ligne $7$.** On commence et on termine par $1$. Entre les deux, on additionne deux nombres voisins de la ligne $6$ : $1 + 6 = 7$, $6 + 15 = 21$, $15 + 20 = 35$, puis on continue par symétrie.

  $$
  1 \quad 7 \quad 21 \quad 35 \quad 35 \quad 21 \quad 7 \quad 1
  $$

  **Ligne $8$.** On recommence avec la ligne $7$ : $1 + 7 = 8$, $7 + 21 = 28$, $21 + 35 = 56$, $35 + 35 = 70$, puis on continue par symétrie.

  $$
  1 \quad 8 \quad 28 \quad 56 \quad 70 \quad 56 \quad 28 \quad 8 \quad 1
  $$

  > **2. Démarche.** On utilise la symétrie pour se ramener à un petit $k$, puis les valeurs particulières.

  **Étape 1 : symétrie.** On utilise $\dbinom{n}{k} = \dbinom{n}{n - k}$ :

  $$
  \begin{aligned}
  \binom{20}{18} &= \binom{20}{2} = \frac{20 \times 19}{2} = 190 \\
  \binom{100}{99} &= \binom{100}{1} = 100
  \end{aligned}
  $$

  **Étape 2 : valeur particulière.** $\dbinom{12}{0} = 1$ : il y a une seule façon de ne rien choisir.

  > **3. Démarche.** On calcule chaque coefficient avec $\dbinom{n}{k} = \dfrac{n(n - 1)\cdots(n - k + 1)}{k!}$.

  **Étape 1 : les trois coefficients.**

  $$
  \begin{aligned}
  \binom{8}{3} &= \frac{8 \times 7 \times 6}{3!} \\
  &= \frac{336}{6} \\
  &= 56 \\
  \binom{8}{4} &= \frac{8 \times 7 \times 6 \times 5}{4!} \\
  &= \frac{1\,680}{24} \\
  &= 70 \\
  \binom{9}{4} &= \frac{9 \times 8 \times 7 \times 6}{4!} \\
  &= \frac{3\,024}{24} \\
  &= 126
  \end{aligned}
  $$

  **Conclusion.** $56 + 70 = 126$ : la relation de Pascal est vérifiée.

  > **4. Démarche.** On additionne, puis on compare à la propriété $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$.

  **Étape 1 : somme.** $1 + 8 + 28 + 56 + 70 + 56 + 28 + 8 + 1 = 256$.

  **Étape 2 : comparaison.** $2^8 = 256$ : c’est la même valeur.

  **Conclusion.** C’était prévisible. Le coefficient $\dbinom{8}{k}$ compte les parties à $k$ éléments d’un ensemble à $8$ éléments. En additionnant pour tous les $k$, on compte toutes ses parties, et il y en a $2^8$.

  > **5. Démarche.** On remplace par la formule et on résout une équation du second degré.

  **Étape 1 : équation.** $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$, donc :

  $$
  \begin{aligned}
  & \frac{n(n - 1)}{2} = 45 \\
  \iff\ & n(n - 1) = 90 \\
  \iff\ & n^2 - n - 90 = 0.
  \end{aligned}
  $$

  **Étape 2 : discriminant.** $\Delta = (-1)^2 - 4 \times 1 \times (-90) = 361 = 19^2$. Les solutions réelles sont :

  $$
  \begin{aligned}
  n_1 &= \frac{1 - 19}{2} = -9 \\
  n_2 &= \frac{1 + 19}{2} = 10
  \end{aligned}
  $$

  **Étape 3 : choix.** $n$ est un entier supérieur ou égal à $2$ : on rejette $-9$.

  **Conclusion.** $n = 10$.

  *Vérification :* $\dbinom{10}{2} = \dfrac{10 \times 9}{2} = 45$.

  **À retenir.** Le triangle de Pascal se construit par additions grâce à la relation de Pascal. La symétrie $\dbinom{n}{k} = \dbinom{n}{n - k}$ simplifie les calculs, et la somme de la ligne $n$ vaut $2^n$.
---
