---
titre: Une surface courbe faite de droites
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - vecteurs-droites-plans-espace
  - Second degré (Première)
ordre: 2
enonce: |
  L’espace est muni d’un repère $\left(O\,;\,\vec{\imath},\vec{\jmath},\vec{k}\right)$. On note $\mathcal{S}$ l’ensemble des points $M(x\,;\,y\,;\,z)$ tels que $z = xy$. C’est une surface en forme de selle de cheval (un **paraboloïde hyperbolique**) : elle est courbe, et pourtant elle contient beaucoup de droites.

  Pour tout réel $a$, on note $D_a$ la droite de représentation paramétrique $\begin{cases} x = a \\ y = t \\ z = at \end{cases}$ $(t \in \R)$, et pour tout réel $b$, on note $\Delta_b$ la droite $\begin{cases} x = s \\ y = b \\ z = bs \end{cases}$ $(s \in \R)$.

  **Partie A. Deux familles de droites**

  1. Montrer que toutes les droites $D_a$ et $\Delta_b$ sont incluses dans $\mathcal{S}$. Donner un vecteur directeur de chacune.
  2. Montrer que, pour tous réels $a$ et $b$, les droites $D_a$ et $\Delta_b$ sont sécantes, et donner leur point d’intersection.
  3. Soit $a$ et $a'$ deux réels distincts. Montrer que les droites $D_a$ et $D_{a'}$ ne sont ni parallèles ni sécantes : elles ne sont pas coplanaires.
  4. **Une droite qui s’appuie sur trois droites.** Montrer qu’il existe une infinité de droites qui rencontrent chacune des trois droites $D_0$, $D_1$ et $D_2$, alors que ces trois droites sont deux à deux non coplanaires.

  **Partie B. Exactement deux droites par point**

  Soit $P(x_0\,;\,y_0\,;\,x_0y_0)$ un point de $\mathcal{S}$, et $d$ une droite passant par $P$, de vecteur directeur $\vec{w}(\alpha\,;\,\beta\,;\,\gamma)$.

  5. Montrer que $d$ est incluse dans $\mathcal{S}$ si et seulement si, pour tout réel $t$ :
     $$
     \alpha\beta\,t^2 + \left(\alpha y_0 + \beta x_0 - \gamma\right)t = 0.
     $$
  6. En donnant à $t$ les valeurs $1$ et $-1$, en déduire que $d$ est incluse dans $\mathcal{S}$ si et seulement si $\alpha\beta = 0$ et $\gamma = \alpha y_0 + \beta x_0$.
  7. Conclure : par chaque point de $\mathcal{S}$ passent exactement deux droites incluses dans $\mathcal{S}$. Lesquelles ?
  8. **Application.** Déterminer les deux droites incluses dans $\mathcal{S}$ qui passent par le point $P(2\,;\,-3\,;\,-6)$, et en donner une représentation paramétrique.
indices:
  - |
    Piste générale : une droite est incluse dans $\mathcal{S}$ si tous ses points vérifient $z = xy$. Deux droites sont coplanaires si et seulement si elles sont parallèles ou sécantes : pour 3, montre que les vecteurs directeurs ne sont pas colinéaires et que le système d’intersection n’a pas de solution. Pour 4, utilise la question 2.
  - |
    Plus précis : $D_a$ est dirigée par $(0\,;\,1\,;\,a)$ et $\Delta_b$ par $(1\,;\,0\,;\,b)$. Un point de $d$ s’écrit $(x_0 + \alpha t\,;\,y_0 + \beta t\,;\,x_0y_0 + \gamma t)$ ; développe $(x_0 + \alpha t)(y_0 + \beta t)$. En 6, additionne puis soustrais les égalités obtenues pour $t = 1$ et $t = -1$.
correction: |
  > **1. Démarche.** On vérifie que les coordonnées d’un point quelconque de chaque droite satisfont $z = xy$.

  Un point de $D_a$ s’écrit $(a\,;\,t\,;\,at)$, et $at = a \times t = xy$ : il est dans $\mathcal{S}$. Un point de $\Delta_b$ s’écrit $(s\,;\,b\,;\,bs)$, et $bs = s \times b = xy$ : il est dans $\mathcal{S}$.

  $D_a$ est dirigée par $\vec{d_a}(0\,;\,1\,;\,a)$ et $\Delta_b$ par $\vec{\delta_b}(1\,;\,0\,;\,b)$, en lisant les coefficients du paramètre.

  > **2. Démarche.** On cherche $t$ et $s$ tels que les deux représentations donnent le même point.

  $$
  \begin{cases} a = s \\ t = b \\ at = bs \end{cases} \iff \begin{cases} s = a \\ t = b \\ ab = ab. \end{cases}
  $$

  Le système a une unique solution : $D_a$ et $\Delta_b$ sont sécantes au point $(a\,;\,b\,;\,ab)$.

  > **3. Démarche.** Vecteurs directeurs non colinéaires (donc pas parallèles), puis système d’intersection sans solution (donc pas sécantes).

  **Étape 1 : les droites ne sont pas parallèles.** Leurs vecteurs directeurs sont $\vec{d_a}(0\,;\,1\,;\,a)$ et $\vec{d_{a'}}(0\,;\,1\,;\,a')$. Leurs deuxièmes coordonnées sont égales à $1$. S’ils étaient colinéaires, ils seraient donc égaux, et on aurait $a = a'$ : c’est faux.

  **Étape 2 : les droites ne sont pas sécantes.** Un point commun s’écrirait $(a\,;\,t\,;\,at)$ et $(a'\,;\,t'\,;\,a't')$, avec

  $$
  \begin{cases} a = a' \\ t = t' \\ at = a't' \end{cases}
  $$

  La première équation est fausse, donc ce système n’a pas de solution.

  **Conclusion.** Deux droites coplanaires sont parallèles ou sécantes. $D_a$ et $D_{a'}$ ne sont ni l’un ni l’autre : elles ne sont pas coplanaires.

  > **4. Démarche.** Chaque droite $\Delta_b$ rencontre toutes les droites $D_a$ (question 2) : il y en a une pour chaque réel $b$.

  **Étape 1 : les trois droites.** D’après la question 3, $D_0$, $D_1$ et $D_2$ sont deux à deux non coplanaires.

  **Étape 2 : des droites qui les rencontrent toutes.** D’après la question 2, pour tout réel $b$, la droite $\Delta_b$ rencontre :

  - $D_0$ en $(0\,;\,b\,;\,0)$ ;
  - $D_1$ en $(1\,;\,b\,;\,b)$ ;
  - $D_2$ en $(2\,;\,b\,;\,2b)$.

  **Étape 3 : il y en a une infinité.** Si $b \neq b'$, les droites $\Delta_b$ et $\Delta_{b'}$ ne coupent pas $D_0$ au même point : elles sont distinctes.

  **Conclusion.** Il existe une infinité de droites qui rencontrent à la fois $D_0$, $D_1$ et $D_2$. La surface $\mathcal{S}$ est engendrée par une droite qui glisse en s’appuyant sur ces trois droites.

  > **5. Démarche.** On écrit un point quelconque de $d$ et on traduit l’équation $z = xy$, en développant le produit.

  Un point de $d$ s’écrit $M(x_0 + \alpha t\,;\,y_0 + \beta t\,;\,x_0y_0 + \gamma t)$, $t \in \R$. Il est dans $\mathcal{S}$ si et seulement si

  $$
  \begin{aligned}
  x_0y_0 + \gamma t &= (x_0 + \alpha t)(y_0 + \beta t) \\
  &= x_0y_0 + \left(\alpha y_0 + \beta x_0\right)t + \alpha\beta\,t^2,
  \end{aligned}
  $$

  c’est-à-dire $\alpha\beta\,t^2 + \left(\alpha y_0 + \beta x_0 - \gamma\right)t = 0$. La droite $d$ est incluse dans $\mathcal{S}$ si et seulement si cette égalité est vraie pour tout réel $t$.

  > **6. Démarche.** On pose $A = \alpha\beta$ et $B = \alpha y_0 + \beta x_0 - \gamma$ : l’égalité $At^2 + Bt = 0$ pour $t = 1$ et $t = -1$ donne $A + B = 0$ et $A - B = 0$.

  **Étape 1 : choisir deux valeurs de $t$.** Si l’égalité est vraie pour tout $t$, elle l’est pour $t = 1$ et $t = -1$. En additionnant les deux équations ($L_1 \leftarrow L_1 + L_2$) :

  $$
  \begin{aligned}
  & \begin{cases} A + B = 0 \\ A - B = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2A = 0 \\ A - B = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} A = 0 \\ B = 0 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : réciproque.** Réciproquement, si $A = B = 0$, l’égalité est vraie pour tout $t$. Donc $d \subset \mathcal{S}$ si et seulement si $\alpha\beta = 0$ et $\gamma = \alpha y_0 + \beta x_0$.

  > **7. Démarche.** $\alpha\beta = 0$ laisse deux cas ; dans chacun, le vecteur directeur est déterminé à un coefficient près, donc la droite est unique.

  **Étape 1 : les deux cas.**

  - Si $\alpha = 0$ : $\gamma = \beta x_0$ et $\vec{w} = \beta\,(0\,;\,1\,;\,x_0)$, avec $\beta \neq 0$ car $\vec{w} \neq \vec{0}$. La droite passe par $P$ et est dirigée par $(0\,;\,1\,;\,x_0)$ : c’est $D_{x_0}$.
  - Si $\beta = 0$ : $\gamma = \alpha y_0$ et $\vec{w} = \alpha\,(1\,;\,0\,;\,y_0)$, avec $\alpha \neq 0$. C’est la droite passant par $P$ dirigée par $(1\,;\,0\,;\,y_0)$ : c’est $\Delta_{y_0}$.

  **Conclusion.** Ces deux droites sont distinctes, puisque leurs vecteurs directeurs ne sont pas colinéaires. Par chaque point $P$ de $\mathcal{S}$ passent donc exactement deux droites incluses dans $\mathcal{S}$ : $D_{x_0}$ et $\Delta_{y_0}$, l’une de chaque famille.

  > **8. Démarche.** On vérifie que $P$ est sur $\mathcal{S}$, puis on applique la question 7 avec $x_0 = 2$ et $y_0 = -3$.

  $2 \times (-3) = -6$ : $P \in \mathcal{S}$. Les deux droites sont $D_2$ et $\Delta_{-3}$ :

  $$
  D_2 : \begin{cases} x = 2 \\ y = t \\ z = 2t \end{cases} \ (t \in \R)
  $$

  et

  $$
  \Delta_{-3} : \begin{cases} x = s \\ y = -3 \\ z = -3s \end{cases} \ (s \in \R).
  $$

  On retrouve $P$ pour $t = -3$ et pour $s = 2$.

  **À retenir.** Pour savoir si une droite est incluse dans une surface, on remplace les coordonnées d’un point quelconque de la droite, en fonction du paramètre, dans l’équation de la surface : on obtient une égalité qui doit être vraie pour toute valeur du paramètre. Deux droites de l’espace sont coplanaires si et seulement si elles sont parallèles ou sécantes.
---
