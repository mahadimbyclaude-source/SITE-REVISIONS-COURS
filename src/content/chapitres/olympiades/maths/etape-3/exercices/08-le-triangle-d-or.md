---
titre: Le triangle d’or
type: olympiade
theme: Géométrie
difficulte: Difficile
duree_estimee: 30
ordre: 8
enonce: |
  Le triangle $ABC$ est isocèle en $A$. Un point $D$ du segment $[AC]$ vérifie $AD = BD = BC$. On note $\alpha$ la mesure, en degrés, de l’angle $\widehat{BAC}$.

  1. Faire une figure à main levée. Montrer que $\widehat{ABD} = \alpha$ et que $\widehat{BDC} = 2\alpha$.
  2. En déduire que $\widehat{BCA} = 2\alpha$, puis calculer $\alpha$.
  3. Montrer que la droite $(BD)$ est la bissectrice de l’angle $\widehat{ABC}$.
  4. On suppose que $BC = 1$ et on note $x = AB$. En remarquant que les triangles $ABC$ et $BCD$ ont les mêmes angles, montrer que $x = \dfrac{1}{x - 1}$, puis calculer $x$.
indices:
  - |
    Piste générale : la figure contient trois triangles isocèles. Dans chacun, deux angles sont égaux. Écris tous les angles en fonction de $\alpha$.
  - |
    Plus précis : $D$ est sur $[AC]$, donc $\widehat{ADB} + \widehat{BDC} = 180^\circ$. Pour la question 4, deux triangles qui ont les mêmes angles ont des côtés proportionnels : $\dfrac{AB}{BC} = \dfrac{BC}{CD}$. Exprime $CD$ avec $x$.
correction: |
  > **1. Démarche.** On utilise le triangle $ABD$, isocèle en $D$, puis l’angle plat en $D$.

  **Étape 1 : l’angle $\widehat{ABD}$.** Comme $AD = BD$, le triangle $ABD$ est isocèle en $D$ : ses angles en $A$ et en $B$ sont égaux. Donc $\widehat{ABD} = \alpha$.

  **Étape 2 : l’angle $\widehat{ADB}$.** La somme des angles du triangle $ABD$ vaut $180^\circ$, donc $\widehat{ADB} = 180^\circ - 2\alpha$.

  **Étape 3 : l’angle $\widehat{BDC}$.** Le point $D$ est sur le segment $[AC]$ :

  $$
  \begin{aligned}
  \widehat{BDC} &= 180^\circ - \widehat{ADB} \\
  &= 180^\circ - (180^\circ - 2\alpha) \\
  &= 2\alpha
  \end{aligned}
  $$

  > **2. Démarche.** On utilise le triangle $BCD$, isocèle en $B$, puis le triangle $ABC$, isocèle en $A$. On termine avec la somme des angles de $ABC$.

  **Étape 1 : l’angle en $C$.** Comme $BD = BC$, le triangle $BCD$ est isocèle en $B$ : ses angles en $D$ et en $C$ sont égaux. Donc $\widehat{BCD} = 2\alpha$, c’est-à-dire $\widehat{BCA} = 2\alpha$.

  **Étape 2 : l’angle en $B$.** Le triangle $ABC$ est isocèle en $A$, donc $\widehat{ABC} = \widehat{BCA} = 2\alpha$.

  **Étape 3 : la somme des angles.** Dans le triangle $ABC$ :

  $$
  \begin{aligned}
  & \alpha + 2\alpha + 2\alpha = 180^\circ \\
  \iff\ & 5\alpha = 180^\circ \\
  \iff\ & \alpha = 36^\circ
  \end{aligned}
  $$

  **Conclusion.** $\alpha = 36^\circ$ : les angles de $ABC$ valent $36^\circ$, $72^\circ$ et $72^\circ$.

  > **3. Démarche.** On calcule l’angle $\widehat{DBC}$ et on le compare à $\widehat{ABD}$.

  $$
  \begin{aligned}
  \widehat{DBC} &= \widehat{ABC} - \widehat{ABD} \\
  &= 72^\circ - 36^\circ \\
  &= 36^\circ
  \end{aligned}
  $$

  **Conclusion.** $\widehat{ABD} = \widehat{DBC} = 36^\circ$ : la droite $(BD)$ est la bissectrice de l’angle $\widehat{ABC}$.

  > **4. Démarche.** Deux triangles qui ont les mêmes angles sont semblables : leurs côtés sont proportionnels. On écrit la proportion, puis on résout une équation du second degré.

  **Étape 1 : les triangles semblables.** Le triangle $ABC$ a pour angles $36^\circ$, $72^\circ$ et $72^\circ$, et le triangle $BCD$ aussi, avec l’angle de $36^\circ$ en $B$. Dans chacun, on compare un des deux côtés égaux à la base :

  $$
  \frac{AB}{BC} = \frac{BC}{CD}.
  $$

  **Étape 2 : les longueurs.** On a $AB = AC = x$ et $AD = BC = 1$, donc $CD = AC - AD = x - 1$. La proportion devient

  $$
  x = \frac{1}{x - 1}.
  $$

  **Étape 3 : l’équation.** Comme $x \neq 1$, on multiplie par $x - 1$ :

  $$
  \begin{aligned}
  & x(x - 1) = 1 \\
  \iff\ & x^2 - x - 1 = 0
  \end{aligned}
  $$

  Le discriminant vaut $1 + 4 = 5$. Les solutions sont $\dfrac{1 - \sqrt{5}}{2} < 0$ et $\dfrac{1 + \sqrt{5}}{2}$. Une longueur est positive.

  **Conclusion.** $x = \dfrac{1 + \sqrt{5}}{2} \approx 1{,}618$ : c’est le **nombre d’or**.

  **À retenir.** Dans une figure avec des longueurs égales, on repère les triangles isocèles, on nomme un angle par une lettre et on complète tous les autres. La somme des angles donne ensuite une équation.
---
