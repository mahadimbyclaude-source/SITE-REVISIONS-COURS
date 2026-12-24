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

  | $n$ | Diviseurs positifs | $\sigma(n)$ | $2n$ | Parfait ? |
  | --- | --- | --- | --- | --- |
  | $6$ | $1$, $2$, $3$, $6$ | $12$ | $12$ | oui |
  | $12$ | $1$, $2$, $3$, $4$, $6$, $12$ | $28$ | $24$ | non |
  | $28$ | $1$, $2$, $4$, $7$, $14$, $28$ | $56$ | $56$ | oui |

  **Conclusion.** $6$ et $28$ sont parfaits, $12$ ne l’est pas.

  > **2. Démarche.** Les diviseurs de $2^k$ sont $1, 2, \dots, 2^k$ ; on somme une suite géométrique de raison $2$.

  **Étape 1 : diviseurs.** Les diviseurs positifs de $2^k$ sont $1$, $2$, $2^2$, …, $2^k$.

  **Étape 2 : somme géométrique.** Il y a $k + 1$ termes, et la raison est $2$ :

  $$
  \begin{aligned}
  \sigma\left(2^k\right) &= 1 + 2 + \cdots + 2^k \\
  &= \frac{2^{k+1} - 1}{2 - 1} \\
  &= 2^{k+1} - 1.
  \end{aligned}
  $$

  **Étape 3 : nombre parfait ?** Il faudrait $\sigma\left(2^k\right) = 2 \times 2^k = 2^{k+1}$. Or $2^{k+1} - 1 \neq 2^{k+1}$.

  **Conclusion.** Une puissance de $2$ n’est jamais parfaite : il « manque » toujours $1$.

  **Partie B.**

  > **3. Démarche.** On utilise la description des diviseurs à partir de la décomposition $n = 2^k q$, puis on factorise.

  **Étape 1 : liste des diviseurs.** $n = 2^k q$, avec $q$ premier impair. Ses diviseurs sont les $2^i q^j$, avec $0 \leq i \leq k$ et $j = 0$ ou $1$ :

  - $1$, $2$, $2^2$, …, $2^k$ ;
  - $q$, $2q$, $2^2q$, …, $2^kq$.

  **Étape 2 : somme.** On met $q$ en facteur dans la seconde série, puis on utilise la question 2 :

  $$
  \begin{aligned}
  \sigma(n) &= \left(1 + 2 + \cdots + 2^k\right) + q\left(1 + 2 + \cdots + 2^k\right) \\
  &= \left(1 + 2 + \cdots + 2^k\right)(1 + q) \\
  &= \left(2^{k+1} - 1\right)(q + 1).
  \end{aligned}
  $$

  > **4. Démarche.** On écrit l’égalité $\sigma(n) = 2n$ et on la simplifie, en raisonnant par équivalences.

  $n$ est parfait si et seulement si $\sigma(n) = 2n = 2^{k+1}q$ :

  $$
  \begin{aligned}
  &\ \left(2^{k+1} - 1\right)(q + 1) = 2^{k+1}q \\
  \iff&\ 2^{k+1}q + 2^{k+1} - q - 1 = 2^{k+1}q \\
  \iff&\ 2^{k+1} - q - 1 = 0 \\
  \iff&\ q = 2^{k+1} - 1.
  \end{aligned}
  $$

  **Conclusion.** $n = 2^kq$ est parfait si et seulement si $q = 2^{k+1} - 1$.

  > **5. Démarche.** On choisit $k$ pour que $2^{k+1} - 1$ soit l’un des nombres premiers donnés.

  **Avec $q = 31$.** $31 = 2^5 - 1$, donc $k + 1 = 5$ et $k = 4$ : $n = 2^4 \times 31 = 496$.

  **Avec $q = 127$.** $127 = 2^7 - 1$, donc $k + 1 = 7$ et $k = 6$ : $n = 2^6 \times 127 = 8\,128$.

  **Conclusion.** $496$ et $8\,128$ sont parfaits.

  *Vérification :* $\sigma(496) = 31 \times 32 = 992 = 2 \times 496$. On retrouve aussi $6 = 2 \times 3$ (pour $k = 1$) et $28 = 2^2 \times 7$ (pour $k = 2$).

  > **6. Démarche.** On regarde si le facteur impair est premier.

  **Étape 1 : facteur impair.** Ici $k = 10$ et le facteur impair est $2^{11} - 1 = 2\,047 = 23 \times 89$ : il n’est pas premier.

  **Conclusion.** Non : ce nombre n’est pas de la forme $2^kq$ avec $q$ premier, et la partie B ne s’applique pas. On peut d’ailleurs vérifier qu’il n’est pas parfait.

  **À retenir.** La décomposition en facteurs premiers donne la liste des diviseurs, ce qui permet de calculer leur somme. Les nombres parfaits pairs sont liés aux nombres premiers de la forme $2^p - 1$ (nombres de Mersenne).
---
