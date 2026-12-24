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

  **Étape 1 : deux multiplications.** Multiplier par $q$, c’est multiplier par $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$, puis par $\dfrac{1}{2}$.

  **Étape 2 : transformations associées.**

  - $z \mapsto \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z$ correspond à la rotation $r$ de centre $O$ et d’angle $\dfrac{\pi}{3}$.
  - $z \mapsto \dfrac{1}{2}z$ correspond à l’homothétie $h$ de centre $O$ et de rapport $\dfrac{1}{2}$.

  **Étape 3 : composée.** L’affixe de $h\big(r(M)\big)$ est $\dfrac{1}{2} \times \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z = qz$ : c’est celle de $f(M)$.

  **Conclusion.** $f$ est la composée de la rotation $r$ et de l’homothétie $h$, de même centre $O$. L’ordre n’a pas d’importance, car la multiplication est commutative.

  > **2. Démarche.** $(z_n)$ est géométrique de raison $q$, et les puissances de $q$ se calculent en forme exponentielle.

  **Étape 1 : forme exponentielle.** $(z_n)$ est géométrique de raison $q$ et de premier terme $8$ :

  $$
  \begin{aligned}
  z_n &= 8q^n \\
  &= 8\left(\frac{1}{2}\right)^n\mathrm{e}^{\mathrm{i}\frac{n\pi}{3}}.
  \end{aligned}
  $$

  **Étape 2 : premiers termes.**

  $$
  \begin{aligned}
  z_1 &= 4\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} \\
  &= 4\left(\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}\right) \\
  &= 2 + 2\sqrt{3}\,\mathrm{i} \\
  z_2 &= 2\,\mathrm{e}^{\mathrm{i}\frac{2\pi}{3}} \\
  &= 2\left(-\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}\right) \\
  &= -1 + \sqrt{3}\,\mathrm{i} \\
  z_3 &= \mathrm{e}^{\mathrm{i}\pi} \\
  &= -1
  \end{aligned}
  $$

  **Partie B.**

  > **3. Démarche.** On simplifie le quotient par $z_n \neq 0$, puis on l’interprète : son argument est l’angle $\left(\overrightarrow{M_{n+1}O}, \overrightarrow{M_{n+1}M_n}\right)$.

  **Étape 1 : calcul du quotient.** $z_{n+1} = qz_n$ et $z_n \neq 0$. De plus, $\dfrac{1}{q} = 2\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{3}}$ :

  $$
  \begin{aligned}
  \frac{z_n - z_{n+1}}{0 - z_{n+1}} &= \frac{z_n(1 - q)}{-qz_n} \\
  &= 1 - \frac{1}{q} \\
  &= 1 - 2\left(\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}\right) \\
  &= \sqrt{3}\,\mathrm{i}.
  \end{aligned}
  $$

  Ce quotient ne dépend pas de $n$.

  **Étape 2 : interprétation.** Un argument de ce quotient est l’angle $\left(\overrightarrow{M_{n+1}O}, \overrightarrow{M_{n+1}M_n}\right)$. Or $\sqrt{3}\,\mathrm{i}$ a pour argument $\dfrac{\pi}{2}$.

  **Conclusion.** $\left(\overrightarrow{M_{n+1}O}, \overrightarrow{M_{n+1}M_n}\right) = \dfrac{\pi}{2}\;[2\pi]$ : le triangle $OM_nM_{n+1}$ est rectangle en $M_{n+1}$.

  > **4. Démarche.** $M_n$ est sur la demi-droite $[Ox)$ si et seulement si $z_n$ est un réel strictement positif, c’est-à-dire si son argument est un multiple de $2\pi$.

  **Étape 1 : condition.** $M_n$ est sur la demi-droite $[Ox)$ si et seulement si $z_n$ est un réel strictement positif, c’est-à-dire si son argument $\dfrac{n\pi}{3}$ est un multiple de $2\pi$ :

  $$
  \frac{n\pi}{3} = 2k\pi \iff n = 6k.
  $$

  **Étape 2 : calcul de $z_6$.**

  $$
  \begin{aligned}
  z_6 &= 8 \times \frac{1}{2^6}\,\mathrm{e}^{2\mathrm{i}\pi} \\
  &= \frac{8}{64} \\
  &= \frac{1}{8}.
  \end{aligned}
  $$

  **Conclusion.** $M_n \in [Ox)$ si et seulement si $n$ est un multiple de $6$, et $z_6 = \dfrac{1}{8}$.

  **Partie C.**

  > **5. Démarche.** On factorise $z_{n+1} - z_n$ par $z_n$, puis on calcule $|q - 1|$.

  **Étape 1 : factorisation.** $z_{n+1} - z_n = z_n(q - 1)$, donc $M_nM_{n+1} = |z_n| \times |q - 1|$.

  **Étape 2 : module de $q - 1$.** $q = \dfrac{1}{2}\left(\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}\right) = \dfrac{1}{4} + \dfrac{\sqrt{3}}{4}\mathrm{i}$ :

  $$
  \begin{aligned}
  |q - 1| &= \left|-\frac{3}{4} + \frac{\sqrt{3}}{4}\mathrm{i}\right| \\
  &= \sqrt{\frac{9}{16} + \frac{3}{16}} \\
  &= \frac{\sqrt{12}}{4} \\
  &= \frac{\sqrt{3}}{2}.
  \end{aligned}
  $$

  **Étape 3 : produit.** $|z_n| = 8\left(\dfrac{1}{2}\right)^n$ :

  $$
  \begin{aligned}
  M_nM_{n+1} &= 8\left(\frac{1}{2}\right)^n \times \frac{\sqrt{3}}{2} \\
  &= 4\sqrt{3}\left(\frac{1}{2}\right)^n.
  \end{aligned}
  $$

  > **6. Démarche.** $L_n$ est la somme des $n$ premiers termes d’une suite géométrique de raison $\dfrac{1}{2}$.

  **Étape 1 : somme géométrique.** Il y a $n$ longueurs, de $k = 0$ à $k = n - 1$ :

  $$
  \begin{aligned}
  L_n &= 4\sqrt{3}\sum_{k=0}^{n-1}\left(\frac{1}{2}\right)^k \\
  &= 4\sqrt{3} \times \frac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \\
  &= 8\sqrt{3}\left(1 - \left(\frac{1}{2}\right)^n\right).
  \end{aligned}
  $$

  **Étape 2 : limite.** $0 < \dfrac{1}{2} < 1$, donc $\left(\dfrac{1}{2}\right)^n$ tend vers $0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} L_n = 8\sqrt{3} \approx 13{,}9$. La spirale tourne indéfiniment autour de $O$, mais sa longueur est finie.

  > **7. Démarche.** $OM_n = |z_n| = 8\left(\dfrac{1}{2}\right)^n$ ; on résout l’inéquation avec $\ln$.

  **Étape 1 : inéquation.** $OM_n = |z_n| = 8 \times 2^{-n}$, et $\ln$ est strictement croissante :

  $$
  \begin{aligned}
  & 8 \times 2^{-n} < 10^{-3} \\
  \iff\ & 2^n > 8\,000 \\
  \iff\ & n\ln 2 > \ln(8\,000) \\
  \iff\ & n > \frac{\ln(8\,000)}{\ln 2}.
  \end{aligned}
  $$

  **Étape 2 : valeur approchée.** Ce quotient est environ égal à $12{,}97$.

  **Conclusion.** Le plus petit entier est $n = 13$.

  *Vérification :* $2^{12} = 4\,096 < 8\,000$ et $2^{13} = 8\,192 > 8\,000$.

  **À retenir.** Multiplier par $r\,\mathrm{e}^{\mathrm{i}\theta}$, c’est tourner de $\theta$ autour de $O$ et multiplier les distances à $O$ par $r$. Un quotient de la forme $\dfrac{z_B - z_A}{z_C - z_A}$ constant signifie que tous les triangles ont la même forme.
---
