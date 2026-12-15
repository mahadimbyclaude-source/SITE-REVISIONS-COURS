---
titre: Racines quatrièmes et sixièmes de l’unité
type: application
notion: Racines n-ièmes de l’unité
difficulte: Facile
ordre: 7

enonce: |
  1. Déterminer les racines quatrièmes de l’unité, c’est-à-dire les solutions de $z^4 = 1$, sous forme exponentielle puis algébrique.
  2. Déterminer de même les racines sixièmes de l’unité. Les placer sur un cercle trigonométrique : quelle figure forment-elles ?
  3. Vérifier par le calcul que la somme des racines sixièmes de l’unité est nulle.
  4. Parmi les racines sixièmes de l’unité, lesquelles sont aussi des racines cubiques de l’unité ?

indices:
  - |
    Les racines $n$-ièmes de l’unité sont les $\mathrm{e}^{\mathrm{i}\frac{2k\pi}{n}}$ pour $k = 0, 1, \dots, n - 1$.
  - |
    Pour la question 4, $\omega$ est racine cubique si $\omega^3 = 1$. Calcule $\left(\mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}\right)^3 = \mathrm{e}^{\mathrm{i}k\pi}$.

correction: |
  > **1. Démarche.** On applique le théorème du cours avec $n = 4$, puis on convertit.

  Les solutions sont $\mathrm{e}^{\mathrm{i}\frac{2k\pi}{4}} = \mathrm{e}^{\mathrm{i}\frac{k\pi}{2}}$ pour $k = 0, 1, 2, 3$, soit $1$, $\mathrm{i}$, $-1$ et $-\mathrm{i}$.

  > **2. Démarche.** Même méthode avec $n = 6$ : les arguments sont les multiples de $\dfrac{\pi}{3}$.

  Les solutions sont $\omega_k = \mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}$ pour $k = 0, \dots, 5$ :

  $$
  1,\quad \frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i},\quad -\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i},\quad -1,\quad -\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i},\quad \frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}.
  $$

  Leurs images sont sur le cercle unité, espacées d’un angle $\dfrac{\pi}{3}$ : elles forment un hexagone régulier.

  > **3. Démarche.** On additionne les parties réelles d’un côté et les parties imaginaires de l’autre.

  Parties réelles : $1 + \dfrac{1}{2} - \dfrac{1}{2} - 1 - \dfrac{1}{2} + \dfrac{1}{2} = 0$. Parties imaginaires : $\dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{3}}{2} = 0$. La somme est nulle, comme l’annonce le cours.

  > **4. Démarche.** On calcule le cube de chaque racine sixième.

  $\omega_k^{\,3} = \mathrm{e}^{\mathrm{i}k\pi} = (-1)^k$. Il vaut $1$ si et seulement si $k$ est pair. Les racines sixièmes qui sont aussi racines cubiques sont donc $\omega_0 = 1$, $\omega_2 = -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$ et $\omega_4 = -\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$.

  Conclusion : les racines quatrièmes de l’unité sont $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$ ; les racines sixièmes forment un hexagone régulier, de somme nulle, et trois d’entre elles ($k$ pair) sont les racines cubiques de l’unité.

  **À retenir.** Les $n$ racines $n$-ièmes de l’unité sont réparties régulièrement sur le cercle unité, à partir de $1$. Leur somme est nulle : géométriquement, le centre du polygone régulier est l’origine.
---
