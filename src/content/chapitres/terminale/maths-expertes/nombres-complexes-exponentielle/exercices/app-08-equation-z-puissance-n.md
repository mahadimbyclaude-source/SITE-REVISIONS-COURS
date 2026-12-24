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

  $|8\mathrm{i}| = 8$, et le point d’affixe $8\mathrm{i}$ est sur l’axe des ordonnées, du côté positif : un argument est $\dfrac{\pi}{2}$.

  **Conclusion.** $8\mathrm{i} = 8\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$.

  > **2. Démarche.** On calcule $z^3$ sous forme exponentielle et on écrit l’égalité de deux formes exponentielles.

  **Étape 1 : cube de $z$.** $z^3 = \left(r\,\mathrm{e}^{\mathrm{i}\theta}\right)^3 = r^3\,\mathrm{e}^{3\mathrm{i}\theta}$. Comme $r^3 > 0$, c’est une forme exponentielle.

  **Étape 2 : égalité.** Deux formes exponentielles sont égales si et seulement si les modules sont égaux et les arguments sont égaux à $2\pi$ près :

  $$
  z^3 = 8\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}} \iff \begin{cases} r^3 = 8 \\ 3\theta = \dfrac{\pi}{2}\;[2\pi] \end{cases}
  $$

  > **3. Démarche.** On résout séparément sur le module et sur l’argument.

  **Étape 1 : module.** $r^3 = 8$ avec $r > 0$ donne $r = 2$.

  **Étape 2 : argument.** $3\theta = \dfrac{\pi}{2} + 2k\pi$, avec $k \in \Z$. On divise tout par $3$ :

  $$
  \theta = \frac{\pi}{6} + \frac{2k\pi}{3}.
  $$

  Ajouter $3$ à $k$ ajoute $2\pi$ à $\theta$, et redonne le même nombre : il suffit de prendre $k = 0$, $1$ et $2$.

  **Étape 3 : solutions.**

  | $k$ | $\theta$ | Forme exponentielle | Forme algébrique |
  | --- | --- | --- | --- |
  | $0$ | $\dfrac{\pi}{6}$ | $2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{6}}$ | $\sqrt{3} + \mathrm{i}$ |
  | $1$ | $\dfrac{5\pi}{6}$ | $2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}$ | $-\sqrt{3} + \mathrm{i}$ |
  | $2$ | $\dfrac{3\pi}{2}$ | $2\,\mathrm{e}^{\mathrm{i}\frac{3\pi}{2}}$ | $-2\mathrm{i}$ |

  **Conclusion.** Les solutions de $(E)$ sont $\sqrt{3} + \mathrm{i}$, $-\sqrt{3} + \mathrm{i}$ et $-2\mathrm{i}$. Leurs images forment un triangle équilatéral inscrit dans le cercle de centre $O$ et de rayon $2$.

  > **4. Démarche.** On vérifie par exemple $z_2$, dont le calcul est immédiat.

  $$
  \begin{aligned}
  (-2\mathrm{i})^3 &= (-2)^3 \times \mathrm{i}^3 \\
  &= -8 \times (-\mathrm{i}) \\
  &= 8\mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** $-2\mathrm{i}$ est bien solution de $(E)$.

  **À retenir.** Pour résoudre $z^n = a$, on passe en forme exponentielle : le module donne $r = |a|^{\frac{1}{n}}$, l’argument donne $n$ valeurs $\dfrac{\arg a}{n} + \dfrac{2k\pi}{n}$, pour $k = 0, \dots, n - 1$.
---
