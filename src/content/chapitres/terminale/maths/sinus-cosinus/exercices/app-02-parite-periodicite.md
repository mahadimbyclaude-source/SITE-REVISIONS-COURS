---
titre: Parité et périodicité de fonctions trigonométriques
type: application
notion: Parité et périodicité
difficulte: Facile
ordre: 2

enonce: |
  Pour chacune des fonctions suivantes, définies sur $\R$, étudier la parité, donner une période, et en déduire un intervalle d’étude le plus petit possible.

  1. $f(x) = \sin(2x)$
  2. $g(x) = \cos(3x) + 1$
  3. $h(x) = x\sin x$
  4. $k(x) = \sin x + \cos x$

indices:
  - |
    Calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$. Pour la période, cherche $T > 0$ tel que $f(x + T) = f(x)$ : pour $\sin(\omega x)$ ou $\cos(\omega x)$, c’est $T = \dfrac{2\pi}{\omega}$.
  - |
    Pour montrer qu’une fonction n’est ni paire ni impaire, un contre-exemple suffit : par exemple, calcule $k\left(\dfrac{\pi}{2}\right)$ et $k\left(-\dfrac{\pi}{2}\right)$. La fonction $h$ n’est pas périodique, mais sa parité aide quand même.

correction: |
  > **Démarche générale.** Pour la parité, on calcule $f(-x)$ avec $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$. Pour la période, on vérifie $f(x + T) = f(x)$. Une période $T$ permet d’étudier la fonction sur un intervalle de longueur $T$ ; la parité permet ensuite d’en garder la moitié.

  **1.** **Étape 1 : parité.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(-x) &= \sin(-2x) \\
  &= -\sin(2x) \\
  &= -f(x).
  \end{aligned}
  $$

  $f$ est **impaire**.

  **Étape 2 : période.** $f(x + \pi) = \sin(2x + 2\pi) = \sin(2x) = f(x)$ : $f$ est périodique de période $\pi$.

  **Étape 3 : intervalle d’étude.** La période permet de se limiter à un intervalle de longueur $\pi$, par exemple $\interff{-\frac{\pi}{2}}{\frac{\pi}{2}}$. L’imparité permet d’en garder la moitié.

  **Conclusion.** Il suffit d’étudier $f$ sur $\interff{0}{\frac{\pi}{2}}$.

  **2.** **Étape 1 : parité.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  g(-x) &= \cos(-3x) + 1 \\
  &= \cos(3x) + 1 \\
  &= g(x).
  \end{aligned}
  $$

  $g$ est **paire**.

  **Étape 2 : période.** On cherche $T$ tel que $3T = 2\pi$, donc $T = \dfrac{2\pi}{3}$ :

  $$
  \begin{aligned}
  g\left(x + \frac{2\pi}{3}\right) &= \cos(3x + 2\pi) + 1 \\
  &= \cos(3x) + 1 \\
  &= g(x).
  \end{aligned}
  $$

  **Étape 3 : intervalle d’étude.** La période permet de se limiter à $\interff{-\frac{\pi}{3}}{\frac{\pi}{3}}$, et la parité à sa moitié.

  **Conclusion.** $g$ est paire, de période $\dfrac{2\pi}{3}$ : il suffit de l’étudier sur $\interff{0}{\frac{\pi}{3}}$.

  **3.** **Étape 1 : parité.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  h(-x) &= (-x)\sin(-x) \\
  &= (-x)(-\sin x) \\
  &= x\sin x \\
  &= h(x).
  \end{aligned}
  $$

  $h$ est **paire**.

  **Étape 2 : période.** $h$ n’est pas périodique. En effet, pour $k \in \N$, $h\left(\dfrac{\pi}{2} + 2k\pi\right) = \dfrac{\pi}{2} + 2k\pi$, qui devient aussi grand qu’on veut. Une fonction continue et périodique est bornée : ce n’est pas le cas de $h$.

  **Conclusion.** On étudie $h$ sur $\interfo{0}{+\infty}$, puis on complète par symétrie par rapport à l’axe des ordonnées.

  **4.** **Étape 1 : période.** $k(x + 2\pi) = \sin(x + 2\pi) + \cos(x + 2\pi) = \sin x + \cos x = k(x)$ : $k$ est périodique de période $2\pi$.

  **Étape 2 : $k$ n’est pas paire.** $k\left(\dfrac{\pi}{2}\right) = 1 + 0 = 1$ et $k\left(-\dfrac{\pi}{2}\right) = -1 + 0 = -1$. Ces deux valeurs sont différentes.

  **Étape 3 : $k$ n’est pas impaire.** Une fonction impaire définie en $0$ vérifie $k(0) = -k(0)$, donc $k(0) = 0$. Or $k(0) = 0 + 1 = 1$.

  **Conclusion.** $k$ n’est ni paire ni impaire. On l’étudie sur un intervalle de longueur $2\pi$, par exemple $\interff{-\pi}{\pi}$.

  **À retenir.** La période de $x \mapsto \cos(\omega x)$ ou $\sin(\omega x)$ est $\dfrac{2\pi}{\omega}$. Pour prouver une parité, on fait un calcul général ; pour prouver qu’une fonction n’est ni paire ni impaire, un contre-exemple suffit.
---
