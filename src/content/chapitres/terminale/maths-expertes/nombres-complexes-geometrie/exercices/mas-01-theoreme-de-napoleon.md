---
titre: Le théorème de Napoléon
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
ordre: 1
enonce: |
  Le plan est muni d’un repère orthonormé direct. On note $j = -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$ ; on admet que $j^2 = -\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$, $j^3 = 1$ et $1 + j + j^2 = 0$.

  Un triangle $PQR$ est dit **équilatéral direct** si $PQ = PR$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = \dfrac{\pi}{3}\;[2\pi]$.

  **Partie A. Une caractérisation des triangles équilatéraux**

  Soit $P$, $Q$, $R$ trois points d’affixes $p$, $q$, $r$, avec $P \neq Q$.

  1. Donner la forme trigonométrique de $-j^2$.
  2. Montrer que $PQR$ est équilatéral direct si et seulement si $r - p = -j^2(q - p)$.
  3. En déduire que $PQR$ est équilatéral direct si et seulement si
     $$
     p + jq + j^2r = 0.
     $$
  4. Vérifier que cette relation reste vraie si l’on permute circulairement $P$, $Q$, $R$ (c’est-à-dire qu’elle équivaut à $q + jr + j^2p = 0$), ce qui est cohérent avec la définition.

  **Partie B. Le théorème**

  Soit $ABC$ un triangle tel que $\left(\overrightarrow{AB}, \overrightarrow{AC}\right) \in \left]0\,;\,\pi\right[$ (on tourne dans le sens direct de $A$ vers $B$ puis $C$), d’affixes $a$, $b$, $c$. On construit **à l’extérieur** de $ABC$ trois triangles équilatéraux : $BA'C$, $CB'A$ et $AC'B$, tous trois directs. On note $G_A$, $G_B$, $G_C$ leurs centres de gravité.

  5. Exprimer $a'$, $b'$ et $c'$ en fonction de $a$, $b$, $c$ et $j$.
  6. Exprimer $g_A$, $g_B$ et $g_C$, puis montrer que $g_A + jg_B + j^2g_C = 0$. Conclure : c’est le **théorème de Napoléon**.
  7. Montrer que le triangle $G_AG_BG_C$ a le même centre de gravité que $ABC$.
  8. **Exemple.** On prend $a = 0$ et $b = 4$. Calculer l’affixe de $C'$, et vérifier qu’il est bien en dessous de l’axe des réels, donc à l’extérieur de $ABC$ dès que $\operatorname{Im}(c) > 0$.
indices:
  - |
    Piste générale : $PQ = PR$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = \dfrac{\pi}{3}$ signifient que $\dfrac{r - p}{q - p}$ a pour module $1$ et pour argument $\dfrac{\pi}{3}$. Pour passer de la question 2 à la 3, développe et utilise $1 + j^2 = -j$, puis multiplie par $j$.
  - |
    Plus précis : la question 3 appliquée à $A$, $C'$, $B$ donne $a + jc' + j^2b = 0$, donc $c' = -j^2a - jb$ (car $\dfrac{1}{j} = j^2$). Pour la question 6, regroupe les termes en $a$, en $b$ et en $c$ ; chaque coefficient se simplifie avec $1 + j + j^2 = 0$ et $j^3 = 1$.
correction: |
  > **1. Démarche.** On calcule $-j^2$ et on reconnaît $\cos\dfrac{\pi}{3}$ et $\sin\dfrac{\pi}{3}$.

  $-j^2 = \dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i} = \cos\dfrac{\pi}{3} + \mathrm{i}\sin\dfrac{\pi}{3}$ : c’est le nombre de module $1$ et d’argument $\dfrac{\pi}{3}$.

  > **2. Démarche.** On traduit les longueurs et l’angle par le module et l’argument du quotient $\dfrac{r - p}{q - p}$.

  **Étape 1 : interpréter le quotient.** Comme $P \neq Q$, on peut poser $Z = \dfrac{r - p}{q - p}$. On a :

  - $|Z| = \dfrac{PR}{PQ}$ ;
  - si $R \neq P$, $\arg Z = \left(\overrightarrow{PQ}, \overrightarrow{PR}\right)\;[2\pi]$.

  **Étape 2 : traduire « équilatéral direct ».** Le triangle $PQR$ est équilatéral direct si et seulement si $PR = PQ$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = \dfrac{\pi}{3}\;[2\pi]$, c’est-à-dire

  $$
  \begin{cases} |Z| = 1 \\ \arg Z = \dfrac{\pi}{3}\;[2\pi] \end{cases}
  \iff Z = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}.
  $$

  **Étape 3 : utiliser la question 1.** Elle donne $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} = -j^2$.

  **Conclusion.** $PQR$ est équilatéral direct si et seulement si $r - p = -j^2(q - p)$.

  > **3. Démarche.** On développe, on utilise $1 + j^2 = -j$, puis on multiplie par $j$ (qui est non nul, donc on obtient une équivalence).

  **Étape 1 : développer.** On utilise $1 + j^2 = -j$ :

  $$
  \begin{aligned}
  & r - p = -j^2(q - p) \\
  \iff\ & r + j^2q - \left(1 + j^2\right)p = 0 \\
  \iff\ & r + j^2q + jp = 0.
  \end{aligned}
  $$

  **Étape 2 : multiplier par $j^2$.** Comme $j^2 \neq 0$, on obtient une équation équivalente. Avec $j^3 = 1$ et $j^4 = j$ :

  $$
  \begin{aligned}
  & r + j^2q + jp = 0 \\
  \iff\ & j^2r + j^4q + j^3p = 0 \\
  \iff\ & j^2r + jq + p = 0.
  \end{aligned}
  $$

  **Conclusion.** $PQR$ est équilatéral direct si et seulement si $p + jq + j^2r = 0$.

  > **4. Démarche.** On multiplie la relation par $j^2$ et on utilise $j^3 = 1$, $j^4 = j$.

  **Étape 1 : multiplier par $j^2$.** Avec $j^3 = 1$ et $j^4 = j$ :

  $$
  \begin{aligned}
  j^2(p + jq + j^2r) &= j^2p + j^3q + j^4r \\
  &= q + jr + j^2p.
  \end{aligned}
  $$

  **Étape 2 : équivalence.** Comme $j^2 \neq 0$ :

  $$
  \begin{aligned}
  & p + jq + j^2r = 0 \\
  \iff\ & q + jr + j^2p = 0.
  \end{aligned}
  $$

  La seconde égalité est la caractérisation de la question 3 appliquée au triangle $QRP$.

  **Conclusion.** La caractérisation est la même pour $PQR$ et pour $QRP$. C’est cohérent : un triangle équilatéral direct le reste quand on commence la lecture par un autre sommet, en tournant dans le même sens.

  > **5. Démarche.** On applique la caractérisation de la question 3 à chacun des trois triangles, en respectant l’ordre des sommets, puis on isole l’affixe cherchée en divisant par $j$, c’est-à-dire en multipliant par $j^2$.

  - $BA'C$ : $b + ja' + j^2c = 0$, donc $a' = -j^2(b + j^2c) = -j^2b - jc$.
  - $CB'A$ : $c + jb' + j^2a = 0$, donc $b' = -j^2c - ja$.
  - $AC'B$ : $a + jc' + j^2b = 0$, donc $c' = -j^2a - jb$.

  > **6. Démarche.** On exprime les trois centres de gravité, puis on regroupe les termes en $a$, $b$, $c$ dans $g_A + jg_B + j^2g_C$.

  **Étape 1 : les trois centres de gravité.** D’après la question 5 :

  $$
  \begin{aligned}
  3g_A &= b + c + a' \\
  &= \left(1 - j^2\right)b + (1 - j)c,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  3g_B &= c + a + b' \\
  &= \left(1 - j^2\right)c + (1 - j)a,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  3g_C &= a + b + c' \\
  &= \left(1 - j^2\right)a + (1 - j)b.
  \end{aligned}
  $$

  **Étape 2 : calcul de $3\left(g_A + jg_B + j^2g_C\right)$.** On regroupe les termes en $a$, $b$ et $c$, avec $j^3 = 1$ et $j^4 = j$.

  - Coefficient de $a$ : $j(1 - j) + j^2\left(1 - j^2\right) = j - j^2 + j^2 - j^4 = j - j = 0$.
  - Coefficient de $b$ : $\left(1 - j^2\right) + j^2(1 - j) = 1 - j^2 + j^2 - j^3 = 0$.
  - Coefficient de $c$ : $(1 - j) + j\left(1 - j^2\right) = 1 - j + j - j^3 = 0$.

  Donc $g_A + jg_B + j^2g_C = 0$.

  **Étape 3 : utiliser la caractérisation.** D’après la question 3, le triangle $G_AG_BG_C$ est équilatéral direct. Ses sommets sont distincts dès que $ABC$ n’est pas aplati, ce que l’on admet.

  **Conclusion.** C’est le théorème de Napoléon : **les centres des trois triangles équilatéraux construits à l’extérieur d’un triangle quelconque forment un triangle équilatéral**.

  > **7. Démarche.** On additionne les trois expressions de la question 6.

  **Étape 1 : additionner les trois expressions de la question 6.** Chacune des lettres $a$, $b$ et $c$ apparaît une fois avec le coefficient $1 - j^2$ et une fois avec le coefficient $1 - j$ :

  $$
  \begin{aligned}
  & 3\left(g_A + g_B + g_C\right) \\
  =\ & \left(1 - j^2 + 1 - j\right)(a + b + c) \\
  =\ & \left(2 - j - j^2\right)(a + b + c) \\
  =\ & 3(a + b + c),
  \end{aligned}
  $$

  car $1 + j + j^2 = 0$ donne $-j - j^2 = 1$.

  **Étape 2 : centres de gravité.** On divise par $9$ :

  $$
  \frac{g_A + g_B + g_C}{3} = \frac{a + b + c}{3}.
  $$

  **Conclusion.** Les triangles $G_AG_BG_C$ et $ABC$ ont le même centre de gravité.

  > **8. Démarche.** Calcul de $c' = -j^2a - jb$ avec $a = 0$ et $b = 4$.

  $c' = -4j = 2 - 2\sqrt{3}\,\mathrm{i}$. Sa partie imaginaire $-2\sqrt{3}$ est négative : $C'$ est sous l’axe des réels, qui porte $[AB]$, alors que $C$ est au-dessus. Le triangle $AC'B$ est donc bien construit à l’extérieur de $ABC$ : c’est le sommet du triangle équilatéral de côté $[AB]$ situé de l’autre côté que $C$.

  **À retenir.** Avec $j$, on caractérise un triangle équilatéral direct par une seule équation : $p + jq + j^2r = 0$. Dans les calculs, on simplifie systématiquement avec $j^3 = 1$ et $1 + j + j^2 = 0$.
---
