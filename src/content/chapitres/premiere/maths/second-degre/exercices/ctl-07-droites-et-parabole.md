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

  **Étape 1 : point commun.** Pour $x = 0$, le terme $mx$ disparaît :

  $$
  y = m \times 0 + 2 = 2, \quad \text{quel que soit } m.
  $$

  Toutes les droites $D_m$ passent donc par le point $B(0\,;\,2)$.

  **Étape 2 : $B$ et la parabole.** Sur $\mathcal{P}$, l’ordonnée du point d’abscisse $0$ est $0^2 - 2 \times 0 + 3 = 3$. Or $3 \neq 2$.

  **Conclusion.** Toutes les droites $D_m$ passent par $B(0\,;\,2)$, qui n’appartient pas à $\mathcal{P}$.

  > **2. Démarche.** Un point $M(x\,;\,y)$ est commun aux deux courbes quand ses coordonnées vérifient les deux équations : on résout ce système par substitution, en remplaçant $y$ par $mx + 2$ dans la première équation.

  $$
  \begin{aligned}
  & \begin{cases} y = x^2 - 2x + 3 \\ y = mx + 2 \end{cases} \\
  \iff\ & \begin{cases} y = mx + 2 \\ x^2 - 2x + 3 = mx + 2 \end{cases} \\
  \iff\ & \begin{cases} y = mx + 2 \\ x^2 - 2x - mx + 3 - 2 = 0 \end{cases} \\
  \iff\ & \begin{cases} y = mx + 2 \\ x^2 - (m + 2)x + 1 = 0 \end{cases}
  \end{aligned}
  $$

  À la dernière ligne, on a regroupé les termes en $x$ : $-2x - mx = -(m + 2)x$.

  **Conclusion.** Les abscisses des points d’intersection sont les solutions de l’équation $x^2 - (m + 2)x + 1 = 0$. À chaque solution $x$ correspond un seul point, d’ordonnée $mx + 2$.

  > **3. Démarche.** On applique $\Delta = b^2 - 4ac$ avec $a = 1$, $b = -(m + 2)$ et $c = 1$.

  $$
  \begin{aligned}
  \Delta_m &= \left(-(m + 2)\right)^2 - 4 \times 1 \times 1 \\
  &= (m + 2)^2 - 4 \\
  &= m^2 + 4m + 4 - 4 \\
  &= m^2 + 4m \\
  &= m(m + 4).
  \end{aligned}
  $$

  > **4. Démarche.** Le nombre de points communs est le nombre de solutions de l’équation, donné par le signe de $\Delta_m$. Or $\Delta_m$ est un trinôme en $m$, de racines $-4$ et $0$, de coefficient dominant $1 > 0$ : il est positif à l’extérieur des racines.

  **Étape 1 : signe de $\Delta_m$.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  m & -\infty & & -4 & & 0 & & +\infty \\
  \hline
  \Delta_m & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  **Étape 2 : discussion.**

  - Si $m < -4$ ou $m > 0$, alors $\Delta_m > 0$ : l’équation a deux solutions, donc il y a **deux** points d’intersection.
  - Si $m = -4$ ou $m = 0$, alors $\Delta_m = 0$ : l’équation a une seule solution, donc il y a **un seul** point d’intersection.
  - Si $-4 < m < 0$, alors $\Delta_m < 0$ : l’équation n’a pas de solution réelle, donc il n’y a **aucun** point d’intersection.

  > **5. Démarche.** Pour $m = 0$ et $m = -4$, l’équation a une seule solution $x_0 = -\dfrac{b}{2a} = \dfrac{m + 2}{2}$. On calcule ensuite l’ordonnée avec l’équation de la droite.

  D’après la question 4, $D_m$ est tangente à $\mathcal{P}$ pour $m = 0$ et pour $m = -4$.

  **Étape 1 : $m = 0$.** La droite $D_0$ a pour équation $y = 2$. L’abscisse du point de contact est $x_0 = \dfrac{0 + 2}{2} = 1$, et son ordonnée est $2$ : le point de contact est $(1\,;\,2)$. C’est le sommet de $\mathcal{P}$, où la tangente est horizontale.

  **Étape 2 : $m = -4$.** La droite $D_{-4}$ a pour équation $y = -4x + 2$. L’abscisse du point de contact est

  $$
  x_0 = \frac{-4 + 2}{2} = -1,
  $$

  et son ordonnée est $y = -4 \times (-1) + 2 = 6$ : le point de contact est $(-1\,;\,6)$.

  *Vérification sur $\mathcal{P}$ :* $1^2 - 2 \times 1 + 3 = 2$ et $(-1)^2 - 2 \times (-1) + 3 = 6$.

  **Conclusion.** Les tangentes sont $D_0 : y = 2$, qui touche $\mathcal{P}$ au point $(1\,;\,2)$, et $D_{-4} : y = -4x + 2$, qui la touche au point $(-1\,;\,6)$.

  > **6.a. Démarche.** Pour $m > 0$, l’équation a deux solutions $x_M$ et $x_N$, dont le produit vaut $\dfrac{c}{a}$.

  Pour $m > 0$, $\Delta_m > 0$ : l’équation $x^2 - (m + 2)x + 1 = 0$ a bien deux solutions $x_M$ et $x_N$. Ici $a = 1$ et $c = 1$, donc

  $$
  \begin{aligned}
  x_M \times x_N &= \frac{c}{a} \\
  &= \frac{1}{1} \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** Le produit des abscisses vaut $1$, quelle que soit la valeur de $m > 0$.

  > **6.b. Démarche.** L’abscisse du milieu de $[MN]$ est la moyenne $\dfrac{x_M + x_N}{2}$, et la somme des solutions vaut $-\dfrac{b}{a} = m + 2$.

  **Étape 1 : valeur de $m$.** La somme des solutions est $x_M + x_N = -\dfrac{b}{a} = m + 2$, donc

  $$
  \begin{aligned}
  \frac{x_M + x_N}{2} = 3 &\iff \frac{m + 2}{2} = 3 \\
  &\iff m + 2 = 6 \\
  &\iff m = 4.
  \end{aligned}
  $$

  La valeur $4$ vérifie bien $m > 0$.

  **Étape 2 : équation pour $m = 4$.** Elle s’écrit $x^2 - 6x + 1 = 0$ :

  $$
  \begin{aligned}
  \Delta &= (-6)^2 - 4 \times 1 \times 1 \\
  &= 32,
  \end{aligned}
  $$

  et $\sqrt{32} = \sqrt{16 \times 2} = 4\sqrt{2}$.

  **Étape 3 : abscisses.**

  $$
  x_M = \frac{6 - 4\sqrt{2}}{2} = 3 - 2\sqrt{2}
  $$

  et

  $$
  x_N = \frac{6 + 4\sqrt{2}}{2} = 3 + 2\sqrt{2}.
  $$

  *Vérification :* la somme vaut $6$ et le produit vaut $(3 - 2\sqrt{2})(3 + 2\sqrt{2}) = 9 - 8 = 1$.

  **Conclusion.** Pour $m = 4$, le milieu de $[MN]$ a pour abscisse $3$, et les abscisses de $M$ et de $N$ sont $3 - 2\sqrt{2}$ et $3 + 2\sqrt{2}$.

  **À retenir.** Les points d’intersection de deux courbes s’obtiennent en égalant leurs équations, et leur nombre dépend du signe du discriminant. Avec un paramètre, ce discriminant est souvent lui-même un trinôme dont on étudie le signe. La somme et le produit des racines donnent des informations sans calculer les racines.
---
