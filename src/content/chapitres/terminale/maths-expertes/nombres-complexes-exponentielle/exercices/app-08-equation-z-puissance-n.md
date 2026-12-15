---
titre: Résoudre une équation z au cube égale 8i
type: application
notion: Racines n-ièmes de l’unité
difficulte: Moyen
ordre: 8

enonce: |
  On veut résoudre dans $\C$ l’équation $(E) : z^3 = 8\mathrm{i}$.

  1. Écrire $8\mathrm{i}$ sous forme exponentielle.
  2. On cherche $z$ sous la forme $z = r\,\mathrm{e}^{\mathrm{i}\theta}$ avec $r > 0$. Montrer que $z$ est solution de $(E)$ si et seulement si $r^3 = 8$ et $3\theta = \dfrac{\pi}{2}\;[2\pi]$.
  3. En déduire les trois solutions de $(E)$, sous forme exponentielle puis algébrique.
  4. Vérifier que l’une de ces solutions convient en calculant son cube.

indices:
  - |
    Deux nombres non nuls sont égaux si et seulement s’ils ont le même module et des arguments égaux à $2\pi$ près.
  - |
    $3\theta = \dfrac{\pi}{2} + 2k\pi$ donne $\theta = \dfrac{\pi}{6} + \dfrac{2k\pi}{3}$ ; les valeurs $k = 0$, $1$, $2$ donnent trois solutions distinctes.

correction: |
  > **1. Démarche.** $8\mathrm{i}$ est sur le demi-axe imaginaire positif.

  $8\mathrm{i} = 8\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$.

  > **2. Démarche.** On calcule $z^3$ sous forme exponentielle et on écrit l’égalité de deux formes exponentielles.

  $z^3 = r^3\,\mathrm{e}^{3\mathrm{i}\theta}$. Comme $r^3 > 0$, c’est une forme exponentielle de $z^3$. Donc $z^3 = 8\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$ si et seulement si les modules sont égaux, $r^3 = 8$, et les arguments égaux à $2\pi$ près, $3\theta = \dfrac{\pi}{2}\;[2\pi]$.

  > **3. Démarche.** On résout séparément sur le module et sur l’argument.

  $r^3 = 8$ avec $r > 0$ donne $r = 2$. $3\theta = \dfrac{\pi}{2} + 2k\pi$ ($k \in \Z$) donne $\theta = \dfrac{\pi}{6} + \dfrac{2k\pi}{3}$. Ajouter $3$ à $k$ ajoute $2\pi$ à $\theta$ : il suffit de prendre $k = 0$, $1$, $2$.

  - $k = 0$ : $z_0 = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{6}} = \sqrt{3} + \mathrm{i}$.
  - $k = 1$ : $z_1 = 2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}} = -\sqrt{3} + \mathrm{i}$.
  - $k = 2$ : $z_2 = 2\,\mathrm{e}^{\mathrm{i}\frac{3\pi}{2}} = -2\mathrm{i}$.

  > **4. Démarche.** On vérifie par exemple $z_2$, dont le calcul est immédiat.

  $(-2\mathrm{i})^3 = -8\,\mathrm{i}^3 = -8 \times (-\mathrm{i}) = 8\mathrm{i}$ : $z_2$ est bien solution.

  Conclusion : les solutions de $z^3 = 8\mathrm{i}$ sont $\sqrt{3} + \mathrm{i}$, $-\sqrt{3} + \mathrm{i}$ et $-2\mathrm{i}$ ; leurs images forment un triangle équilatéral inscrit dans le cercle de centre $O$ et de rayon $2$.

  **À retenir.** Pour résoudre $z^n = a$, on passe en forme exponentielle : le module donne $r = |a|^{\frac{1}{n}}$, l’argument donne $n$ valeurs $\dfrac{\arg a}{n} + \dfrac{2k\pi}{n}$, pour $k = 0, \dots, n - 1$.
---
