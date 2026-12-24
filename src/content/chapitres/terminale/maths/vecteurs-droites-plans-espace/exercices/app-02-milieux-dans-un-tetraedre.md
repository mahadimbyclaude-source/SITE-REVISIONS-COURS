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

  **Étape 1 : deux chemins de $I$ à $J$.**

  $$
  \begin{aligned}
  \overrightarrow{IJ} &= \overrightarrow{IA} + \overrightarrow{AD} + \overrightarrow{DJ} \\
  \overrightarrow{IJ} &= \overrightarrow{IB} + \overrightarrow{BC} + \overrightarrow{CJ}
  \end{aligned}
  $$

  **Étape 2 : addition des deux égalités.**

  $$
  2\,\overrightarrow{IJ} = \left(\overrightarrow{IA} + \overrightarrow{IB}\right) + \overrightarrow{AD} + \overrightarrow{BC} + \left(\overrightarrow{DJ} + \overrightarrow{CJ}\right).
  $$

  **Étape 3 : simplification.** $I$ est le milieu de $[AB]$, donc $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$. $J$ est le milieu de $[CD]$, donc $\overrightarrow{DJ} + \overrightarrow{CJ} = \vec{0}$. Il reste $2\,\overrightarrow{IJ} = \overrightarrow{AD} + \overrightarrow{BC}$.

  **Conclusion.** $\overrightarrow{IJ} = \dfrac{1}{2}\left(\overrightarrow{AD} + \overrightarrow{BC}\right)$.

  > **2. Démarche.** Le vecteur qui va de $A$ au milieu d’un segment est la demi-somme des vecteurs qui vont de $A$ aux extrémités. Puis $\overrightarrow{IJ} = \overrightarrow{AJ} - \overrightarrow{AI}$.

  **Étape 1 : vecteurs issus de $A$.** $I$ est le milieu de $[AB]$ et $J$ celui de $[CD]$ :

  $$
  \begin{aligned}
  \overrightarrow{AI} &= \frac{1}{2}\overrightarrow{AB} \\
  \overrightarrow{AJ} &= \frac{1}{2}\left(\overrightarrow{AC} + \overrightarrow{AD}\right)
  \end{aligned}
  $$

  **Étape 2 : différence.**

  $$
  \begin{aligned}
  \overrightarrow{IJ} &= \overrightarrow{AJ} - \overrightarrow{AI} \\
  &= -\frac{1}{2}\overrightarrow{AB} + \frac{1}{2}\overrightarrow{AC} + \frac{1}{2}\overrightarrow{AD}.
  \end{aligned}
  $$

  *Vérification :* $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$. En remplaçant dans la formule de la question 1, on retrouve le même résultat.

  > **3. Démarche.** Même règle du milieu, appliquée au segment $[IJ]$.

  $G$ est le milieu de $[IJ]$ :

  $$
  \begin{aligned}
  \overrightarrow{AG} &= \frac{1}{2}\left(\overrightarrow{AI} + \overrightarrow{AJ}\right) \\
  &= \frac{1}{2}\left(\frac{1}{2}\overrightarrow{AB} + \frac{1}{2}\overrightarrow{AC} + \frac{1}{2}\overrightarrow{AD}\right) \\
  &= \frac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right).
  \end{aligned}
  $$

  > **4. Démarche.** On calcule de la même façon le vecteur $\overrightarrow{AG'}$, où $G'$ est le milieu de $[KL]$, et on compare : deux points sont confondus si les vecteurs qui y mènent depuis $A$ sont égaux.

  **Étape 1 : vecteurs issus de $A$.** $K$ est le milieu de $[AC]$ et $L$ celui de $[BD]$ :

  $$
  \begin{aligned}
  \overrightarrow{AK} &= \frac{1}{2}\overrightarrow{AC} \\
  \overrightarrow{AL} &= \frac{1}{2}\left(\overrightarrow{AB} + \overrightarrow{AD}\right)
  \end{aligned}
  $$

  **Étape 2 : milieu $G'$ de $[KL]$.**

  $$
  \begin{aligned}
  \overrightarrow{AG'} &= \frac{1}{2}\left(\overrightarrow{AK} + \overrightarrow{AL}\right) \\
  &= \frac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right) \\
  &= \overrightarrow{AG}.
  \end{aligned}
  $$

  **Conclusion.** $\overrightarrow{AG'} = \overrightarrow{AG}$, donc $G' = G$ : $G$ est aussi le milieu de $[KL]$.

  *Remarque :* on montrerait de même que $G$ est le milieu du segment qui joint les milieux de $[AD]$ et de $[BC]$.

  **À retenir.** Pour montrer que deux points sont confondus, on exprime les vecteurs qui y mènent à partir d’un même point dans les mêmes vecteurs de référence, puis on compare. La formule du milieu, $\overrightarrow{AI} = \dfrac{1}{2}\left(\overrightarrow{AM} + \overrightarrow{AN}\right)$ pour $I$ milieu de $[MN]$, est l’outil de base.
---
