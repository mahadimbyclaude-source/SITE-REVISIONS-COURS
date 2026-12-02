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

  Ligne $7$ : $1 \quad 7 \quad 21 \quad 35 \quad 35 \quad 21 \quad 7 \quad 1$ (par exemple $21 = 6 + 15$ et $35 = 15 + 20$).

  Ligne $8$ : $1 \quad 8 \quad 28 \quad 56 \quad 70 \quad 56 \quad 28 \quad 8 \quad 1$.

  > **2. Démarche.** On utilise la symétrie pour se ramener à un petit $k$, puis les valeurs particulières.

  $\dbinom{20}{18} = \dbinom{20}{2} = \dfrac{20 \times 19}{2} = 190$ ; $\dbinom{100}{99} = \dbinom{100}{1} = 100$ ; $\dbinom{12}{0} = 1$.

  > **3. Démarche.** On calcule chaque coefficient avec $\dbinom{n}{k} = \dfrac{n(n - 1)\cdots(n - k + 1)}{k!}$.

  $\dbinom{8}{3} = \dfrac{8 \times 7 \times 6}{6} = 56$, $\dbinom{8}{4} = \dfrac{8 \times 7 \times 6 \times 5}{24} = 70$ et $\dbinom{9}{4} = \dfrac{9 \times 8 \times 7 \times 6}{24} = 126$. On a bien $56 + 70 = 126$.

  > **4. Démarche.** On additionne, puis on compare à la propriété $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$.

  $1 + 8 + 28 + 56 + 70 + 56 + 28 + 8 + 1 = 256 = 2^8$. C’était prévisible : la somme compte toutes les parties d’un ensemble à $8$ éléments, classées selon leur nombre d’éléments.

  > **5. Démarche.** On remplace par la formule et on résout une équation du second degré.

  $\dfrac{n(n - 1)}{2} = 45 \iff n^2 - n - 90 = 0$. Le discriminant vaut $1 + 360 = 361 = 19^2$, et les racines sont $\dfrac{1 + 19}{2} = 10$ et $\dfrac{1 - 19}{2} = -9$. Comme $n \geq 2$, $n = 10$.

  **À retenir.** Le triangle de Pascal se construit par additions grâce à la relation de Pascal. La symétrie $\dbinom{n}{k} = \dbinom{n}{n - k}$ simplifie les calculs, et la somme de la ligne $n$ vaut $2^n$.
---
