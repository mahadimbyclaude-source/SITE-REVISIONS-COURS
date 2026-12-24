---
titre: Un hexagone régulier construit par rotations
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - nombres-complexes-geometrie
ordre: 1

enonce: |
  On note $r$ la rotation de centre $O$ et d’angle $\dfrac{\pi}{3}$. On part du point $A_0$ d’affixe $a_0 = 2$ et, pour tout entier naturel $k$, on note $A_{k+1}$ l’image de $A_k$ par $r$, d’affixe $a_{k+1}$.

  1. Donner l’écriture complexe de $r$, puis montrer que, pour tout entier naturel $k$, $a_k = 2\,\mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}$.
  2. Écrire $a_1$, $a_2$, $a_3$, $a_4$ et $a_5$ sous forme algébrique. Montrer que $A_6 = A_0$.
  3. Calculer la longueur $A_0A_1$, puis montrer que $A_kA_{k+1} = A_0A_1$ pour tout $k$.
  4. Montrer que les nombres $a_0, \dots, a_5$ sont exactement les solutions de l’équation $z^6 = 64$.
  5. Calculer la somme $a_0 + a_1 + \cdots + a_5$. Interpréter.
  6. Soit $I$ le milieu de $[A_0A_1]$. Calculer $OI$ et en déduire l’aire de l’hexagone $A_0A_1A_2A_3A_4A_5$.

indices:
  - |
    Rotation de centre $O$ : $z' = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z$. La suite $(a_k)$ est géométrique de raison $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$.
  - |
    $A_kA_{k+1} = |a_{k+1} - a_k| = |a_k|\,\left|\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} - 1\right|$. Pour la question 4, chaque $a_k$ vérifie $a_k^6 = 64$, et l’équation a au plus $6$ solutions.
  - |
    L’hexagone est formé de six triangles isocèles de sommet $O$, tous de même aire $\dfrac{1}{2} \times A_0A_1 \times OI$.

correction: |
  > **1. Démarche.** On écrit la rotation de centre $O$, puis on reconnaît une suite géométrique de raison complexe.

  **Étape 1 : écriture complexe.** Pour une rotation de centre $O$ et d’angle $\dfrac{\pi}{3}$ : $z' = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z$.

  **Étape 2 : suite géométrique.** Pour tout $k$, $a_{k+1} = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}a_k$ : la suite $(a_k)$ est géométrique de raison $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ et de premier terme $a_0 = 2$.

  **Conclusion.** Pour tout $k \in \N$ :

  $$
  a_k = 2\left(\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}\right)^k = 2\,\mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}.
  $$

  > **2. Démarche.** On remplace les cosinus et sinus des multiples de $\dfrac{\pi}{3}$ par leurs valeurs.

  **Étape 1 : formes algébriques.** Par exemple, $a_1 = 2\left(\cos\dfrac{\pi}{3} + \mathrm{i}\sin\dfrac{\pi}{3}\right) = 1 + \mathrm{i}\sqrt{3}$. De même :

  | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- |
  | $a_k$ | $1 + \mathrm{i}\sqrt{3}$ | $-1 + \mathrm{i}\sqrt{3}$ | $-2$ | $-1 - \mathrm{i}\sqrt{3}$ | $1 - \mathrm{i}\sqrt{3}$ |

  **Étape 2 : point $A_6$.** $a_6 = 2\,\mathrm{e}^{\mathrm{i}\frac{6\pi}{3}} = 2\,\mathrm{e}^{2\mathrm{i}\pi} = 2 = a_0$.

  **Conclusion.** $A_6 = A_0$ : après six rotations d’angle $\dfrac{\pi}{3}$, on a fait un tour complet.

  > **3. Démarche.** On calcule le module d’une différence, en factorisant par $a_k$.

  **Étape 1 : premier côté.**

  $$
  \begin{aligned}
  A_0A_1 &= |a_1 - a_0| \\
  &= \left|-1 + \mathrm{i}\sqrt{3}\right| \\
  &= \sqrt{1 + 3} \\
  &= 2.
  \end{aligned}
  $$

  **Étape 2 : côté quelconque.** $a_{k+1} - a_k = a_k\left(\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} - 1\right)$ et $|a_k| = 2$ :

  $$
  \begin{aligned}
  A_kA_{k+1} &= |a_k| \times \left|\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} - 1\right| \\
  &= 2 \times \left|-\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}\right| \\
  &= 2 \times 1 \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $k$, $A_kA_{k+1} = A_0A_1 = 2$. Les six côtés ont la même longueur, et les six sommets sont sur le cercle de centre $O$ et de rayon $2$ : l’hexagone est régulier.

  > **4. Démarche.** On vérifie que chaque $a_k$ est solution, puis on utilise le nombre maximal de racines d’un polynôme.

  **Étape 1 : chaque $a_k$ est solution.**

  $$
  \begin{aligned}
  a_k^{\,6} &= 2^6\,\mathrm{e}^{\mathrm{i}\frac{6k\pi}{3}} \\
  &= 64\,\mathrm{e}^{2\mathrm{i}k\pi} \\
  &= 64.
  \end{aligned}
  $$

  **Étape 2 : les six nombres sont distincts.** Pour $k$ allant de $0$ à $5$, les arguments $\dfrac{k\pi}{3}$ sont distincts et compris entre $0$ et $\dfrac{5\pi}{3} < 2\pi$.

  **Étape 3 : il n’y a pas d’autre solution.** Le polynôme $z^6 - 64$ est de degré $6$ : il a au plus $6$ racines.

  **Conclusion.** Les solutions de $z^6 = 64$ sont exactement $a_0$, $a_1$, $a_2$, $a_3$, $a_4$ et $a_5$.

  > **5. Démarche.** On reconnaît la somme des termes d’une suite géométrique de raison différente de $1$.

  **Étape 1 : somme géométrique.** La raison $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ est différente de $1$, et sa puissance sixième est $\mathrm{e}^{2\mathrm{i}\pi} = 1$ :

  $$
  \begin{aligned}
  a_0 + \cdots + a_5 &= 2 \times \frac{1 - \left(\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}\right)^6}{1 - \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}} \\
  &= 2 \times \frac{1 - 1}{1 - \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}} \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** La somme est nulle. *Interprétation :* l’isobarycentre des six sommets a pour affixe $\dfrac{a_0 + \cdots + a_5}{6} = 0$ : c’est le centre $O$ de l’hexagone.

  > **6. Démarche.** On calcule l’affixe du milieu $I$, puis la hauteur $OI$ du triangle $OA_0A_1$ (isocèle en $O$, donc $(OI) \perp (A_0A_1)$).

  **Étape 1 : milieu $I$.**

  $$
  \begin{aligned}
  z_I &= \frac{a_0 + a_1}{2} \\
  &= \frac{3 + \mathrm{i}\sqrt{3}}{2} \\
  &= \frac{3}{2} + \frac{\sqrt{3}}{2}\mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : longueur $OI$.**

  $$
  OI = \sqrt{\frac{9}{4} + \frac{3}{4}} = \sqrt{3}.
  $$

  **Étape 3 : aire d’un triangle.** $OA_0 = OA_1$ : le triangle $OA_0A_1$ est isocèle en $O$, donc la médiane $(OI)$ est aussi une hauteur. Son aire est $\dfrac{A_0A_1 \times OI}{2} = \dfrac{2 \times \sqrt{3}}{2} = \sqrt{3}$.

  **Conclusion.** L’hexagone est formé de six triangles identiques : son aire est $6\sqrt{3}$ unités d’aire.

  **À retenir.** Appliquer plusieurs fois une rotation de centre $O$ revient à multiplier par une puissance de $\mathrm{e}^{\mathrm{i}\theta}$. Les solutions de $z^n = a$ sont les sommets d’un polygone régulier centré en $O$.
---
