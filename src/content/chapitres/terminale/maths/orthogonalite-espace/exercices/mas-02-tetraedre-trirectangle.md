---
titre: Le théorème de Pythagore en trois dimensions
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - orthogonalite-espace
  - vecteurs-droites-plans-espace
ordre: 2
enonce: |
  Soit $a$, $b$, $c$ trois réels strictement positifs. Dans un repère orthonormé $\left(O\,;\,\vec{\imath},\vec{\jmath},\vec{k}\right)$, on considère les points $A(a\,;\,0\,;\,0)$, $B(0\,;\,b\,;\,0)$ et $C(0\,;\,0\,;\,c)$. Le tétraèdre $OABC$ est dit **trirectangle** en $O$ : les arêtes $[OA]$, $[OB]$, $[OC]$ sont deux à deux orthogonales. On note $\mathcal{S}$ l’aire du triangle $ABC$, et $h$ la distance du point $O$ au plan $(ABC)$.

  On rappelle que le volume d’un tétraèdre vaut $\dfrac{1}{3} \times \mathcal{B} \times h$, où $\mathcal{B}$ est l’aire d’une face et $h$ la hauteur correspondante.

  **Partie A. La hauteur issue de $O$**

  1. Montrer que le vecteur $\vec{n}\left(\dfrac{1}{a}\,;\,\dfrac{1}{b}\,;\,\dfrac{1}{c}\right)$ est normal au plan $(ABC)$, et que ce plan a pour équation $\dfrac{x}{a} + \dfrac{y}{b} + \dfrac{z}{c} = 1$.
  2. On note $H$ le projeté orthogonal de $O$ sur le plan $(ABC)$. Montrer que $\overrightarrow{OH} = h^2\,\vec{n}$ et que
     $$
     \frac{1}{h^2} = \frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}.
     $$
  3. Montrer que $\overrightarrow{AH} \cdot \overrightarrow{BC} = 0$ et $\overrightarrow{BH} \cdot \overrightarrow{CA} = 0$. Que représente le point $H$ pour le triangle $ABC$ ?

  **Partie B. Un « Pythagore » pour les aires**

  4. En calculant le volume du tétraèdre de deux façons, montrer que $\mathcal{S} = \dfrac{abc}{2h}$.
  5. On note $\mathcal{S}_A$, $\mathcal{S}_B$, $\mathcal{S}_C$ les aires des triangles rectangles $OBC$, $OCA$ et $OAB$. Démontrer le **théorème de de Gua** :
     $$
     \mathcal{S}^2 = \mathcal{S}_A^2 + \mathcal{S}_B^2 + \mathcal{S}_C^2.
     $$
  6. **Application.** On coupe un coin d’un cube de côté $6$ cm par un plan qui passe par les trois points situés à $2$ cm, $3$ cm et $6$ cm du sommet sur les trois arêtes issues de ce sommet. Calculer l’aire de la face coupée et la distance du sommet au plan de coupe.
indices:
  - |
    Piste générale : un vecteur est normal à un plan s’il est orthogonal à deux vecteurs non colinéaires de ce plan, par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$. $\overrightarrow{OH}$ est colinéaire à $\vec{n}$ : écris $\overrightarrow{OH} = k\,\vec{n}$, puis traduis $H \in (ABC)$. La distance de $O$ au plan est $OH$.
  - |
    Plus précis : $k\left(\dfrac{1}{a^2} + \dfrac{1}{b^2} + \dfrac{1}{c^2}\right) = 1$, et $h^2 = OH^2 = k^2\|\vec{n}\|^2 = k$. Pour 4, le volume vaut aussi $\dfrac{1}{3} \times \dfrac{ab}{2} \times c$, en prenant $OAB$ pour base. Pour 5, élève au carré et remplace $\dfrac{1}{h^2}$.
correction: |
  > **1. Démarche.** On vérifie que $\vec{n}$ est orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AC}$, qui ne sont pas colinéaires ; puis on vérifie l’équation sur les trois points.

  **Étape 1 : $\vec{n}$ est normal au plan.** $\overrightarrow{AB}(-a\,;\,b\,;\,0)$ et $\overrightarrow{AC}(-a\,;\,0\,;\,c)$ ne sont pas colinéaires (leurs deuxièmes coordonnées sont $b \neq 0$ et $0$). Et :

  $$
  \vec{n} \cdot \overrightarrow{AB} = -\frac{a}{a} + \frac{b}{b} + 0 = 0,
  $$

  $$
  \vec{n} \cdot \overrightarrow{AC} = -\frac{a}{a} + 0 + \frac{c}{c} = 0.
  $$

  **Étape 2 : équation du plan.** Le vecteur $\vec{n}$ est normal à $(ABC)$, qui a une équation de la forme $\dfrac{x}{a} + \dfrac{y}{b} + \dfrac{z}{c} + d = 0$. $A$ appartient au plan, donc $1 + d = 0$, $d = -1$ : $(ABC) : \dfrac{x}{a} + \dfrac{y}{b} + \dfrac{z}{c} = 1$.

  > **2. Démarche.** $(OH)$ est orthogonale au plan, donc dirigée par $\vec{n}$ ; on écrit $\overrightarrow{OH} = k\,\vec{n}$ et on traduit $H \in (ABC)$. Puis $h = OH$.

  **Étape 1 : coordonnées de $H$.** La droite $(OH)$ est orthogonale au plan $(ABC)$, donc $\overrightarrow{OH}$ est colinéaire à $\vec{n}$ : il existe un réel $k$ tel que $\overrightarrow{OH} = k\,\vec{n}$. Ainsi $H\left(\dfrac{k}{a}\,;\,\dfrac{k}{b}\,;\,\dfrac{k}{c}\right)$.

  **Étape 2 : valeur de $k$.** On écrit que $H$ appartient au plan $(ABC)$ :

  $$
  \begin{aligned}
  \frac{k}{a^2} + \frac{k}{b^2} + \frac{k}{c^2} = 1 &\iff k\,\|\vec{n}\|^2 = 1 \\
  &\iff k = \frac{1}{\|\vec{n}\|^2},
  \end{aligned}
  $$

  avec $\|\vec{n}\|^2 = \dfrac{1}{a^2} + \dfrac{1}{b^2} + \dfrac{1}{c^2}$.

  **Étape 3 : distance $h$.** La distance de $O$ au plan est $h = OH = k\,\|\vec{n}\|$, donc

  $$
  \begin{aligned}
  h^2 &= k^2\,\|\vec{n}\|^2 \\
  &= k \times k\,\|\vec{n}\|^2 \\
  &= k.
  \end{aligned}
  $$

  **Conclusion.** $\overrightarrow{OH} = h^2\,\vec{n}$, et

  $$
  \begin{aligned}
  \frac{1}{h^2} &= \frac{1}{k} \\
  &= \|\vec{n}\|^2 \\
  &= \frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}.
  \end{aligned}
  $$

  *Remarque :* c’est l’analogue, dans l’espace, de la relation $\dfrac{1}{h^2} = \dfrac{1}{a^2} + \dfrac{1}{b^2}$ pour la hauteur d’un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$.

  > **3. Démarche.** Calcul de produits scalaires avec les coordonnées de $H$.

  **Étape 1 : premier produit scalaire.** $\overrightarrow{AH}\left(\dfrac{h^2}{a} - a\,;\,\dfrac{h^2}{b}\,;\,\dfrac{h^2}{c}\right)$ et $\overrightarrow{BC}(0\,;\,-b\,;\,c)$, donc

  $$
  \overrightarrow{AH} \cdot \overrightarrow{BC} = 0 - h^2 + h^2 = 0.
  $$

  **Étape 2 : second produit scalaire.** De même, $\overrightarrow{BH}\left(\dfrac{h^2}{a}\,;\,\dfrac{h^2}{b} - b\,;\,\dfrac{h^2}{c}\right)$ et $\overrightarrow{CA}(a\,;\,0\,;\,-c)$ donnent $\overrightarrow{BH} \cdot \overrightarrow{CA} = h^2 - h^2 = 0$.

  **Conclusion.** $H$ est dans le plan $(ABC)$, et il est sur la hauteur issue de $A$ et sur la hauteur issue de $B$ du triangle $ABC$ : c’est l’**orthocentre** du triangle $ABC$.

  > **4. Démarche.** On prend d’abord $OAB$ pour base (hauteur $OC = c$), puis $ABC$ (hauteur $h$).

  $OAB$ est rectangle en $O$, d’aire $\dfrac{ab}{2}$, et $(OC)$ est orthogonale au plan $(OAB)$ : la hauteur correspondante est $OC = c$. Donc :

  $$
  \begin{aligned}
  V &= \frac{1}{3} \times \frac{ab}{2} \times c \\
  &= \frac{abc}{6}
  \end{aligned}
  $$

  et

  $$
  V = \frac{1}{3} \times \mathcal{S} \times h.
  $$

  D’où $\mathcal{S}\,h = \dfrac{abc}{2}$ et $\mathcal{S} = \dfrac{abc}{2h}$.

  > **5. Démarche.** On élève au carré, on remplace $\dfrac{1}{h^2}$ par la formule de la question 2, et on développe.

  **Étape 1 : calculer $\mathcal{S}^2$.**

  $$
  \begin{aligned}
  \mathcal{S}^2 &= \frac{a^2b^2c^2}{4} \times \frac{1}{h^2} \\
  &= \frac{a^2b^2c^2}{4}\left(\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}\right) \\
  &= \frac{b^2c^2}{4} + \frac{a^2c^2}{4} + \frac{a^2b^2}{4}.
  \end{aligned}
  $$

  **Étape 2 : reconnaître les autres aires.** Or $\mathcal{S}_A = \dfrac{bc}{2}$, $\mathcal{S}_B = \dfrac{ca}{2}$ et $\mathcal{S}_C = \dfrac{ab}{2}$ (triangles rectangles en $O$). Donc $\mathcal{S}^2 = \mathcal{S}_A^2 + \mathcal{S}_B^2 + \mathcal{S}_C^2$ : le carré de l’aire de la face « hypoténuse » est la somme des carrés des aires des trois faces rectangles.

  > **6. Démarche.** Le coin coupé est un tétraèdre trirectangle avec $a = 2$, $b = 3$, $c = 6$ : on applique les questions 2 et 5.

  Le coin coupé est un tétraèdre trirectangle avec $a = 2$, $b = 3$ et $c = 6$.

  **Étape 1 : aires des trois faces rectangles.**

  $$
  \mathcal{S}_A = \frac{3 \times 6}{2} = 9,
  $$

  $$
  \mathcal{S}_B = \frac{6 \times 2}{2} = 6,
  $$

  $$
  \mathcal{S}_C = \frac{2 \times 3}{2} = 3.
  $$

  **Étape 2 : aire de la face $ABC$.** D’après la question 5 :

  $$
  \begin{aligned}
  \mathcal{S}^2 &= 9^2 + 6^2 + 3^2 \\
  &= 81 + 36 + 9 \\
  &= 126,
  \end{aligned}
  $$

  donc $\mathcal{S} = \sqrt{126} = 3\sqrt{14} \approx 11{,}2$ cm².

  **Étape 3 : distance.** D’après la question 2 :

  $$
  \begin{aligned}
  \frac{1}{h^2} &= \frac{1}{4} + \frac{1}{9} + \frac{1}{36} \\
  &= \frac{9 + 4 + 1}{36} \\
  &= \frac{14}{36},
  \end{aligned}
  $$

  donc $h = \dfrac{6}{\sqrt{14}} = \dfrac{3\sqrt{14}}{7} \approx 1{,}60$ cm.

  **Conclusion.** L’aire de la face coupée est $3\sqrt{14} \approx 11{,}2$ cm², et la distance cherchée est $\dfrac{3\sqrt{14}}{7} \approx 1{,}60$ cm.

  *Vérification :* $\dfrac{abc}{2h} = \dfrac{36}{2} \times \dfrac{\sqrt{14}}{6} = 3\sqrt{14}$.

  **À retenir.** La distance d’un point à un plan s’obtient avec le projeté orthogonal : on écrit $\overrightarrow{OH} = k\,\vec{n}$ et on traduit que $H$ est dans le plan. Calculer un même volume de deux façons donne une relation entre une aire et une hauteur.
---
