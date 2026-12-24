---
titre: La droite d’Euler et le cercle des neuf points
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
ordre: 3
enonce: |
  Soit $ABC$ un triangle non aplati, et $\Gamma$ son cercle circonscrit, de centre $O$ et de rayon $R$. On choisit un repère orthonormé direct d’origine $O$ : les affixes $a$, $b$, $c$ de $A$, $B$, $C$ vérifient donc $|a| = |b| = |c| = R$.

  **Partie A. L’orthocentre**

  1. Montrer que, pour tout nombre complexe $z$ de module $R$, $\overline{z} = \dfrac{R^2}{z}$.
  2. Soit $b$ et $c$ deux nombres complexes distincts de module $R$. Montrer que le nombre $\dfrac{b + c}{b - c}$ est imaginaire pur.
  3. On note $H$ le point d’affixe $h = a + b + c$. En déduire que, si $H \neq A$, les droites $(AH)$ et $(BC)$ sont perpendiculaires.
  4. Montrer que $H$ est l’**orthocentre** de $ABC$, c’est-à-dire le point de concours de ses trois hauteurs.

  **Partie B. La droite d’Euler**

  5. Soit $G$ le centre de gravité de $ABC$. Montrer que $\overrightarrow{OH} = 3\,\overrightarrow{OG}$. Que peut-on en déduire pour les points $O$, $G$, $H$ ?

  **Partie C. Le cercle des neuf points**

  On note $\Omega$ le point d’affixe $\omega = \dfrac{a + b + c}{2}$.

  6. Montrer que $\Omega$ est le milieu de $[OH]$.
  7. Soit $A_1$ le milieu de $[BC]$ et $A_2$ le milieu de $[AH]$. Montrer que $\Omega A_1 = \Omega A_2 = \dfrac{R}{2}$, et que $\Omega$ est le milieu de $[A_1A_2]$.
  8. En déduire six points du triangle situés sur le cercle de centre $\Omega$ et de rayon $\dfrac{R}{2}$. (On admet que les trois pieds des hauteurs sont aussi sur ce cercle : c’est le **cercle des neuf points**.)

  **Partie D. Un exemple**

  9. On prend $a = 5$, $b = 3 + 4\mathrm{i}$ et $c = -4 - 3\mathrm{i}$. Vérifier que $|a| = |b| = |c|$, calculer $h$ et vérifier par le calcul que $(AH) \perp (BC)$.
indices:
  - |
    Piste générale : $z\overline{z} = |z|^2$. Un nombre $Z$ est imaginaire pur si et seulement si $\overline{Z} = -Z$. Deux droites $(MN)$ et $(PQ)$ sont perpendiculaires si et seulement si $\dfrac{z_N - z_M}{z_Q - z_P}$ est imaginaire pur non nul.
  - |
    Plus précis : $\overline{\left(\dfrac{b + c}{b - c}\right)} = \dfrac{\frac{R^2}{b} + \frac{R^2}{c}}{\frac{R^2}{b} - \frac{R^2}{c}}$ ; multiplie en haut et en bas par $\dfrac{bc}{R^2}$. Pour la question 3, $h - a = b + c$. Pour la question 7, $\omega - \dfrac{b + c}{2} = \dfrac{a}{2}$.
correction: |
  > **1. Démarche.** On part de $z\overline{z} = |z|^2 = R^2$, avec $z \neq 0$ car $R > 0$.

  $z\overline{z} = |z|^2 = R^2$, et $z \neq 0$, donc $\overline{z} = \dfrac{R^2}{z}$.

  > **2. Démarche.** On montre que le conjugué de $Z = \dfrac{b + c}{b - c}$ vaut $-Z$, en remplaçant $\overline{b}$ et $\overline{c}$ grâce à la question 1.

  $Z$ est défini car $b \neq c$. Et

  $$
  \begin{aligned}
  \overline{Z} &= \frac{\overline{b} + \overline{c}}{\overline{b} - \overline{c}} \\
  &= \frac{\frac{R^2}{b} + \frac{R^2}{c}}{\frac{R^2}{b} - \frac{R^2}{c}} \\
  &= \frac{c + b}{c - b} \\
  &= -Z,
  \end{aligned}
  $$

  en multipliant le numérateur et le dénominateur par $\dfrac{bc}{R^2}$. Donc $Z$ est imaginaire pur.

  > **3. Démarche.** On écrit le quotient $\dfrac{h - a}{c - b}$ et on reconnaît (au signe près) le nombre de la question 2.

  $h - a = b + c$, donc $\dfrac{h - a}{c - b} = -\dfrac{b + c}{b - c}$, qui est imaginaire pur. Si $H \neq A$, il est non nul : les vecteurs $\overrightarrow{AH}$ et $\overrightarrow{BC}$ sont orthogonaux, et $(AH) \perp (BC)$.

  > **4. Démarche.** Le même calcul, en échangeant les rôles des sommets, donne les deux autres hauteurs ; il reste le cas où $H$ est un sommet.

  Le rôle de $a$, $b$, $c$ dans $h = a + b + c$ est symétrique. De même que pour la question 3 :

  - si $H \neq A$, $(AH) \perp (BC)$, donc $H$ est sur la hauteur issue de $A$ ; si $H = A$, c’est évident ;
  - de même, $H$ est sur la hauteur issue de $B$ et sur celle issue de $C$.

  $H$ est sur les trois hauteurs : c’est l’orthocentre de $ABC$.

  > **5. Démarche.** L’affixe de $G$ est la moyenne des affixes des sommets ; on compare à $h$.

  $g = \dfrac{a + b + c}{3}$, donc $h = 3g$, c’est-à-dire $\overrightarrow{OH} = 3\,\overrightarrow{OG}$ (l’origine est $O$).

  Les vecteurs $\overrightarrow{OH}$ et $\overrightarrow{OG}$ sont colinéaires : les points $O$, $G$, $H$ sont alignés. Lorsqu’ils ne sont pas confondus, la droite qui les contient est la **droite d’Euler** du triangle. (Ils sont confondus si et seulement si $a + b + c = 0$, ce qui est le cas du triangle équilatéral.)

  > **6. Démarche.** L’affixe du milieu de $[OH]$ est $\dfrac{0 + h}{2}$.

  Le milieu de $[OH]$ a pour affixe $\dfrac{0 + h}{2} = \dfrac{a + b + c}{2} = \omega$ : c’est $\Omega$.

  > **7. Démarche.** On calcule $\omega - z_{A_1}$ et $\omega - z_{A_2}$ ; leurs modules donnent les distances, et leur somme nulle donne le milieu.

  **Étape 1 : affixes.** $A_1$ est le milieu de $[BC]$ et $A_2$ celui de $[AH]$, avec $h = a + b + c$ :

  $$
  z_{A_1} = \frac{b + c}{2}
  $$

  et

  $$
  \begin{aligned}
  z_{A_2} &= \frac{a + h}{2} \\
  &= \frac{2a + b + c}{2}.
  \end{aligned}
  $$

  **Étape 2 : distances à $\Omega$.** Avec $\omega = \dfrac{a + b + c}{2}$ :

  $$
  z_{A_1} - \omega = -\frac{a}{2}
  \qquad\text{et}\qquad
  z_{A_2} - \omega = \frac{a}{2}.
  $$

  Comme $|a| = OA = R$ :

  $$
  \begin{aligned}
  \Omega A_1 &= \Omega A_2 \\
  &= \frac{|a|}{2} \\
  &= \frac{R}{2}.
  \end{aligned}
  $$

  **Étape 3 : milieu.** Les deux différences de l’étape 2 sont opposées, donc $z_{A_1} + z_{A_2} = 2\omega$, c’est-à-dire $\dfrac{z_{A_1} + z_{A_2}}{2} = \omega$.

  **Conclusion.** $\Omega A_1 = \Omega A_2 = \dfrac{R}{2}$, et $\Omega$ est le milieu de $[A_1A_2]$.

  > **8. Démarche.** Le calcul de la question 7 ne dépend pas du sommet choisi : on l’applique aux trois sommets.

  **Étape 1 : appliquer la question 7 aux autres sommets.** Le calcul est le même si l’on échange les rôles de $a$, $b$ et $c$. On note $B_1$ et $C_1$ les milieux de $[CA]$ et $[AB]$, et $B_2$ et $C_2$ les milieux de $[BH]$ et $[CH]$. Alors

  $$
  \begin{aligned}
  \Omega B_1 &= \Omega B_2 \\
  &= \Omega C_1 \\
  &= \Omega C_2 \\
  &= \frac{R}{2}.
  \end{aligned}
  $$

  **Conclusion.** Six points sont sur le cercle de centre $\Omega$ et de rayon $\dfrac{R}{2}$ :

  - $A_1$, $B_1$, $C_1$, les milieux des côtés ;
  - $A_2$, $B_2$, $C_2$, les milieux des segments qui joignent l’orthocentre aux sommets.

  > **9. Démarche.** On calcule les modules, puis $h$, puis le quotient $\dfrac{h - a}{c - b}$.

  **Étape 1 : cercle circonscrit et orthocentre.** $|a| = 5$, $|b| = \sqrt{9 + 16} = 5$ et $|c| = \sqrt{16 + 9} = 5$ : $A$, $B$, $C$ sont sur le cercle de centre $O$ et de rayon $5$. Et $h = 5 + 3 + 4\mathrm{i} - 4 - 3\mathrm{i} = 4 + \mathrm{i}$.

  **Étape 2 : le quotient.** $h - a = -1 + \mathrm{i}$ et $c - b = -7 - 7\mathrm{i}$, donc

  $$
  \begin{aligned}
  \frac{h - a}{c - b} &= \frac{-1 + \mathrm{i}}{-7(1 + \mathrm{i})} \\
  &= \frac{(-1 + \mathrm{i})(1 - \mathrm{i})}{-7 \times 2} \\
  &= \frac{2\mathrm{i}}{-14} \\
  &= -\frac{\mathrm{i}}{7}.
  \end{aligned}
  $$

  **Conclusion.** Ce nombre est imaginaire pur non nul : $(AH) \perp (BC)$.

  **À retenir.** Quand des points sont sur un cercle de centre $O$ et de rayon $R$, la relation $\overline{z} = \dfrac{R^2}{z}$ permet de calculer les conjugués, donc de reconnaître des imaginaires purs, c’est-à-dire des orthogonalités.
---
