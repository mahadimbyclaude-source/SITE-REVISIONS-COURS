---
titre: Des droites qui coupent une parabole
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - second-degre
  - Équations de droites (Seconde)
ordre: 7
enonce: |
  Dans un repère, on note $\mathcal{P}$ la parabole d’équation $y = x^2 - 2x + 3$ et, pour tout réel $m$, $D_m$ la droite d’équation $y = mx + 2$.

  1. Vérifier que toutes les droites $D_m$ passent par un même point $B$, dont on donnera les coordonnées. Ce point appartient-il à $\mathcal{P}$ ?
  2. Montrer que les abscisses des points d’intersection de $\mathcal{P}$ et de $D_m$ sont les solutions de l’équation $x^2 - (m + 2)x + 1 = 0$.
  3. Montrer que le discriminant de cette équation vaut $\Delta_m = m(m + 4)$.
  4. Discuter, selon les valeurs de $m$, le nombre de points d’intersection de $\mathcal{P}$ et de $D_m$.
  5. Quand $\mathcal{P}$ et $D_m$ n’ont qu’un seul point commun, on dit que $D_m$ est tangente à $\mathcal{P}$. Donner les équations de ces tangentes et les coordonnées des points de contact.
  6. On suppose $m > 0$, et on note $M$ et $N$ les deux points d’intersection de $\mathcal{P}$ et de $D_m$.
     1. Montrer que le produit des abscisses de $M$ et de $N$ ne dépend pas de $m$.
     2. Déterminer $m$ pour que le milieu de $[MN]$ ait pour abscisse $3$, puis calculer les abscisses de $M$ et de $N$.
indices:
  - |
    Un point appartient à $\mathcal{P}$ et à $D_m$ quand ses coordonnées vérifient les deux équations : égale les deux expressions de $y$. Le nombre de points d’intersection est le nombre de solutions de l’équation obtenue, donc il dépend du signe de $\Delta_m$.
  - |
    Question 4 : étudie le signe du trinôme $m(m + 4)$, de racines $-4$ et $0$. Question 6 : utilise la somme $-\dfrac{b}{a}$ et le produit $\dfrac{c}{a}$ des racines, sans les calculer.
correction: |
  > **1. Démarche.** Un point commun à toutes les droites a des coordonnées qui vérifient $y = mx + 2$ quel que soit $m$ : on cherche une abscisse qui fait disparaître $m$.

  Pour $x = 0$, $y = m \times 0 + 2 = 2$ quel que soit $m$ : toutes les droites $D_m$ passent par $B(0\,;\,2)$.

  Comme $0^2 - 2 \times 0 + 3 = 3 \neq 2$, le point $B$ n’appartient pas à $\mathcal{P}$.

  > **2. Démarche.** Un point $M(x\,;\,y)$ est commun aux deux courbes quand ses coordonnées vérifient les deux équations : on résout ce système par substitution, en remplaçant $y$ par $mx + 2$ dans la première équation.

  $$
  \begin{cases} y = x^2 - 2x + 3 \\ y = mx + 2 \end{cases}
  \iff
  \begin{cases} y = mx + 2 \\ x^2 - 2x + 3 = mx + 2 \end{cases}
  \iff
  \begin{cases} y = mx + 2 \\ x^2 - (m + 2)x + 1 = 0 \end{cases}
  $$

  Les abscisses des points d’intersection sont donc les solutions de l’équation $x^2 - (m + 2)x + 1 = 0$.

  > **3. Démarche.** On applique $\Delta = b^2 - 4ac$ avec $a = 1$, $b = -(m + 2)$ et $c = 1$.

  $$
  \Delta_m = (m + 2)^2 - 4 \times 1 \times 1 = m^2 + 4m + 4 - 4 = m^2 + 4m = m(m + 4).
  $$

  > **4. Démarche.** Le nombre de points communs est le nombre de solutions de l’équation, donné par le signe de $\Delta_m$. Or $\Delta_m$ est un trinôme en $m$, de racines $-4$ et $0$, de coefficient dominant $1 > 0$ : il est positif à l’extérieur des racines.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  m & -\infty & & -4 & & 0 & & +\infty \\
  \hline
  \Delta_m & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  - Si $m < -4$ ou $m > 0$ : $\Delta_m > 0$, il y a deux points d’intersection.
  - Si $m = -4$ ou $m = 0$ : $\Delta_m = 0$, il y a un seul point d’intersection.
  - Si $-4 < m < 0$ : $\Delta_m < 0$, il n’y a aucun point d’intersection.

  > **5. Démarche.** Pour $m = 0$ et $m = -4$, l’équation a une seule solution $x_0 = -\dfrac{b}{2a} = \dfrac{m + 2}{2}$. On calcule ensuite l’ordonnée avec l’équation de la droite.

  - Pour $m = 0$ : la tangente est $D_0 : y = 2$. Ici $x_0 = 1$, et le point de contact est $(1\,;\,2)$. C’est le sommet de $\mathcal{P}$ : la tangente au sommet est horizontale.
  - Pour $m = -4$ : la tangente est $D_{-4} : y = -4x + 2$. Ici $x_0 = \dfrac{-4 + 2}{2} = -1$ et $y = -4 \times (-1) + 2 = 6$ : le point de contact est $(-1\,;\,6)$.

  Vérification sur $\mathcal{P}$ : $1 - 2 + 3 = 2$ et $(-1)^2 - 2 \times (-1) + 3 = 6$.

  > **6.a. Démarche.** Pour $m > 0$, l’équation a deux solutions $x_M$ et $x_N$, dont le produit vaut $\dfrac{c}{a}$.

  $x_M \times x_N = \dfrac{c}{a} = \dfrac{1}{1} = 1$, quelle que soit la valeur de $m$.

  > **6.b. Démarche.** L’abscisse du milieu de $[MN]$ est la moyenne $\dfrac{x_M + x_N}{2}$, et la somme des solutions vaut $-\dfrac{b}{a} = m + 2$.

  $$
  \frac{x_M + x_N}{2} = 3 \iff \frac{m + 2}{2} = 3 \iff m = 4,
  $$

  et $m = 4$ vérifie bien $m > 0$. L’équation devient $x^2 - 6x + 1 = 0$ : $\Delta = 36 - 4 = 32$ et $\sqrt{32} = 4\sqrt{2}$, d’où

  $$
  x_M = \frac{6 - 4\sqrt{2}}{2} = 3 - 2\sqrt{2}
  \qquad\text{et}\qquad
  x_N = \frac{6 + 4\sqrt{2}}{2} = 3 + 2\sqrt{2}.
  $$

  Vérification : la somme vaut $6$ et le produit $(3 - 2\sqrt{2})(3 + 2\sqrt{2}) = 9 - 8 = 1$.

  **À retenir.** Les points d’intersection de deux courbes s’obtiennent en égalant leurs équations, et leur nombre dépend du signe du discriminant. Avec un paramètre, ce discriminant est souvent lui-même un trinôme dont on étudie le signe. La somme et le produit des racines donnent des informations sans calculer les racines.
---
