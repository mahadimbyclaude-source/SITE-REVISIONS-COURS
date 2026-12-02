---
titre: Milieux des arêtes d’un tétraèdre
type: application
notion: Vecteurs de l’espace
difficulte: Moyen
ordre: 2

enonce: |
  $ABCD$ est un tétraèdre. On note $I$, $J$, $K$, $L$ les milieux respectifs des arêtes $[AB]$, $[CD]$, $[AC]$ et $[BD]$.

  1. En décomposant $\overrightarrow{IJ}$ de deux façons avec la relation de Chasles, montrer que $\overrightarrow{IJ} = \dfrac{1}{2}\left(\overrightarrow{AD} + \overrightarrow{BC}\right)$.
  2. Exprimer $\overrightarrow{AI}$, $\overrightarrow{AJ}$, puis $\overrightarrow{IJ}$ en fonction de $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$.
  3. On note $G$ le milieu de $[IJ]$. Montrer que $\overrightarrow{AG} = \dfrac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.
  4. Montrer que $G$ est aussi le milieu de $[KL]$.

indices:
  - |
    $\overrightarrow{IJ} = \overrightarrow{IA} + \overrightarrow{AD} + \overrightarrow{DJ}$ et $\overrightarrow{IJ} = \overrightarrow{IB} + \overrightarrow{BC} + \overrightarrow{CJ}$. Additionne ces deux égalités : comme $I$ est le milieu de $[AB]$, $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$.
  - |
    Le milieu $J$ de $[CD]$ vérifie $\overrightarrow{AJ} = \dfrac{1}{2}\left(\overrightarrow{AC} + \overrightarrow{AD}\right)$. De même, le milieu $G$ de $[IJ]$ vérifie $\overrightarrow{AG} = \dfrac{1}{2}\left(\overrightarrow{AI} + \overrightarrow{AJ}\right)$.

correction: |
  > **1. Démarche.** On écrit deux chemins de $I$ à $J$ : l’un passe par l’arête $[AD]$, l’autre par l’arête $[BC]$. En additionnant, les vecteurs liés aux milieux se compensent.

  $$
  \overrightarrow{IJ} = \overrightarrow{IA} + \overrightarrow{AD} + \overrightarrow{DJ} \qquad \text{et} \qquad \overrightarrow{IJ} = \overrightarrow{IB} + \overrightarrow{BC} + \overrightarrow{CJ}.
  $$

  En additionnant : $2\overrightarrow{IJ} = \left(\overrightarrow{IA} + \overrightarrow{IB}\right) + \overrightarrow{AD} + \overrightarrow{BC} + \left(\overrightarrow{DJ} + \overrightarrow{CJ}\right)$. Comme $I$ est le milieu de $[AB]$ et $J$ celui de $[CD]$, les deux parenthèses sont nulles. Donc $\overrightarrow{IJ} = \dfrac{1}{2}\left(\overrightarrow{AD} + \overrightarrow{BC}\right)$.

  > **2. Démarche.** Le vecteur qui va de $A$ au milieu d’un segment est la demi-somme des vecteurs qui vont de $A$ aux extrémités. Puis $\overrightarrow{IJ} = \overrightarrow{AJ} - \overrightarrow{AI}$.

  $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$ et $\overrightarrow{AJ} = \dfrac{1}{2}\left(\overrightarrow{AC} + \overrightarrow{AD}\right)$. Donc

  $$
  \overrightarrow{IJ} = \overrightarrow{AJ} - \overrightarrow{AI} = -\frac{1}{2}\overrightarrow{AB} + \frac{1}{2}\overrightarrow{AC} + \frac{1}{2}\overrightarrow{AD}.
  $$

  (C’est cohérent avec la question 1, car $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$.)

  > **3. Démarche.** Même règle du milieu, appliquée au segment $[IJ]$.

  $$
  \overrightarrow{AG} = \frac{1}{2}\left(\overrightarrow{AI} + \overrightarrow{AJ}\right) = \frac{1}{2}\left(\frac{1}{2}\overrightarrow{AB} + \frac{1}{2}\overrightarrow{AC} + \frac{1}{2}\overrightarrow{AD}\right) = \frac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right).
  $$

  > **4. Démarche.** On calcule de la même façon le vecteur $\overrightarrow{AG'}$, où $G'$ est le milieu de $[KL]$, et on compare : deux points sont confondus si les vecteurs qui y mènent depuis $A$ sont égaux.

  $\overrightarrow{AK} = \dfrac{1}{2}\overrightarrow{AC}$ et $\overrightarrow{AL} = \dfrac{1}{2}\left(\overrightarrow{AB} + \overrightarrow{AD}\right)$. Si $G'$ est le milieu de $[KL]$ :

  $$
  \overrightarrow{AG'} = \frac{1}{2}\left(\overrightarrow{AK} + \overrightarrow{AL}\right) = \frac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right) = \overrightarrow{AG}.
  $$

  Donc $G' = G$ : les segments $[IJ]$ et $[KL]$ ont le même milieu. (On montrerait de même que c’est aussi le milieu du segment joignant les milieux de $[AD]$ et $[BC]$.)

  **À retenir.** Pour montrer que deux points sont confondus, on exprime les vecteurs qui y mènent à partir d’un même point dans les mêmes vecteurs de référence, puis on compare. La formule du milieu, $\overrightarrow{AI} = \dfrac{1}{2}\left(\overrightarrow{AM} + \overrightarrow{AN}\right)$ pour $I$ milieu de $[MN]$, est l’outil de base.
---
