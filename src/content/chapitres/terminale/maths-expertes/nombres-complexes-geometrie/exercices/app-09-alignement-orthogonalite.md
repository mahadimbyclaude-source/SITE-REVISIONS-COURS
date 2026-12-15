---
titre: Alignement et angle droit
type: application
notion: Angles et configurations
difficulte: Moyen
ordre: 9

enonce: |
  On considère les points $A(1 + \mathrm{i})$, $B(3 + 2\mathrm{i})$, $C(5 + 3\mathrm{i})$ et $D(3\mathrm{i})$.

  1. Calculer $\dfrac{z_C - z_A}{z_B - z_A}$. Que peut-on en déduire pour les points $A$, $B$, $C$ ?
  2. Calculer $\dfrac{z_D - z_A}{z_B - z_A}$. En déduire la nature du triangle $ABD$.
  3. Donner une mesure de l’angle orienté $\left(\overrightarrow{AB}, \overrightarrow{AD}\right)$.

indices:
  - |
    Si le quotient est réel, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires. S’il est imaginaire pur, ils sont orthogonaux.
  - |
    Le module du quotient $\dfrac{z_D - z_A}{z_B - z_A}$ vaut $\dfrac{AD}{AB}$ et son argument mesure l’angle $\left(\overrightarrow{AB}, \overrightarrow{AD}\right)$.

correction: |
  > **1. Démarche.** On calcule le quotient sous forme algébrique : s’il est réel, les points sont alignés.

  $$
  \frac{z_C - z_A}{z_B - z_A} = \frac{4 + 2\mathrm{i}}{2 + \mathrm{i}} = \frac{2(2 + \mathrm{i})}{2 + \mathrm{i}} = 2.
  $$

  Le quotient est réel, donc $\overrightarrow{AC} = 2\overrightarrow{AB}$ : les points $A$, $B$, $C$ sont alignés (et $B$ est le milieu de $[AC]$).

  > **2. Démarche.** On calcule le quotient avec le conjugué du dénominateur, puis on interprète son module et son argument.

  $$
  \frac{z_D - z_A}{z_B - z_A} = \frac{-1 + 2\mathrm{i}}{2 + \mathrm{i}} = \frac{(-1 + 2\mathrm{i})(2 - \mathrm{i})}{5} = \frac{-2 + \mathrm{i} + 4\mathrm{i} + 2}{5} = \mathrm{i}.
  $$

  Le quotient vaut $\mathrm{i}$ : il est imaginaire pur, donc $(AB) \perp (AD)$ ; et son module vaut $1$, donc $AD = AB$. Le triangle $ABD$ est rectangle isocèle en $A$.

  > **3. Démarche.** L’angle orienté est l’argument du quotient.

  $\left(\overrightarrow{AB}, \overrightarrow{AD}\right) = \arg\mathrm{i} = \dfrac{\pi}{2}\;[2\pi]$.

  Conclusion : $A$, $B$, $C$ sont alignés ; $ABD$ est rectangle isocèle en $A$, avec $\left(\overrightarrow{AB}, \overrightarrow{AD}\right) = \dfrac{\pi}{2}$.

  **À retenir.** Le quotient $\dfrac{z_C - z_A}{z_B - z_A}$ résume la position de $C$ par rapport à $A$ et $B$ : réel pour l’alignement, imaginaire pur pour l’angle droit, module $1$ pour l’isocèle.
---
