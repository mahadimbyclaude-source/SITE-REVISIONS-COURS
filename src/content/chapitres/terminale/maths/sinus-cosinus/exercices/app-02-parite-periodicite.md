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

  **1.** $f(-x) = \sin(-2x) = -\sin(2x) = -f(x)$ : $f$ est **impaire**. Et $f(x + \pi) = \sin(2x + 2\pi) = \sin(2x) = f(x)$ : $f$ est périodique de période $\pi$.

  On peut l’étudier sur $\interff{-\frac{\pi}{2}}{\frac{\pi}{2}}$ (longueur $\pi$), puis, par imparité, sur $\interff{0}{\frac{\pi}{2}}$.

  **2.** $g(-x) = \cos(-3x) + 1 = \cos(3x) + 1 = g(x)$ : $g$ est **paire**. Et $g\left(x + \dfrac{2\pi}{3}\right) = \cos(3x + 2\pi) + 1 = g(x)$ : période $\dfrac{2\pi}{3}$.

  On peut l’étudier sur $\interff{0}{\frac{\pi}{3}}$.

  **3.** $h(-x) = (-x)\sin(-x) = (-x)(-\sin x) = x\sin x = h(x)$ : $h$ est **paire**. Elle n’est pas périodique (par exemple, $h\left(\dfrac{\pi}{2} + 2k\pi\right) = \dfrac{\pi}{2} + 2k\pi$ devient aussi grand qu’on veut).

  On peut l’étudier sur $\interfo{0}{+\infty}$ et compléter par symétrie par rapport à l’axe des ordonnées.

  **4.** $k(x + 2\pi) = \sin x + \cos x = k(x)$ : $k$ est périodique de période $2\pi$. Pour la parité : $k\left(\dfrac{\pi}{2}\right) = 1 + 0 = 1$ et $k\left(-\dfrac{\pi}{2}\right) = -1 + 0 = -1$. Comme $k\left(-\dfrac{\pi}{2}\right) \neq k\left(\dfrac{\pi}{2}\right)$, $k$ n’est pas paire. Et $k(0) = 1 \neq 0$, alors qu’une fonction impaire définie en $0$ vérifie $k(0) = -k(0)$, soit $k(0) = 0$ : $k$ n’est pas impaire.

  On l’étudie sur un intervalle de longueur $2\pi$, par exemple $\interff{-\pi}{\pi}$.

  **À retenir.** La période de $x \mapsto \cos(\omega x)$ ou $\sin(\omega x)$ est $\dfrac{2\pi}{\omega}$. Pour prouver une parité, on fait un calcul général ; pour prouver qu’une fonction n’est ni paire ni impaire, un contre-exemple suffit.
---
