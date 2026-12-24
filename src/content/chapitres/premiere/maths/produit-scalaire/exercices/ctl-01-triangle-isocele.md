---
titre: Un triangle isocèle dans un repère
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - produit-scalaire
  - second-degre
ordre: 1

enonce: |
  Dans un repère orthonormé, on donne $A(1\,;\,1)$, $B(5\,;\,2)$ et $C(2\,;\,5)$.

  1. Calculer $AB$, $AC$ et $BC$. Quelle est la nature du triangle $ABC$ ?
  2. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$ puis en déduire $\cos\widehat{BAC}$.
  3. Vérifier le résultat avec le théorème d’Al-Kashi.
  4. Déterminer une équation de la hauteur issue de $A$.
  5. Calculer l’aire du triangle $ABC$ de deux façons : avec le milieu $H$ de $[BC]$ et les coordonnées de $H$, puis avec la formule $\dfrac{1}{2}\left|x_{\overrightarrow{AB}}\,y_{\overrightarrow{AC}} - y_{\overrightarrow{AB}}\,x_{\overrightarrow{AC}}\right|$.

indices:
  - |
    Piste générale : $\overrightarrow{AB}(4\,;\,1)$, $\overrightarrow{AC}(1\,;\,4)$ et $\overrightarrow{BC}(-3\,;\,3)$.
  - |
    Plus précis : la hauteur issue de $A$ est la droite passant par $A$ et de vecteur normal $\overrightarrow{BC}$.
  - |
    Pour l’aire avec $H$ : $H$ milieu de $[BC]$, $\text{aire} = \dfrac{1}{2} \times BC \times AH$ car $(AH)$ est une hauteur dans un triangle isocèle en $A$.

correction: |
  > **1. Démarche.** On calcule les coordonnées des trois vecteurs, puis leurs normes. On compare ensuite les longueurs.

  $\overrightarrow{AB}$ a pour coordonnées $(4\,;\,1)$, $\overrightarrow{AC}$ $(1\,;\,4)$ et $\overrightarrow{BC}$ $(-3\,;\,3)$. Donc

  $$
  \begin{aligned}
  AB &= \sqrt{4^2 + 1^2} = \sqrt{17} \\
  AC &= \sqrt{1^2 + 4^2} = \sqrt{17} \\
  BC &= \sqrt{(-3)^2 + 3^2} = \sqrt{18} = 3\sqrt{2}
  \end{aligned}
  $$

  **Conclusion.** $AB = AC$ et $BC$ est différent : le triangle $ABC$ est **isocèle en $A$**, mais pas équilatéral.

  > **2. Démarche.** On calcule le produit scalaire avec les coordonnées, puis on l’écrit avec les longueurs et l’angle. En égalant les deux, on obtient le cosinus.

  **Étape 1 : avec les coordonnées.** $\overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times 1 + 1 \times 4 = 8$.

  **Étape 2 : avec l’angle.**

  $$
  \begin{aligned}
  \overrightarrow{AB} \cdot \overrightarrow{AC} &= AB \times AC \times \cos\widehat{BAC} \\
  &= \sqrt{17} \times \sqrt{17} \times \cos\widehat{BAC} \\
  &= 17\cos\widehat{BAC}.
  \end{aligned}
  $$

  **Étape 3 : on compare.** $17\cos\widehat{BAC} = 8$, donc

  $$
  \cos\widehat{BAC} = \frac{8}{17}.
  $$

  > **3. Démarche.** On calcule $BC^2$ avec le théorème d’Al-Kashi et on vérifie que l’on retrouve $18$.

  $$
  \begin{aligned}
  BC^2 &= AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC} \\
  &= 17 + 17 - 2 \times 17 \times \frac{8}{17} \\
  &= 34 - 16 \\
  &= 18.
  \end{aligned}
  $$

  **Conclusion.** On retrouve $BC^2 = 18$ : le résultat de la question 2 est confirmé.

  > **4. Démarche.** La hauteur issue de $A$ passe par $A$ et est perpendiculaire à $(BC)$ : $\overrightarrow{BC}$ en est donc un vecteur normal.

  Un point $M(x\,;\,y)$ est sur cette hauteur si et seulement si $\overrightarrow{AM} \cdot \overrightarrow{BC} = 0$, avec $\overrightarrow{AM}$ de coordonnées $(x - 1\,;\,y - 1)$ :

  $$
  \begin{aligned}
  & -3(x - 1) + 3(y - 1) = 0 \\
  \iff\ & -3x + 3 + 3y - 3 = 0 \\
  \iff\ & -3x + 3y = 0 \\
  \iff\ & y = x.
  \end{aligned}
  $$

  **Conclusion.** La hauteur issue de $A$ a pour équation $y = x$.

  > **5. Démarche.** Première façon : base $\times$ hauteur, divisé par $2$. Dans un triangle isocèle en $A$, la hauteur issue de $A$ passe par le milieu de $[BC]$. Seconde façon : la formule donnée.

  **Première méthode, étape 1 : le milieu $H$.**

  $$
  H\left(\frac{5 + 2}{2}\,;\,\frac{2 + 5}{2}\right) = H\left(\frac{7}{2}\,;\,\frac{7}{2}\right).
  $$

  Ce point vérifie $y = x$ : il est bien sur la hauteur.

  **Première méthode, étape 2 : la hauteur $AH$.** $\overrightarrow{AH}$ a pour coordonnées $\left(\dfrac{5}{2}\,;\,\dfrac{5}{2}\right)$, donc

  $$
  AH = \sqrt{\frac{25}{4} + \frac{25}{4}} = \sqrt{\frac{50}{4}} = \frac{5\sqrt{2}}{2}.
  $$

  **Première méthode, étape 3 : l’aire.**

  $$
  \begin{aligned}
  \mathcal{A} &= \frac{BC \times AH}{2} \\
  &= \frac{1}{2} \times 3\sqrt{2} \times \frac{5\sqrt{2}}{2} \\
  &= \frac{30}{4} \\
  &= \frac{15}{2}.
  \end{aligned}
  $$

  **Seconde méthode.** Avec $\overrightarrow{AB}(4\,;\,1)$ et $\overrightarrow{AC}(1\,;\,4)$ :

  $$
  \begin{aligned}
  \mathcal{A} &= \frac{1}{2}\left|4 \times 4 - 1 \times 1\right| \\
  &= \frac{1}{2} \times 15 \\
  &= \frac{15}{2}.
  \end{aligned}
  $$

  **Conclusion.** Les deux méthodes donnent la même aire : $\dfrac{15}{2} = 7{,}5$ unités d’aire.

  **À retenir.** Calculer un produit scalaire de deux façons (coordonnées, puis longueurs et angle) est la méthode standard pour trouver un angle. Et une hauteur se traite toujours avec un vecteur normal.
---
