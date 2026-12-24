---
titre: Faire passer une barre dans un couloir coudé
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - trigonometrie
  - derivation
  - variations-courbes
ordre: 3
enonce: |
  Un couloir de largeur $1$ m débouche à angle droit dans une galerie de largeur $3\sqrt{3}$ m (environ $5{,}20$ m). On veut faire passer à l’horizontale une longue barre rigide d’épaisseur négligeable du couloir vers la galerie. Quelle est la longueur maximale possible de la barre ?

  On se place dans un repère orthonormé d’unité le mètre. Le coin intérieur est l’origine $O$. Le mur extérieur du couloir est la droite d’équation $y = 1$, et celui de la galerie est la droite d’équation $x = 3\sqrt{3}$. Pour tout $\theta \in \interoo{0}{\frac{\pi}{2}}$, on considère la droite qui passe par $O$ et qui fait un angle $\theta$ avec l’horizontale : elle coupe le mur $y = 1$ en un point $P$ (en haut à gauche) et le mur $x = 3\sqrt{3}$ en un point $Q$ (en bas à droite). On note $L(\theta) = PQ$.

  On admet que la barre peut passer si et seulement si sa longueur est inférieure ou égale à **toutes** les longueurs $L(\theta)$, c’est-à-dire au minimum de $L$.

  1. Justifier que $OP \sin\theta = 1$ et $OQ \cos\theta = 3\sqrt{3}$, puis que $L(\theta) = \dfrac{1}{\sin\theta} + \dfrac{3\sqrt{3}}{\cos\theta}$.
  2. Montrer que, pour tout $\theta \in \interoo{0}{\frac{\pi}{2}}$ :
     $$
     L'(\theta) = \frac{3\sqrt{3}\sin^3\theta - \cos^3\theta}{\sin^2\theta \cos^2\theta}.
     $$
  3. Le signe de $L'(\theta)$.
     1. On pose $\psi(\theta) = \sqrt{3}\sin\theta - \cos\theta$. Étudier les variations de $\psi$ sur $\interoo{0}{\frac{\pi}{2}}$, calculer $\psi\left(\dfrac{\pi}{6}\right)$ et en déduire le signe de $\psi(\theta)$.
     2. Justifier que $3\sqrt{3}\sin^3\theta - \cos^3\theta = \left(\sqrt{3}\sin\theta\right)^3 - \left(\cos\theta\right)^3$. En utilisant la croissance de la fonction cube, montrer que $L'(\theta)$ a le même signe que $\psi(\theta)$.
  4. Dresser le tableau de variations de $L$ et répondre au problème.
  5. Reprendre le problème avec deux couloirs de même largeur $1$ m.
indices:
  - |
    Piste générale : $P$ est sur la demi-droite d’origine $O$ dirigée par le vecteur unitaire $(-\cos\theta \,;\, \sin\theta)$, donc $P(-OP\cos\theta \,;\, OP\sin\theta)$ ; son ordonnée vaut $1$. Pour dériver $\dfrac{1}{\sin\theta}$, utilise la formule de la dérivée de $\dfrac{1}{v}$.
  - |
    Plus précis : $\psi'(\theta) = \sqrt{3}\cos\theta + \sin\theta$ est positif sur $\interoo{0}{\frac{\pi}{2}}$, et $\psi\left(\dfrac{\pi}{6}\right) = 0$. La fonction cube étant strictement croissante, $A^3 - B^3$ a le même signe que $A - B$.
correction: |
  > **1. Démarche.** On écrit les coordonnées de $P$ et $Q$ à l’aide de la direction de la droite, puis on exprime que $P$ est sur le mur $y = 1$ et $Q$ sur le mur $x = 3\sqrt{3}$.

  **Étape 1 : coordonnées de $P$ et de $Q$.** La droite fait un angle $\theta$ avec l’horizontale : le point $P$, en haut à gauche, s’écrit $P(-OP\cos\theta \,;\, OP\sin\theta)$ et le point $Q$, en bas à droite, s’écrit $Q(OQ\cos\theta \,;\, -OQ\sin\theta)$.

  **Étape 2 : longueurs $OP$ et $OQ$.**

  - $P$ est sur la droite $y = 1$ : $OP\sin\theta = 1$, donc $OP = \dfrac{1}{\sin\theta}$ (on a $\sin\theta > 0$).
  - $Q$ est sur la droite $x = 3\sqrt{3}$ : $OQ\cos\theta = 3\sqrt{3}$, donc $OQ = \dfrac{3\sqrt{3}}{\cos\theta}$ (on a $\cos\theta > 0$).

  **Conclusion.** Comme $O$ est sur le segment $[PQ]$, $L(\theta) = OP + OQ = \dfrac{1}{\sin\theta} + \dfrac{3\sqrt{3}}{\cos\theta}$.

  > **2. Démarche.** On dérive avec $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$, puis on réduit au même dénominateur $\sin^2\theta\cos^2\theta$.

  $$
  \begin{aligned}
  L'(\theta) &= -\frac{\cos\theta}{\sin^2\theta} + 3\sqrt{3} \times \frac{\sin\theta}{\cos^2\theta} \\
  &= \frac{-\cos^3\theta + 3\sqrt{3}\sin^3\theta}{\sin^2\theta\cos^2\theta}.
  \end{aligned}
  $$

  > **3.a. Démarche.** On dérive $\psi$ : sur $\interoo{0}{\frac{\pi}{2}}$, le cosinus et le sinus sont positifs, donc $\psi$ est croissante. Elle s’annule en $\dfrac{\pi}{6}$.

  $\psi'(\theta) = \sqrt{3}\cos\theta + \sin\theta > 0$ sur $\interoo{0}{\frac{\pi}{2}}$ : $\psi$ est strictement croissante. Et $\psi\left(\dfrac{\pi}{6}\right) = \sqrt{3} \times \dfrac{1}{2} - \dfrac{\sqrt{3}}{2} = 0$.

  Donc $\psi(\theta) < 0$ sur $\interoo{0}{\frac{\pi}{6}}$ et $\psi(\theta) > 0$ sur $\interoo{\frac{\pi}{6}}{\frac{\pi}{2}}$.

  > **3.b. Démarche.** Le dénominateur de $L'(\theta)$ est positif. Pour le numérateur, on compare $A^3$ et $B^3$ avec $A = \sqrt{3}\sin\theta$ et $B = \cos\theta$.

  **Étape 1 : écrire le numérateur comme une différence de cubes.** On a $\left(\sqrt{3}\right)^3 = 3\sqrt{3}$, donc

  $$
  \begin{aligned}
  3\sqrt{3}\sin^3\theta - \cos^3\theta &= \left(\sqrt{3}\sin\theta\right)^3 - \left(\cos\theta\right)^3 \\
  &= A^3 - B^3.
  \end{aligned}
  $$

  **Étape 2 : signe de $A^3 - B^3$.** La fonction cube est strictement croissante, donc $A^3 > B^3 \iff A > B$ et $A^3 = B^3 \iff A = B$. Ainsi $A^3 - B^3$ a le même signe que

  $$
  A - B = \sqrt{3}\sin\theta - \cos\theta = \psi(\theta).
  $$

  **Conclusion.** Comme $\sin^2\theta\cos^2\theta > 0$, $L'(\theta)$ a le même signe que $\psi(\theta)$.

  > **4. Démarche.** On reporte le signe trouvé en 3, puis on calcule le minimum $L\left(\dfrac{\pi}{6}\right)$ avec les valeurs remarquables.

  **Étape 1 : tableau de variations.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  \theta & 0 & & \dfrac{\pi}{6} & & \dfrac{\pi}{2} \\
  \hline
  L'(\theta) & & - & 0 & + & \\
  \hline
  L & & \searrow & & \nearrow & \\
   & & & 8 & & \\
  \hline
  \end{array}
  $$

  **Étape 2 : minimum.**

  $$
  \begin{aligned}
  L\left(\frac{\pi}{6}\right) &= \frac{1}{\frac{1}{2}} + \frac{3\sqrt{3}}{\frac{\sqrt{3}}{2}} \\
  &= 2 + 6 \\
  &= 8.
  \end{aligned}
  $$

  **Conclusion.** La plus petite des longueurs $L(\theta)$ vaut $8$ m : on peut faire passer une barre de longueur au plus $8$ m. Au moment le plus délicat, la barre fait un angle de $\dfrac{\pi}{6}$, soit $30^\circ$, avec l’horizontale.

  > **5. Démarche.** Même méthode avec $L(\theta) = \dfrac{1}{\sin\theta} + \dfrac{1}{\cos\theta}$ : le signe de la dérivée est celui de $\sin\theta - \cos\theta$.

  **Étape 1 : dérivée.**

  $$
  L'(\theta) = \frac{\sin^3\theta - \cos^3\theta}{\sin^2\theta\cos^2\theta}.
  $$

  Comme à la question 3.b, elle a le signe de $\sin\theta - \cos\theta$.

  **Étape 2 : signe de $\sin\theta - \cos\theta$.** La fonction $\theta \mapsto \sin\theta - \cos\theta$ a pour dérivée $\cos\theta + \sin\theta$, qui est strictement positive sur $\interoo{0}{\frac{\pi}{2}}$. Elle est donc strictement croissante, et elle s’annule en $\dfrac{\pi}{4}$ : elle est négative avant, positive après.

  **Étape 3 : minimum de $L$.** $L$ est décroissante sur $\interof{0}{\frac{\pi}{4}}$, puis croissante sur $\interfo{\frac{\pi}{4}}{\frac{\pi}{2}}$. Son minimum est

  $$
  \begin{aligned}
  L\left(\frac{\pi}{4}\right) &= \frac{1}{\sin\frac{\pi}{4}} + \frac{1}{\cos\frac{\pi}{4}} \\
  &= 2 \times \frac{2}{\sqrt{2}} \\
  &= \frac{4}{\sqrt{2}} \\
  &= 2\sqrt{2} \approx 2{,}83.
  \end{aligned}
  $$

  **Conclusion.** Avec deux couloirs de $1$ m, on ne peut faire passer qu’une barre d’environ $2{,}83$ m. Le moment critique est à $45^\circ$, ce qui était prévisible par symétrie.

  **À retenir.** Pour étudier le signe d’une différence de cubes $A^3 - B^3$, on utilise la stricte croissance de la fonction cube : elle a le même signe que $A - B$. Et quand le signe d’une expression trigonométrique n’est pas évident, on peut étudier ses variations : une fonction croissante qui s’annule en un point est négative avant et positive après.
---
