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

  L’écriture complexe de $r$ est $z' = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z$. Donc $a_{k+1} = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}a_k$ : la suite $(a_k)$ est géométrique de raison $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ et de premier terme $2$, d’où $a_k = 2\left(\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}\right)^k = 2\,\mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}$.

  > **2. Démarche.** On remplace les cosinus et sinus des multiples de $\dfrac{\pi}{3}$ par leurs valeurs.

  $a_1 = 1 + \mathrm{i}\sqrt{3}$, $a_2 = -1 + \mathrm{i}\sqrt{3}$, $a_3 = -2$, $a_4 = -1 - \mathrm{i}\sqrt{3}$, $a_5 = 1 - \mathrm{i}\sqrt{3}$.

  $a_6 = 2\,\mathrm{e}^{2\mathrm{i}\pi} = 2 = a_0$, donc $A_6 = A_0$ : après six rotations d’angle $\dfrac{\pi}{3}$, on a fait un tour complet.

  > **3. Démarche.** On calcule le module d’une différence, en factorisant par $a_k$.

  $A_0A_1 = |a_1 - a_0| = \left|-1 + \mathrm{i}\sqrt{3}\right| = 2$.

  Pour tout $k$ : $a_{k+1} - a_k = a_k\left(\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} - 1\right)$, donc $A_kA_{k+1} = |a_k| \times \left|\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} - 1\right| = 2 \times \left|-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}\right| = 2 \times 1 = 2$.

  Les six côtés ont la même longueur $2$ ; avec $OA_k = 2$ pour tout $k$, l’hexagone est régulier.

  > **4. Démarche.** On vérifie que chaque $a_k$ est solution, puis on utilise le nombre maximal de racines d’un polynôme.

  $a_k^{\,6} = 2^6\,\mathrm{e}^{\mathrm{i}\frac{6k\pi}{3}} = 64\,\mathrm{e}^{2\mathrm{i}k\pi} = 64$. Les six nombres $a_0, \dots, a_5$ sont distincts (leurs arguments $\dfrac{k\pi}{3}$, pour $k = 0, \dots, 5$, sont distincts modulo $2\pi$). Or le polynôme $z^6 - 64$, de degré $6$, a au plus $6$ racines : ce sont exactement $a_0, \dots, a_5$.

  > **5. Démarche.** On reconnaît la somme des termes d’une suite géométrique de raison différente de $1$.

  $$
  a_0 + \cdots + a_5 = 2\,\frac{1 - \left(\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}\right)^6}{1 - \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}} = 2\,\frac{1 - 1}{1 - \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}} = 0.
  $$

  Interprétation : l’isobarycentre des six sommets, d’affixe $\dfrac{a_0 + \cdots + a_5}{6} = 0$, est le centre $O$ de l’hexagone.

  > **6. Démarche.** On calcule l’affixe du milieu $I$, puis la hauteur $OI$ du triangle $OA_0A_1$ (isocèle en $O$, donc $(OI) \perp (A_0A_1)$).

  $z_I = \dfrac{a_0 + a_1}{2} = \dfrac{3}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$ et $OI = \sqrt{\dfrac{9}{4} + \dfrac{3}{4}} = \sqrt{3}$.

  L’aire du triangle $OA_0A_1$ est $\dfrac{1}{2} \times A_0A_1 \times OI = \dfrac{1}{2} \times 2 \times \sqrt{3} = \sqrt{3}$. L’hexagone est formé de six triangles identiques : son aire vaut $6\sqrt{3}$.

  Conclusion : les points $A_k$ d’affixes $2\,\mathrm{e}^{\mathrm{i}\frac{k\pi}{3}}$ forment un hexagone régulier de côté $2$, dont les sommets sont les solutions de $z^6 = 64$ ; la somme des affixes est nulle et l’aire vaut $6\sqrt{3}$.

  **À retenir.** Appliquer plusieurs fois une rotation de centre $O$ revient à multiplier par une puissance de $\mathrm{e}^{\mathrm{i}\theta}$. Les solutions de $z^n = a$ sont les sommets d’un polygone régulier centré en $O$.
---
