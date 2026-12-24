---
titre: Parité, divisibilité et irrationalité
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - implication
ordre: 2

enonce: |
  Dans tout l’exercice, les lettres $a$, $b$, $n$, $p$, $q$ désignent des entiers.

  **Partie A. Les multiples de 3**

  1. Montrer que si $n$ est divisible par $3$, alors $n^2$ est divisible par $3$.
  2. Montrer que si $n$ n’est pas divisible par $3$, alors $n^2$ n’est pas divisible par $3$. On distinguera les cas $n = 3k + 1$ et $n = 3k + 2$.
  3. En déduire que $n^2$ est divisible par $3$ si et seulement si $n$ est divisible par $3$.
  4. Montrer par l’absurde que $\sqrt{3}$ est irrationnel.

  **Partie B. Une équivalence**

  5. Montrer que si $a + b$ est pair, alors $a - b$ est pair, puis que $a^2 - b^2$ est divisible par $4$.
  6. Montrer par contraposée que si $a^2 - b^2$ est divisible par $4$, alors $a + b$ est pair. Conclure.

  **Partie C. Une implication surprenante**

  7. Montrer que pour tout entier naturel $n$, $n^2 + n + 1$ est impair.
  8. L’implication « pour tout entier naturel $n$, si $n^2 + n + 1$ est pair, alors $n = 7$ » est-elle vraie ?

indices:
  - |
    Question 2 : développe $(3k + 1)^2$ et $(3k + 2)^2$, et écris-les sous la forme $3m + 1$. Question 4 : suppose $\sqrt{3} = \dfrac{p}{q}$ avec une fraction irréductible, et imite la démonstration du cours pour $\sqrt{2}$.
  - |
    Question 5 : $a - b = (a + b) - 2b$. Question 6 : si $a + b$ est impair, alors $a - b$ aussi, et le produit de deux impairs est impair. Question 8 : une implication dont l’hypothèse est toujours fausse est toujours vraie.

correction: |
  > **1. Démarche.** On écrit $n = 3k$ et on calcule $n^2$.

  On suppose que $n$ est divisible par $3$ : $n = 3k$, avec $k$ entier. Alors :

  $$
  n^2 = 9k^2 = 3 \times (3k^2).
  $$

  **Conclusion.** $3k^2$ est un entier, donc $n^2$ est divisible par $3$.

  > **2. Démarche.** Un entier non divisible par $3$ a pour reste $1$ ou $2$ : on traite les deux cas.

  On suppose que $n$ n’est pas divisible par $3$. Son reste dans la division par $3$ est $1$ ou $2$.

  **Cas 1 : $n = 3k + 1$.**

  $$
  \begin{aligned}
  n^2 &= 9k^2 + 6k + 1 \\
  &= 3(3k^2 + 2k) + 1.
  \end{aligned}
  $$

  **Cas 2 : $n = 3k + 2$.**

  $$
  \begin{aligned}
  n^2 &= 9k^2 + 12k + 4 \\
  &= 3(3k^2 + 4k + 1) + 1.
  \end{aligned}
  $$

  **Conclusion.** Dans les deux cas, le reste de $n^2$ dans la division par $3$ est $1$ : $n^2$ n’est pas divisible par $3$.

  > **3. Démarche.** La question 1 est le sens « $\Leftarrow$ », la question 2 est la contraposée du sens « $\Rightarrow$ ».

  **Sens « $n$ divisible par $3$ $\Rightarrow$ $n^2$ divisible par $3$ ».** C’est la question 1.

  **Sens « $n^2$ divisible par $3$ $\Rightarrow$ $n$ divisible par $3$ ».** Sa contraposée est « $n$ non divisible par $3$ $\Rightarrow$ $n^2$ non divisible par $3$ ». C’est la question 2 : elle est vraie, donc ce sens est vrai.

  **Conclusion.** $n^2$ est divisible par $3$ si et seulement si $n$ est divisible par $3$.

  > **4. Démarche.** On suppose $\sqrt{3}$ rationnel, et on montre que $p$ et $q$ sont tous les deux multiples de $3$.

  **Étape 1 : supposition.** On suppose que $\sqrt{3}$ est rationnel. On peut donc écrire $\sqrt{3} = \dfrac{p}{q}$, où $p$ et $q$ sont des entiers strictement positifs et la fraction est irréductible.

  **Étape 2 : $p$ est divisible par $3$.** On élève au carré : $3 = \dfrac{p^2}{q^2}$, donc $p^2 = 3q^2$. $p^2$ est divisible par $3$, donc $p$ aussi, d’après la question 3. On écrit $p = 3k$.

  **Étape 3 : $q$ est divisible par $3$.** On remplace dans $p^2 = 3q^2$ :

  $$
  \begin{aligned}
  9k^2 &= 3q^2 \\
  3k^2 &= q^2
  \end{aligned}
  $$

  $q^2$ est divisible par $3$, donc $q$ aussi.

  **Étape 4 : contradiction.** $p$ et $q$ sont tous les deux divisibles par $3$ : la fraction $\dfrac{p}{q}$ n’est pas irréductible. C’est absurde.

  **Conclusion.** $\sqrt{3}$ est irrationnel.

  > **5. Démarche.** On écrit $a - b$ à l’aide de $a + b$, puis on factorise $a^2 - b^2$.

  **Étape 1 : parité de $a - b$.** On suppose que $a + b$ est pair. On écrit :

  $$
  a - b = (a + b) - 2b.
  $$

  C’est la différence de deux nombres pairs : $a - b$ est pair.

  **Étape 2 : divisibilité par $4$.** On écrit $a + b = 2u$ et $a - b = 2v$, avec $u$ et $v$ entiers :

  $$
  \begin{aligned}
  a^2 - b^2 &= (a - b)(a + b) \\
  &= 2v \times 2u \\
  &= 4uv.
  \end{aligned}
  $$

  **Conclusion.** Si $a + b$ est pair, alors $a - b$ est pair et $a^2 - b^2$ est divisible par $4$.

  > **6. Démarche.** La contraposée est « si $a + b$ est impair, alors $a^2 - b^2$ n’est pas divisible par $4$ ».

  **Étape 1 : la contraposée.** « Si $a + b$ est impair, alors $a^2 - b^2$ n’est pas divisible par $4$. »

  **Étape 2 : démonstration.** On suppose que $a + b$ est impair. $a - b = (a + b) - 2b$ est la différence d’un nombre impair et d’un nombre pair : il est impair. Donc $a^2 - b^2 = (a - b)(a + b)$ est le produit de deux nombres impairs : il est impair. Il n’est pas divisible par $4$.

  La contraposée est vraie, donc l’implication aussi.

  **Conclusion.** Avec la question 5, on obtient une équivalence : $a + b$ est pair si et seulement si $a^2 - b^2$ est divisible par $4$.

  > **7. Démarche.** On factorise $n^2 + n$.

  **Étape 1 : factorisation.** $n^2 + n = n(n + 1)$ est le produit de deux entiers consécutifs. L’un des deux est pair, donc $n^2 + n$ est pair.

  **Conclusion.** $n^2 + n + 1$ est un nombre pair plus $1$ : il est impair pour tout entier naturel $n$.

  > **8. Démarche.** On regarde quand l’hypothèse est vraie.

  **Étape 1 : chercher un contre-exemple.** Un contre-exemple serait un entier $n$ pour lequel l’hypothèse est vraie et la conclusion fausse : $n^2 + n + 1$ pair, et $n \neq 7$.

  **Étape 2 : il n’y en a pas.** D’après la question 7, $n^2 + n + 1$ n’est jamais pair. L’hypothèse n’est jamais vraie.

  **Conclusion.** Il n’existe aucun contre-exemple : l’implication est vraie. La conclusion « $n = 7$ » n’a aucune importance.

  **À retenir.** Pour démontrer une équivalence, on démontre souvent un sens directement et l’autre par contraposée. Une implication dont l’hypothèse n’est jamais vérifiée est vraie.
---
