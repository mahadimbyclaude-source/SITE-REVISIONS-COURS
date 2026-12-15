---
titre: Nombres parfaits pairs
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - nombres-premiers
  - pgcd-bezout-gauss
ordre: 2

enonce: |
  Pour tout entier naturel non nul $n$, on note $\sigma(n)$ la somme de ses diviseurs positifs. On dit que $n$ est **parfait** si $\sigma(n) = 2n$, c’est-à-dire si $n$ est égal à la somme de ses diviseurs positifs autres que lui-même.

  **Partie A. Premiers exemples.**

  1. Calculer $\sigma(6)$, $\sigma(12)$ et $\sigma(28)$. Lesquels de ces nombres sont parfaits ?
  2. Soit $k$ un entier naturel. Montrer que $\sigma\left(2^k\right) = 2^{k+1} - 1$. Une puissance de $2$ peut-elle être parfaite ?

  **Partie B. Une famille de nombres parfaits.**

  Soit $k \geq 1$ un entier et $q$ un nombre premier impair. On pose $n = 2^k q$.

  3. Donner la liste des diviseurs positifs de $n$, et montrer que $\sigma(n) = \left(2^{k+1} - 1\right)(q + 1)$.
  4. Montrer que $n$ est parfait si et seulement si $q = 2^{k+1} - 1$.
  5. En déduire deux nouveaux nombres parfaits, en utilisant que $31$ et $127$ sont premiers.
  6. Le nombre $2^{10} \times \left(2^{11} - 1\right)$ est-il de la forme étudiée dans la partie B avec $q$ premier ? On rappelle que $2^{11} - 1 = 2047 = 23 \times 89$.

indices:
  - |
    $\sigma\left(2^k\right) = 1 + 2 + 2^2 + \dots + 2^k$ est la somme des termes d’une suite géométrique.
  - |
    D’après la décomposition, les diviseurs de $2^k q$ sont les $2^i$ et les $2^i q$ pour $0 \leq i \leq k$. Factorise la somme par $(1 + q)$.
  - |
    Pour la question 4, développe $\left(2^{k+1} - 1\right)(q + 1) = 2^{k+1} q$ : les termes en $2^{k+1} q$ se simplifient.

correction: |
  **Partie A.**

  > **1. Démarche.** On liste les diviseurs et on les additionne.

  - Diviseurs de $6$ : $1, 2, 3, 6$ ; $\sigma(6) = 12 = 2 \times 6$ : $6$ est parfait.
  - Diviseurs de $12$ : $1, 2, 3, 4, 6, 12$ ; $\sigma(12) = 28 \neq 24$ : $12$ n’est pas parfait.
  - Diviseurs de $28$ : $1, 2, 4, 7, 14, 28$ ; $\sigma(28) = 56 = 2 \times 28$ : $28$ est parfait.

  > **2. Démarche.** Les diviseurs de $2^k$ sont $1, 2, \dots, 2^k$ ; on somme une suite géométrique de raison $2$.

  $$
  \sigma\left(2^k\right) = 1 + 2 + \dots + 2^k = \frac{2^{k+1} - 1}{2 - 1} = 2^{k+1} - 1.
  $$

  Comme $2^{k+1} - 1 \neq 2^{k+1} = 2 \times 2^k$, une puissance de $2$ n’est jamais parfaite (il « manque » $1$).

  **Partie B.**

  > **3. Démarche.** On utilise la description des diviseurs à partir de la décomposition $n = 2^k q$, puis on factorise.

  Les diviseurs positifs de $n$ sont les $2^i q^j$ avec $0 \leq i \leq k$ et $j \in \{0, 1\}$ : ce sont $1, 2, \dots, 2^k$ et $q, 2q, \dots, 2^k q$. Donc

  $$
  \sigma(n) = \left(1 + 2 + \dots + 2^k\right) + q\left(1 + 2 + \dots + 2^k\right) = \left(2^{k+1} - 1\right)(q + 1).
  $$

  > **4. Démarche.** On écrit l’égalité $\sigma(n) = 2n$ et on la simplifie, en raisonnant par équivalences.

  $n$ est parfait $\iff \left(2^{k+1} - 1\right)(q + 1) = 2^{k+1} q$. En développant, le membre de gauche vaut $2^{k+1} q + 2^{k+1} - q - 1$. L’égalité équivaut donc à $2^{k+1} - q - 1 = 0$, soit $q = 2^{k+1} - 1$.

  > **5. Démarche.** On choisit $k$ pour que $2^{k+1} - 1$ soit l’un des nombres premiers donnés.

  - $31 = 2^5 - 1$, avec $k = 4$ : $n = 2^4 \times 31 = 496$ est parfait.
  - $127 = 2^7 - 1$, avec $k = 6$ : $n = 2^6 \times 127 = 8128$ est parfait.

  Vérification pour $496$ : $\sigma(496) = 31 \times 32 = 992 = 2 \times 496$. On retrouve aussi $6 = 2 \times 3$ ($k = 1$) et $28 = 2^2 \times 7$ ($k = 2$).

  > **6. Démarche.** On regarde si le facteur impair est premier.

  $2^{11} - 1 = 2047 = 23 \times 89$ n’est pas premier : le nombre $2^{10} \times 2047$ n’est pas de la forme $2^k q$ avec $q$ premier, et la partie B ne s’applique pas. (On peut vérifier qu’il n’est d’ailleurs pas parfait.)

  Conclusion : $6$ et $28$ sont parfaits, $12$ et les puissances de $2$ ne le sont pas ; $2^k q$ avec $q$ premier impair est parfait si et seulement si $q = 2^{k+1} - 1$, ce qui donne $6$, $28$, $496$, $8128$.

  **À retenir.** La décomposition en facteurs premiers donne la liste des diviseurs, ce qui permet de calculer leur somme. Les nombres parfaits pairs sont liés aux nombres premiers de la forme $2^p - 1$ (nombres de Mersenne).
---
