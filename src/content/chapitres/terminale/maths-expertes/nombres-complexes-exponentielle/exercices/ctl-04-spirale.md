---
titre: Une spirale de triangles rectangles
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - nombres-complexes-geometrie
  - Suites et récurrence (spé maths)
ordre: 4

enonce: |
  On note $q = \dfrac{1}{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$. On définit la suite de points $(M_n)$ d’affixes $z_n$ par $z_0 = 8$ et, pour tout entier naturel $n$, $z_{n+1} = q\,z_n$.

  **Partie A. Une transformation.**

  1. Soit $f$ la transformation qui à $M(z)$ associe $M'(qz)$. Montrer que $f$ est la composée d’une rotation et d’une homothétie de même centre, dont on précisera les éléments.
  2. Exprimer $z_n$ en fonction de $n$ sous forme exponentielle. Calculer $z_1$, $z_2$, $z_3$ sous forme algébrique.

  **Partie B. Les triangles $OM_nM_{n+1}$.**

  3. Calculer $\dfrac{z_n - z_{n+1}}{0 - z_{n+1}}$ et montrer qu’il ne dépend pas de $n$. En déduire que le triangle $OM_nM_{n+1}$ est rectangle en $M_{n+1}$.
  4. Pour quelles valeurs de $n$ le point $M_n$ appartient-il à la demi-droite $[Ox)$ des réels positifs ? Calculer $z_6$.

  **Partie C. Longueur de la spirale.**

  5. Montrer que $M_nM_{n+1} = 4\sqrt{3}\left(\dfrac{1}{2}\right)^n$.
  6. On note $L_n = M_0M_1 + M_1M_2 + \cdots + M_{n-1}M_n$ la longueur de la ligne brisée $M_0M_1\dots M_n$. Exprimer $L_n$ en fonction de $n$ et déterminer sa limite.
  7. Déterminer le plus petit entier $n$ tel que $OM_n < 10^{-3}$.

indices:
  - |
    $q = \dfrac{1}{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ : multiplier par $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ fait tourner autour de $O$, multiplier par le réel $\dfrac{1}{2}$ est une homothétie de centre $O$. La suite $(z_n)$ est géométrique.
  - |
    $\dfrac{z_n - z_{n+1}}{-z_{n+1}} = \dfrac{1 - q}{-q} = 1 - \dfrac{1}{q}$, avec $\dfrac{1}{q} = 2\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{3}}$. Un quotient imaginaire pur traduit un angle droit.
  - |
    $M_nM_{n+1} = |z_n|\,|q - 1|$ : calcule $|q - 1|$ sous forme algébrique. $L_n$ est la somme des termes d’une suite géométrique.

correction: |
  **Partie A.**

  > **1. Démarche.** On décompose la multiplication par $q$ en deux multiplications : par $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ puis par $\dfrac{1}{2}$, et on reconnaît chacune.

  Soit $r$ la rotation de centre $O$ et d’angle $\dfrac{\pi}{3}$ ($z \mapsto \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z$) et $h$ l’homothétie de centre $O$ et de rapport $\dfrac{1}{2}$ ($z \mapsto \dfrac{1}{2}z$). Alors $h\big(r(M)\big)$ a pour affixe $\dfrac{1}{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z = qz$ : $f = h \circ r$, et l’ordre n’a pas d’importance car la multiplication est commutative.

  > **2. Démarche.** $(z_n)$ est géométrique de raison $q$, et les puissances de $q$ se calculent en forme exponentielle.

  $z_n = 8q^n = 8\left(\dfrac{1}{2}\right)^n\mathrm{e}^{\mathrm{i}\frac{n\pi}{3}}$.

  $z_1 = 4\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} = 2 + 2\sqrt{3}\,\mathrm{i}$, $\;z_2 = 2\,\mathrm{e}^{\mathrm{i}\frac{2\pi}{3}} = -1 + \sqrt{3}\,\mathrm{i}$, $\;z_3 = \mathrm{e}^{\mathrm{i}\pi} = -1$.

  **Partie B.**

  > **3. Démarche.** On simplifie le quotient par $z_n \neq 0$, puis on l’interprète : son argument est l’angle $\left(\overrightarrow{M_{n+1}O}, \overrightarrow{M_{n+1}M_n}\right)$.

  Comme $z_{n+1} = qz_n$ et $z_n \neq 0$ :

  $$
  \frac{z_n - z_{n+1}}{0 - z_{n+1}} = \frac{z_n(1 - q)}{-qz_n} = 1 - \frac{1}{q} = 1 - 2\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{3}} = 1 - 2\left(\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}\right) = \sqrt{3}\,\mathrm{i}.
  $$

  Ce quotient, indépendant de $n$, est imaginaire pur non nul. Il s’écrit $\dfrac{z_{M_n} - z_{M_{n+1}}}{z_O - z_{M_{n+1}}}$, donc $\left(\overrightarrow{M_{n+1}O}, \overrightarrow{M_{n+1}M_n}\right) = \dfrac{\pi}{2}\;[2\pi]$ : le triangle $OM_nM_{n+1}$ est rectangle en $M_{n+1}$.

  > **4. Démarche.** $M_n$ est sur la demi-droite $[Ox)$ si et seulement si $z_n$ est un réel strictement positif, c’est-à-dire si son argument est un multiple de $2\pi$.

  $\arg z_n = \dfrac{n\pi}{3}$, et $\dfrac{n\pi}{3} = 2k\pi \iff n = 6k$. Le point $M_n$ est sur $[Ox)$ si et seulement si $n$ est un multiple de $6$.

  $z_6 = 8 \times \dfrac{1}{64}\,\mathrm{e}^{2\mathrm{i}\pi} = \dfrac{1}{8}$.

  **Partie C.**

  > **5. Démarche.** On factorise $z_{n+1} - z_n$ par $z_n$, puis on calcule $|q - 1|$.

  $q - 1 = \dfrac{1}{4} + \dfrac{\sqrt{3}}{4}\mathrm{i} - 1 = -\dfrac{3}{4} + \dfrac{\sqrt{3}}{4}\mathrm{i}$, donc $|q - 1| = \sqrt{\dfrac{9}{16} + \dfrac{3}{16}} = \dfrac{\sqrt{12}}{4} = \dfrac{\sqrt{3}}{2}$.

  $M_nM_{n+1} = |z_n|\,|q - 1| = 8\left(\dfrac{1}{2}\right)^n \times \dfrac{\sqrt{3}}{2} = 4\sqrt{3}\left(\dfrac{1}{2}\right)^n$.

  > **6. Démarche.** $L_n$ est la somme des $n$ premiers termes d’une suite géométrique de raison $\dfrac{1}{2}$.

  $$
  L_n = 4\sqrt{3}\sum_{k=0}^{n-1}\left(\frac{1}{2}\right)^k = 4\sqrt{3} \times \frac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} = 8\sqrt{3}\left(1 - \left(\frac{1}{2}\right)^n\right).
  $$

  Comme $0 < \dfrac{1}{2} < 1$, $\left(\dfrac{1}{2}\right)^n \to 0$, donc $\lim\limits_{n \to +\infty} L_n = 8\sqrt{3} \approx 13,9$ : la spirale, bien qu’elle tourne indéfiniment autour de $O$, a une longueur finie.

  > **7. Démarche.** $OM_n = |z_n| = 8\left(\dfrac{1}{2}\right)^n$ ; on résout l’inéquation avec $\ln$.

  $$
  8 \times 2^{-n} < 10^{-3} \iff 2^n > 8000 \iff n > \frac{\ln 8000}{\ln 2} \approx 12,97.
  $$

  Le plus petit entier est $n = 13$ (en effet $2^{12} = 4096$ et $2^{13} = 8192$).

  Conclusion : $f$ est la composée de la rotation de centre $O$ d’angle $\dfrac{\pi}{3}$ et de l’homothétie de centre $O$ de rapport $\dfrac{1}{2}$ ; chaque triangle $OM_nM_{n+1}$ est rectangle en $M_{n+1}$ ; $M_n \in [Ox)$ pour $n$ multiple de $6$, avec $z_6 = \dfrac{1}{8}$ ; $L_n = 8\sqrt{3}\left(1 - 2^{-n}\right) \to 8\sqrt{3}$ ; et $OM_n < 10^{-3}$ dès $n = 13$.

  **À retenir.** Multiplier par $r\,\mathrm{e}^{\mathrm{i}\theta}$, c’est tourner de $\theta$ autour de $O$ et multiplier les distances à $O$ par $r$. Un quotient de la forme $\dfrac{z_B - z_A}{z_C - z_A}$ constant signifie que tous les triangles ont la même forme.
---
