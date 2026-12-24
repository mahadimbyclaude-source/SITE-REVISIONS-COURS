---
titre: Produit scalaire avec un angle
type: application
notion: Produit scalaire et cosinus
difficulte: Facile
ordre: 2

enonce: |
  Dans un triangle $ABC$, on a $AB = 4$ et $AC = 3$.

  1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$ lorsque $\widehat{BAC} = 60^\circ$.
  2. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$ lorsque $\widehat{BAC} = 120^\circ$.
  3. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$ lorsque $\widehat{BAC} = 90^\circ$. Que peut-on dire du triangle ?

indices:
  - |
    Piste générale : $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC}$.
  - |
    Plus précis : $\cos 60^\circ = \dfrac{1}{2}$, $\cos 120^\circ = -\dfrac{1}{2}$ et $\cos 90^\circ = 0$.

correction: |
  > **1. Démarche.** On connaît deux longueurs et l’angle entre les deux vecteurs : on utilise $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC}$.

  On sait que $\cos 60^\circ = \dfrac{1}{2}$. Donc

  $$
  \begin{aligned}
  \overrightarrow{AB} \cdot \overrightarrow{AC} &= 4 \times 3 \times \cos 60^\circ \\
  &= 12 \times \frac{1}{2} \\
  &= 6.
  \end{aligned}
  $$

  > **2. Démarche.** Même formule. Pour un angle obtus, le cosinus est négatif : $\cos(180^\circ - \theta) = -\cos\theta$.

  $\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\dfrac{1}{2}$. Donc

  $$
  \overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times 3 \times \left(-\frac{1}{2}\right) = -6.
  $$

  > **3. Démarche.** Même formule, avec $\cos 90^\circ = 0$.

  $$
  \overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times 3 \times 0 = 0.
  $$

  **Conclusion.** Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux : le triangle $ABC$ est rectangle en $A$.

  **À retenir.** Le signe du produit scalaire renseigne sur l’angle : positif si l’angle est aigu, nul s’il est droit, négatif s’il est obtus. Les deux vecteurs doivent partir du **même point**, sinon l’angle n’est pas le bon.
---
