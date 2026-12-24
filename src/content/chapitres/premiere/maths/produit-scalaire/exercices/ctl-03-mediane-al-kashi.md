---
titre: Médiane et angle obtus
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - produit-scalaire
ordre: 3

enonce: |
  Soit $ABC$ un triangle avec $AB = 6$, $AC = 4$ et $BC = 8$. On note $I$ le milieu de $[BC]$.

  1. Montrer que $\overrightarrow{AB} \cdot \overrightarrow{AC} = -6$.
  2. En déduire $\cos\widehat{BAC}$. L’angle $\widehat{BAC}$ est-il aigu ou obtus ?
  3. Exprimer $\overrightarrow{AI}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
  4. Calculer $AI^2$ puis $AI$.

indices:
  - |
    Piste générale : $\overrightarrow{AB} \cdot \overrightarrow{AC} = \dfrac{1}{2}\left(AB^2 + AC^2 - BC^2\right)$.
  - |
    Plus précis : $I$ est le milieu de $[BC]$, donc $\overrightarrow{AI} = \dfrac{1}{2}\left(\overrightarrow{AB} + \overrightarrow{AC}\right)$. Élève au carré en utilisant $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$.

correction: |
  > **1. Démarche.** On connaît les trois côtés, sans angle ni coordonnées. On utilise la formule $\overrightarrow{AB} \cdot \overrightarrow{AC} = \dfrac{1}{2}\left(AB^2 + AC^2 - BC^2\right)$.

  **D’où vient cette formule ?** $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, donc $BC^2 = AC^2 - 2\,\overrightarrow{AB} \cdot \overrightarrow{AC} + AB^2$. Il suffit d’isoler le produit scalaire.

  $$
  \begin{aligned}
  \overrightarrow{AB} \cdot \overrightarrow{AC} &= \frac{1}{2}\left(6^2 + 4^2 - 8^2\right) \\
  &= \frac{1}{2}(36 + 16 - 64) \\
  &= \frac{1}{2} \times (-12) \\
  &= -6.
  \end{aligned}
  $$

  > **2. Démarche.** On écrit le même produit scalaire avec l’angle, et on isole le cosinus. Son signe indique si l’angle est aigu ou obtus.

  $$
  \begin{aligned}
  & AB \times AC \times \cos\widehat{BAC} = -6 \\
  \iff\ & 6 \times 4 \times \cos\widehat{BAC} = -6 \\
  \iff\ & \cos\widehat{BAC} = -\frac{6}{24} = -\frac{1}{4}.
  \end{aligned}
  $$

  **Conclusion.** $\cos\widehat{BAC} = -\dfrac{1}{4} < 0$ : l’angle $\widehat{BAC}$ est **obtus**. La calculatrice donne environ $104{,}5^\circ$.

  > **3. Démarche.** On décompose $\overrightarrow{AI}$ avec la relation de Chasles, en passant par $B$ puis par $C$.

  $\overrightarrow{AI} = \overrightarrow{AB} + \overrightarrow{BI}$ et $\overrightarrow{AI} = \overrightarrow{AC} + \overrightarrow{CI}$. On additionne ces deux égalités :

  $$
  2\,\overrightarrow{AI} = \overrightarrow{AB} + \overrightarrow{AC} + \left(\overrightarrow{BI} + \overrightarrow{CI}\right).
  $$

  Comme $I$ est le milieu de $[BC]$, $\overrightarrow{BI} + \overrightarrow{CI} = \vec{0}$.

  **Conclusion.** $\overrightarrow{AI} = \dfrac{1}{2}\left(\overrightarrow{AB} + \overrightarrow{AC}\right)$.

  > **4. Démarche.** On élève l’égalité vectorielle au carré : $AI^2 = \|\overrightarrow{AI}\|^2$. On développe ensuite comme une identité remarquable.

  $$
  \begin{aligned}
  AI^2 &= \frac{1}{4}\left\|\overrightarrow{AB} + \overrightarrow{AC}\right\|^2 \\
  &= \frac{1}{4}\left(AB^2 + 2\,\overrightarrow{AB} \cdot \overrightarrow{AC} + AC^2\right) \\
  &= \frac{1}{4}\left(36 + 2 \times (-6) + 16\right) \\
  &= \frac{40}{4} \\
  &= 10.
  \end{aligned}
  $$

  Une longueur est positive, donc $AI = \sqrt{10}$.

  **Conclusion.** $AI^2 = 10$ et $AI = \sqrt{10} \approx 3{,}16$.

  **À retenir.** Pour calculer une longueur avec des vecteurs, on exprime le vecteur, on élève au carré et on développe. Ne pas oublier d’élever aussi le coefficient au carré : $\left(\dfrac{1}{2}\right)^2 = \dfrac{1}{4}$.
---
