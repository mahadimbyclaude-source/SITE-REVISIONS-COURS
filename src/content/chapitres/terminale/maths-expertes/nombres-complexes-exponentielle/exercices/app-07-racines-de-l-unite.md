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

  **Étape 1 : formule du cours avec $n = 4$.** Les solutions sont $\mathrm{e}^{\mathrm{i}\frac{2k\pi}{4}} = \mathrm{e}^{\mathrm{i}\frac{k\pi}{2}}$, pour $k = 0$, $1$, $2$, $3$.

  **Étape 2 : formes algébriques.**

  | $k$ | Forme exponentielle | Forme algébrique |
  | --- | --- | --- |
  | $0$ | $\mathrm{e}^{0}$ | $1$ |
  | $1$ | $\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$ | $\mathrm{i}$ |
  | $2$ | $\mathrm{e}^{\mathrm{i}\pi}$ | $-1$ |
  | $3$ | $\mathrm{e}^{\mathrm{i}\frac{3\pi}{2}}$ | $-\mathrm{i}$ |

  **Conclusion.** Les racines quatrièmes de l’unité sont $1$, $\mathrm{i}$, $-1$ et $-\mathrm{i}$.

  > **2. Démarche.** Même méthode avec $n = 6$ : les arguments sont les multiples de $\dfrac{\pi}{3}$.

  **Étape 1 : formule du cours avec $n = 6$.** Les solutions sont $\omega_k = \mathrm{e}^{\mathrm{i}\frac{2k\pi}{6}} = \mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}$, pour $k$ allant de $0$ à $5$ :

  | $k$ | Forme exponentielle | Forme algébrique |
  | --- | --- | --- |
  | $0$ | $\mathrm{e}^{0}$ | $1$ |
  | $1$ | $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ | $\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$ |
  | $2$ | $\mathrm{e}^{\mathrm{i}\frac{2\pi}{3}}$ | $-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$ |
  | $3$ | $\mathrm{e}^{\mathrm{i}\pi}$ | $-1$ |
  | $4$ | $\mathrm{e}^{\mathrm{i}\frac{4\pi}{3}}$ | $-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$ |
  | $5$ | $\mathrm{e}^{\mathrm{i}\frac{5\pi}{3}}$ | $\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$ |

  **Étape 2 : figure.** Leurs images sont sur le cercle unité, et deux points voisins sont séparés par un angle de $\dfrac{\pi}{3}$.

  **Conclusion.** Les six points forment un hexagone régulier inscrit dans le cercle unité.

  > **3. Démarche.** On additionne les parties réelles d’un côté et les parties imaginaires de l’autre.

  **Étape 1 : parties réelles.** $1 + \dfrac{1}{2} - \dfrac{1}{2} - 1 - \dfrac{1}{2} + \dfrac{1}{2} = 0$.

  **Étape 2 : parties imaginaires.** $0 + \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{3}}{2} + 0 - \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{3}}{2} = 0$.

  **Conclusion.** La somme des racines sixièmes de l’unité est nulle, comme l’annonce le cours.

  > **4. Démarche.** On calcule le cube de chaque racine sixième.

  **Étape 1 : cube de chaque racine.** $\omega_k^{\,3} = \mathrm{e}^{\mathrm{i}\left(3 \times \frac{k\pi}{3}\right)} = \mathrm{e}^{\mathrm{i}k\pi} = (-1)^k$.

  **Étape 2 : condition.** Ce cube est égal à $1$ si et seulement si $k$ est pair, donc pour $k = 0$, $2$ ou $4$.

  **Conclusion.** Les racines sixièmes qui sont aussi des racines cubiques sont $\omega_0 = 1$, $\omega_2 = -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$ et $\omega_4 = -\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$.

  **À retenir.** Les $n$ racines $n$-ièmes de l’unité sont réparties régulièrement sur le cercle unité, à partir de $1$. Leur somme est nulle : géométriquement, le centre du polygone régulier est l’origine.
---
