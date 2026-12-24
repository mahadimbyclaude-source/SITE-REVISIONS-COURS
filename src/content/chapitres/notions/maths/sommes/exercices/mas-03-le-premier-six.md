---
titre: Le premier six
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - sommes
  - Dérivation (Première)
  - Variables aléatoires (Première)
ordre: 3

enonce: |
  Soit $n \geq 1$ un entier.

  **Partie A. Une somme obtenue en dérivant**

  Pour tout réel $x \neq 1$, on pose $f(x) = \displaystyle\sum_{k=0}^{n} x^k$.

  1. Donner une expression de $f(x)$ sans le symbole $\Sigma$.
  2. Calculer $f'(x)$ de deux façons et en déduire que pour tout $x \neq 1$ :
     $$
     \sum_{k=1}^{n} k\,x^{k-1} = \frac{1 - (n + 1)x^n + n\,x^{n+1}}{(1 - x)^2}.
     $$
  3. Vérifier cette formule pour $n = 2$.
  4. Calculer $\displaystyle\sum_{k=1}^{10} k \times 2^{k-1}$.

  **Partie B. Attendre le six**

  On lance un dé équilibré à six faces au plus $n$ fois, et on s’arrête dès qu’on obtient un $6$. On note $X$ le rang du lancer où l’on obtient le premier $6$, avec $X = 0$ si on n’obtient aucun $6$ en $n$ lancers. On pose $q = \dfrac{5}{6}$.

  5. Pour $1 \leq k \leq n$, montrer que $P(X = k) = \dfrac{1}{6}\,q^{k-1}$. Calculer $P(X = 0)$ et vérifier que la somme des probabilités vaut $1$.
  6. Montrer que l’espérance de $X$ vaut $E(X) = 6 - (n + 6)\,q^n$.
  7. Calculer $E(X)$ pour $n = 1$ et vérifier ce résultat directement, puis donner une valeur approchée de $E(X)$ pour $n = 10$.
  8. On admet que $n\,q^n$ tend vers $0$ quand $n$ tend vers $+\infty$. Quelle est la limite de $E(X)$ ? Interpréter.

indices:
  - |
    Question 2 : dérive $\displaystyle\sum_{k=0}^{n} x^k$ terme à terme d’une part, et le quotient $\dfrac{1 - x^{n+1}}{1 - x}$ d’autre part. Question 4 : $x = 2$.
  - |
    Question 5 : $X = k$ signifie « pas de $6$ aux $k - 1$ premiers lancers, puis un $6$ », les lancers étant indépendants. Question 6 : $E(X) = \displaystyle\sum_{k=1}^{n} k \times \frac{1}{6}\,q^{k-1}$ (le terme $k = 0$ est nul) : applique la partie A avec $x = q$, puis simplifie $(n + 1)q^n - n\,q^{n+1}$ en factorisant par $q^n$.

correction: |
  > **1. Démarche.** On reconnaît une somme géométrique de raison $x \neq 1$.

  $f(x) = \dfrac{1 - x^{n+1}}{1 - x}$.

  > **2. Démarche.** On dérive terme à terme la forme avec $\Sigma$ (une somme de fonctions puissances), puis on dérive le quotient ; les deux résultats sont égaux.

  **Étape 1 : dériver la somme terme à terme.** Terme à terme : la dérivée de $x^k$ est $k\,x^{k-1}$, et celle de $x^0 = 1$ est nulle, donc $f'(x) = \displaystyle\sum_{k=1}^{n} k\,x^{k-1}$.

  **Étape 2 : dériver le quotient.** Avec le quotient $\dfrac{u}{v}$, $u(x) = 1 - x^{n+1}$, $v(x) = 1 - x$, $u'(x) = -(n + 1)x^n$ et $v'(x) = -1$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{-(n + 1)x^n(1 - x) + (1 - x^{n+1})}{(1 - x)^2} \\
  &= \frac{1 - (n + 1)x^n + (n + 1)x^{n+1} - x^{n+1}}{(1 - x)^2} \\
  &= \frac{1 - (n + 1)x^n + n\,x^{n+1}}{(1 - x)^2}.
  \end{aligned}
  $$

  > **3. Démarche.** On développe le membre de droite multiplié par $(1 - x)^2$ et on compare.

  Pour $n = 2$, il faut vérifier que $(1 + 2x)(1 - x)^2 = 1 - 3x^2 + 2x^3$. Or $(1 + 2x)(1 - 2x + x^2) = 1 - 2x + x^2 + 2x - 4x^2 + 2x^3 = 1 - 3x^2 + 2x^3$.

  > **4. Démarche.** On applique la formule avec $x = 2$ et $n = 10$.

  $$
  \begin{aligned}
  \sum_{k=1}^{10} k \times 2^{k-1} &= \frac{1 - 11 \times 2^{10} + 10 \times 2^{11}}{(1 - 2)^2} \\
  &= 1 - 11\,264 + 20\,480 \\
  &= 9\,217.
  \end{aligned}
  $$

  > **5. Démarche.** L’événement $X = k$ est une succession de lancers indépendants : $k - 1$ échecs puis un succès. L’événement $X = 0$ correspond à $n$ échecs.

  On pose $q = \dfrac{5}{6}$, la probabilité de ne pas obtenir $6$ à un lancer.

  **Étape 1 : loi de $X$.** Les lancers sont indépendants, donc on multiplie les probabilités.

  - Pour $1 \leq k \leq n$, $X = k$ signifie « $k - 1$ échecs, puis un succès » : $P(X = k) = q^{k-1} \times \dfrac{1}{6}$.
  - $X = 0$ signifie « $n$ échecs » : $P(X = 0) = q^n$.

  **Étape 2 : somme des probabilités.** On utilise la somme géométrique, avec $1 - q = \dfrac{1}{6}$ :

  $$
  \begin{aligned}
  \sum_{k=1}^{n} \frac{1}{6}\,q^{k-1} + q^n &= \frac{1}{6} \times \frac{1 - q^n}{1 - q} + q^n \\
  &= (1 - q^n) + q^n \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** La somme des probabilités vaut bien $1$.

  > **6. Démarche.** On écrit l’espérance comme une somme, on reconnaît la partie A avec $x = q$, puis on simplifie.

  $$
  \begin{aligned}
  E(X) &= 0 \times q^n + \sum_{k=1}^{n} k \times \frac{1}{6}\,q^{k-1} \\
  &= \frac{1}{6} \times \frac{1 - (n + 1)q^n + n\,q^{n+1}}{(1 - q)^2}.
  \end{aligned}
  $$

  Comme $(1 - q)^2 = \dfrac{1}{36}$, $E(X) = 6\big(1 - (n + 1)q^n + n\,q^{n+1}\big)$. Or $(n + 1)q^n - n\,q^{n+1} = q^n\left(n + 1 - \dfrac{5n}{6}\right) = q^n \times \dfrac{n + 6}{6}$. Donc $E(X) = 6 - (n + 6)\,q^n$.

  > **7. Démarche.** On applique la formule, puis on recalcule directement l’espérance quand $n = 1$.

  Pour $n = 1$ : $E(X) = 6 - 7 \times \dfrac{5}{6} = \dfrac{1}{6}$. Directement, $X$ vaut $1$ avec probabilité $\dfrac{1}{6}$ et $0$ sinon, donc $E(X) = \dfrac{1}{6}$.

  Pour $n = 10$ : $E(X) = 6 - 16 \times \left(\dfrac{5}{6}\right)^{10} \approx 6 - 16 \times 0{,}1615 \approx 3{,}42$.

  > **8. Démarche.** On utilise $(n + 6)q^n = n\,q^n + 6\,q^n$, et $q^n \to 0$ car $0 < q < 1$.

  $n\,q^n \to 0$ et $6\,q^n \to 0$, donc $E(X) \to 6$. Quand on peut lancer le dé autant qu’on veut, il faut en moyenne $6$ lancers pour obtenir le premier $6$ : c’est l’inverse de la probabilité $\dfrac{1}{6}$ du succès.

  **À retenir.** Dériver une somme géométrique donne les sommes $\displaystyle\sum k\,x^{k-1}$, qui apparaissent dans toutes les espérances de « temps d’attente ».
---
