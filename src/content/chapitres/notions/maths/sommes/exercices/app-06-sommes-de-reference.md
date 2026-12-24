---
titre: Utiliser les sommes de référence
type: application
notion: Sommes à connaître
difficulte: Facile
ordre: 6

enonce: |
  Calculer les sommes suivantes.

  1. $\displaystyle\sum_{k=1}^{100} k$
  2. $\displaystyle\sum_{k=1}^{10} k^2$
  3. $\displaystyle\sum_{k=0}^{10} 2^k$, puis $\displaystyle\sum_{k=1}^{10} 2^k$
  4. $\displaystyle\sum_{k=0}^{n} \left(\frac{1}{3}\right)^k$, en fonction de $n$

indices:
  - |
    Les formules à utiliser : $\dfrac{n(n + 1)}{2}$, $\dfrac{n(n + 1)(2n + 1)}{6}$ et $\dfrac{1 - q^{n+1}}{1 - q}$ pour $q \neq 1$.
  - |
    La formule géométrique part de $k = 0$. Pour la somme de $k = 1$ à $k = 10$, il manque le terme $2^0 = 1$.

correction: |
  > **1. Démarche.** On reconnaît la somme des entiers de $1$ à $n$, avec $n = 100$.

  La somme commence à $k = 1$ : on applique $\dfrac{n(n + 1)}{2}$ avec $n = 100$.

  $$
  \begin{aligned}
  \sum_{k=1}^{100} k &= \frac{100 \times 101}{2} \\
  &= 50 \times 101 \\
  &= 5\,050.
  \end{aligned}
  $$

  > **2. Démarche.** On reconnaît la somme des carrés, avec $n = 10$.

  La somme commence à $k = 1$ : on applique $\dfrac{n(n + 1)(2n + 1)}{6}$ avec $n = 10$.

  $$
  \begin{aligned}
  \sum_{k=1}^{10} k^2 &= \frac{10 \times 11 \times 21}{6} \\
  &= \frac{2\,310}{6} \\
  &= 385.
  \end{aligned}
  $$

  > **3. Démarche.** Somme géométrique de raison $q = 2$ ; pour la seconde, on retire le terme $k = 0$.

  **Première somme.** Elle commence à $k = 0$ et compte $11$ termes :

  $$
  \begin{aligned}
  \sum_{k=0}^{10} 2^k &= \frac{1 - 2^{11}}{1 - 2} \\
  &= 2^{11} - 1 \\
  &= 2\,047.
  \end{aligned}
  $$

  **Seconde somme.** Il manque seulement le terme $k = 0$, qui est égal à $2^0 = 1$ :

  $$
  \sum_{k=1}^{10} 2^k = 2\,047 - 1 = 2\,046.
  $$

  > **4. Démarche.** Somme géométrique de raison $q = \dfrac{1}{3} \neq 1$, de $k = 0$ à $k = n$.

  **Étape 1 : formule.** La raison est $q = \dfrac{1}{3} \neq 1$ :

  $$
  \sum_{k=0}^{n} \left(\frac{1}{3}\right)^k = \frac{1 - \left(\frac{1}{3}\right)^{n+1}}{1 - \frac{1}{3}}.
  $$

  **Étape 2 : simplification.** $1 - \dfrac{1}{3} = \dfrac{2}{3}$. Diviser par $\dfrac{2}{3}$, c’est multiplier par $\dfrac{3}{2}$ :

  $$
  \sum_{k=0}^{n} \left(\frac{1}{3}\right)^k = \frac{3}{2}\left(1 - \frac{1}{3^{n+1}}\right).
  $$

  *Vérification :* pour $n = 1$, $1 + \dfrac{1}{3} = \dfrac{4}{3}$, et $\dfrac{3}{2} \times \dfrac{8}{9} = \dfrac{4}{3}$.

  **À retenir.** Avant d’appliquer une formule, on contrôle que la somme commence bien là où la formule commence : à $k = 1$ pour les entiers et les carrés, à $k = 0$ pour la somme géométrique.
---
