---
titre: Factoriser un polynôme de degré 3
type: application
notion: Équations polynomiales
difficulte: Moyen
ordre: 9

enonce: |
  1. On considère $P(z) = z^3 - 3z^2 + 4z - 2$.
     - **a.** Calculer $P(1)$.
     - **b.** Déterminer les réels $a$, $b$, $c$ tels que, pour tout $z \in \C$, $P(z) = (z - 1)\left(az^2 + bz + c\right)$.
     - **c.** Résoudre dans $\C$ l’équation $P(z) = 0$.
  2. Résoudre dans $\C$ l’équation $z^3 + 8 = 0$, en utilisant la racine évidente $-2$.

indices:
  - |
    Développe $(z - 1)\left(az^2 + bz + c\right)$ et identifie les coefficients de $z^3$, $z^2$, $z$ et du terme constant avec ceux de $P(z)$.
  - |
    Pour $z^3 + 8$, écris $z^3 + 8 = z^3 - (-2)^3$ et utilise la factorisation de $z^n - a^n$, ou identifie comme à la question 1.

correction: |
  > **1.a. Démarche.** On remplace $z$ par $1$.

  $P(1) = 1 - 3 + 4 - 2 = 0$ : $1$ est une racine de $P$.

  > **1.b. Démarche.** Comme $P(1) = 0$, le cours garantit que $P(z)$ se factorise par $z - 1$. On développe la forme proposée et on identifie les coefficients.

  $$
  (z - 1)\left(az^2 + bz + c\right) = az^3 + (b - a)z^2 + (c - b)z - c.
  $$

  Par identification avec $z^3 - 3z^2 + 4z - 2$, on obtient un système (une équation par puissance de $z$) :

  $$
  \begin{cases} a = 1 \\ b - a = -3 \\ c - b = 4 \\ -c = -2 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -2 \\ c - b = 4 \\ c = 2 \end{cases}
  $$

  On obtient $a = 1$, $b = -2$, $c = 2$, et la troisième équation est bien vérifiée : $2 - (-2) = 4$.

  Donc $P(z) = (z - 1)\left(z^2 - 2z + 2\right)$.

  > **1.c. Démarche.** Un produit est nul si et seulement si l’un des facteurs est nul. Le facteur du second degré se traite avec le discriminant.

  $z - 1 = 0 \iff z = 1$. Pour $z^2 - 2z + 2$ : $\Delta = 4 - 8 = -4 < 0$, d’où les racines $\dfrac{2 \pm 2\mathrm{i}}{2} = 1 \pm \mathrm{i}$.

  L’équation $P(z) = 0$ a trois solutions : $1$, $1 - \mathrm{i}$ et $1 + \mathrm{i}$.

  > **2. Démarche.** Comme $(-2)^3 = -8$, on a $z^3 + 8 = z^3 - (-2)^3$, que l’on factorise par $z - (-2) = z + 2$.

  $$
  z^3 + 8 = (z + 2)\left(z^2 - 2z + 4\right).
  $$

  On vérifie en développant : $z^3 - 2z^2 + 4z + 2z^2 - 4z + 8 = z^3 + 8$. Pour $z^2 - 2z + 4$, $\Delta = 4 - 16 = -12$ et $\sqrt{12} = 2\sqrt{3}$, d’où les racines $\dfrac{2 \pm 2\mathrm{i}\sqrt{3}}{2} = 1 \pm \mathrm{i}\sqrt{3}$.

  Conclusion : l’équation $z^3 + 8 = 0$ a trois solutions, $-2$, $1 - \mathrm{i}\sqrt{3}$ et $1 + \mathrm{i}\sqrt{3}$.

  **À retenir.** Une racine $a$ d’un polynôme permet de le factoriser par $z - a$ ; on trouve l’autre facteur par identification des coefficients. Un polynôme de degré $3$ a au plus $3$ racines : quand on en a trouvé trois, la liste est complète.
---
