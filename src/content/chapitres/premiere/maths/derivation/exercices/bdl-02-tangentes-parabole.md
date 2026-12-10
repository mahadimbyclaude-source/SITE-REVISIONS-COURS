---
titre: Tangentes à une parabole
type: bordel
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - second-degre
  - derivation
ordre: 2

enonce: |
  On considère la fonction $f$ définie sur $\R$ par $f(x) = -x^2 + 4x - 3$, et sa courbe représentative $\mathcal{C}_f$ dans un repère.

  **Partie A. Le trinôme**

  1. Écrire $f(x)$ sous forme canonique. En déduire les coordonnées du sommet $S$ de la parabole $\mathcal{C}_f$ et le tableau de variations de $f$.
  2. Résoudre l’équation $f(x) = 0$, puis dresser le tableau de signes de $f(x)$.

  **Partie B. Le nombre dérivé en 1**

  3. Soit $h$ un réel non nul.
     1. Montrer que le taux de variation de $f$ entre $1$ et $1 + h$ est égal à $2 - h$.
     2. En déduire que $f$ est dérivable en $1$ et donner $f'(1)$.
  4. Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point $A$ d’abscisse $1$.
  5. Étudier la position relative de $\mathcal{C}_f$ et de $T$.

  **Partie C. D’autres tangentes**

  6. Tangente parallèle à une droite donnée.
     1. Calculer $f'(x)$ à l’aide des formules de dérivation.
     2. Déterminer le point $B$ de $\mathcal{C}_f$ en lequel la tangente $T'$ est parallèle à la droite d’équation $y = -2x + 7$, puis une équation de $T'$.
     3. Montrer que $T$ et $T'$ se coupent en un point de l’axe de symétrie de la parabole.
  7. Le point $E(3\,;\,1)$ n’est pas sur $\mathcal{C}_f$. Déterminer les abscisses des points de $\mathcal{C}_f$ en lesquels la tangente passe par $E$, puis une équation de chacune de ces tangentes.

indices:
  - |
    Forme canonique : factorise par $-1$ et complète le carré. Pour la position relative, étudie le signe de $f(x) - (\text{équation de } T)$. Deux droites sont parallèles quand elles ont le même coefficient directeur.
  - |
    Le taux de variation s’écrit $\dfrac{f(1 + h) - f(1)}{h}$, avec $f(1) = 0$. Pour la position relative, tu dois trouver $-(x - 1)^2$. Question 7 : écris la tangente au point d’abscisse $a$, $y = f'(a)(x - a) + f(a)$, et impose qu’elle passe par $E$ ; tu obtiens l’équation $a^2 - 6a + 8 = 0$.

correction: |
  **Partie A**

  > **1. Démarche.** On factorise par $a = -1$, puis on complète le carré : $x^2 - 4x$ est le début de $(x - 2)^2 = x^2 - 4x + 4$. Le sommet se lit ensuite sur la forme $a(x - \alpha)^2 + \beta$.

  $$
  f(x) = -\left(x^2 - 4x\right) - 3 = -\left[(x - 2)^2 - 4\right] - 3 = -(x - 2)^2 + 1.
  $$

  Le sommet est $S(2\,;\,1)$. Comme $a = -1 < 0$, la parabole est tournée vers le bas :

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
   & & & 1 & & \\
  f & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  > **2. Démarche.** On calcule le discriminant pour trouver les racines, puis on applique la règle : un trinôme est du signe de $a$ à l’extérieur de ses racines.

  $\Delta = 4^2 - 4 \times (-1) \times (-3) = 16 - 12 = 4$, et $\sqrt{4} = 2$ :

  $$
  x_1 = \frac{-4 - 2}{-2} = 3
  \qquad\text{et}\qquad
  x_2 = \frac{-4 + 2}{-2} = 1.
  $$

  Donc $f(x) = -(x - 1)(x - 3)$, et comme $a = -1 < 0$ :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 1 & & 3 & & +\infty \\
  \hline
  f(x) & & - & 0 & + & 0 & - & \\
  \hline
  \end{array}
  $$

  *Vérification :* les racines $1$ et $3$ sont symétriques par rapport à $2$, l’abscisse du sommet.

  **Partie B**

  > **3.a. Démarche.** On calcule $f(1 + h)$ en développant, on retranche $f(1)$, puis on divise par $h$.

  $f(1) = -1 + 4 - 3 = 0$ et

  $$
  f(1 + h) = -(1 + 2h + h^2) + 4 + 4h - 3 = 2h - h^2.
  $$

  Donc, pour $h \neq 0$ :

  $$
  \frac{f(1 + h) - f(1)}{h} = \frac{2h - h^2}{h} = \frac{h(2 - h)}{h} = 2 - h.
  $$

  > **3.b. Démarche.** Le nombre dérivé est la limite du taux de variation quand $h$ tend vers $0$.

  Quand $h$ tend vers $0$, $2 - h$ tend vers $2$. Donc $f$ est dérivable en $1$ et $f'(1) = 2$.

  > **4. Démarche.** On remplace dans $y = f'(a)(x - a) + f(a)$ avec $a = 1$.

  $T : y = 2(x - 1) + 0$, soit $y = 2x - 2$.

  > **5. Démarche.** Étudier la position relative, c’est étudier le **signe de la différence** $f(x) - (2x - 2)$ : positive, la courbe est au-dessus ; négative, elle est en dessous.

  $$
  f(x) - (2x - 2) = -x^2 + 4x - 3 - 2x + 2 = -x^2 + 2x - 1 = -(x - 1)^2.
  $$

  Un carré est positif, donc $-(x - 1)^2 \leq 0$ pour tout réel $x$, avec égalité seulement pour $x = 1$. La courbe $\mathcal{C}_f$ est **en dessous** de sa tangente $T$, et elles n’ont qu’un seul point commun : $A(1\,;\,0)$.

  *Remarque :* on retrouve le fait que l’équation $f(x) = 2x - 2$ a une racine double ($\Delta = 0$).

  **Partie C**

  > **6.a. Démarche.** On dérive terme à terme : $(x^2)' = 2x$, $(x)' = 1$, et la dérivée d’une constante est nulle.

  $f'(x) = -2x + 4$. On retrouve $f'(1) = 2$.

  > **6.b. Démarche.** Deux droites sont parallèles quand elles ont le même coefficient directeur. Le coefficient directeur de la tangente au point d’abscisse $b$ est $f'(b)$ : on résout donc $f'(b) = -2$.

  $-2b + 4 = -2 \iff b = 3$. Comme $f(3) = 0$, le point cherché est $B(3\,;\,0)$, et

  $$
  T' : y = -2(x - 3) + 0 = -2x + 6.
  $$

  > **6.c. Démarche.** On cherche le point d’intersection en résolvant le système formé par les deux équations, puis on compare son abscisse à celle du sommet.

  $2x - 2 = -2x + 6 \iff 4x = 8 \iff x = 2$, et alors $y = 2 \times 2 - 2 = 2$. Les tangentes se coupent en $(2\,;\,2)$.

  L’axe de symétrie de la parabole est la droite d’équation $x = 2$ (abscisse du sommet) : le point $(2\,;\,2)$ est bien sur cet axe. C’est logique, car $A$ et $B$ sont symétriques par rapport à cet axe.

  > **7. Démarche.** L’inconnue est l’abscisse $a$ du point de contact. On écrit l’équation de la tangente en $a$, puis on traduit « elle passe par $E$ » en remplaçant $x$ par $3$ et $y$ par $1$. On obtient une équation du second degré en $a$.

  Avec $f(a) = -a^2 + 4a - 3$ et $f'(a) = -2a + 4$, la tangente au point d’abscisse $a$ a pour équation $y = (-2a + 4)(x - a) - a^2 + 4a - 3$. Elle passe par $E(3\,;\,1)$ si et seulement si :

  $$
  1 = (-2a + 4)(3 - a) - a^2 + 4a - 3.
  $$

  On développe : $(-2a + 4)(3 - a) = -6a + 2a^2 + 12 - 4a = 2a^2 - 10a + 12$, donc l’équation devient

  $$
  1 = a^2 - 6a + 9 \iff a^2 - 6a + 8 = 0.
  $$

  $\Delta = 36 - 32 = 4$, donc $a = \dfrac{6 - 2}{2} = 2$ ou $a = \dfrac{6 + 2}{2} = 4$.

  - En $a = 2$ : $f(2) = 1$ et $f'(2) = 0$, la tangente est horizontale : $y = 1$. Elle passe bien par $E(3\,;\,1)$.
  - En $a = 4$ : $f(4) = -3$ et $f'(4) = -4$, donc $y = -4(x - 4) - 3 = -4x + 13$. *Vérification :* $-4 \times 3 + 13 = 1$.

  Il y a donc deux tangentes à $\mathcal{C}_f$ passant par $E$, aux points d’abscisses $2$ et $4$.

  **À retenir.** Le nombre dérivé $f'(a)$ s’obtient par la **limite du taux de variation** ou par les **formules de dérivation** : il donne le coefficient directeur de la tangente. Les questions sur les tangentes ramènent souvent au second degré : la position relative revient au signe d’un trinôme, et chercher les tangentes passant par un point revient à résoudre une équation du second degré dont l’inconnue est l’abscisse du point de contact.
---
