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

  $P(1) = 1^3 - 3 \times 1^2 + 4 \times 1 - 2 = 1 - 3 + 4 - 2 = 0$.

  **Conclusion.** $1$ est une racine de $P$.

  > **1.b. Démarche.** Comme $P(1) = 0$, le cours garantit que $P(z)$ se factorise par $z - 1$. On développe la forme proposée et on identifie les coefficients.

  **Étape 1 : développement.**

  $$
  \begin{aligned}
  &\ (z - 1)\left(az^2 + bz + c\right) \\
  =&\ az^3 + bz^2 + cz - az^2 - bz - c \\
  =&\ az^3 + (b - a)z^2 + (c - b)z - c.
  \end{aligned}
  $$

  **Étape 2 : identification avec $z^3 - 3z^2 + 4z - 2$.** Il y a une équation par puissance de $z$ :

  $$
  \begin{cases} a = 1 \\ b - a = -3 \\ c - b = 4 \\ -c = -2 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -2 \\ c - b = 4 \\ c = 2 \end{cases}
  $$

  La troisième équation est bien vérifiée : $2 - (-2) = 4$.

  **Conclusion.** $a = 1$, $b = -2$ et $c = 2$ : $P(z) = (z - 1)\left(z^2 - 2z + 2\right)$.

  > **1.c. Démarche.** Un produit est nul si et seulement si l’un des facteurs est nul. Le facteur du second degré se traite avec le discriminant.

  **Étape 1 : produit nul.** $P(z) = 0 \iff z - 1 = 0 \ \text{ou}\ z^2 - 2z + 2 = 0$.

  **Étape 2 : second facteur.** $\Delta = (-2)^2 - 4 \times 1 \times 2 = -4 < 0$ et $\sqrt{-\Delta} = 2$. Les racines sont $\dfrac{2 - 2\mathrm{i}}{2} = 1 - \mathrm{i}$ et $\dfrac{2 + 2\mathrm{i}}{2} = 1 + \mathrm{i}$.

  **Conclusion.** L’équation $P(z) = 0$ a trois solutions : $1$, $1 - \mathrm{i}$ et $1 + \mathrm{i}$.

  > **2. Démarche.** Comme $(-2)^3 = -8$, on a $z^3 + 8 = z^3 - (-2)^3$, que l’on factorise par $z - (-2) = z + 2$.

  **Étape 1 : factorisation.** Avec la formule $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$, pour $a = z$ et $b = -2$ :

  $$
  z^3 + 8 = (z + 2)\left(z^2 - 2z + 4\right).
  $$

  *Vérification :* $z^3 - 2z^2 + 4z + 2z^2 - 4z + 8 = z^3 + 8$.

  **Étape 2 : second facteur.** $\Delta = (-2)^2 - 4 \times 1 \times 4 = -12 < 0$ et $\sqrt{-\Delta} = \sqrt{12} = 2\sqrt{3}$ :

  $$
  \begin{aligned}
  z_1 &= \frac{2 - 2\mathrm{i}\sqrt{3}}{2} = 1 - \mathrm{i}\sqrt{3} \\
  z_2 &= \frac{2 + 2\mathrm{i}\sqrt{3}}{2} = 1 + \mathrm{i}\sqrt{3}
  \end{aligned}
  $$

  **Conclusion.** L’équation $z^3 + 8 = 0$ a trois solutions : $-2$, $1 - \mathrm{i}\sqrt{3}$ et $1 + \mathrm{i}\sqrt{3}$.

  **À retenir.** Une racine $a$ d’un polynôme permet de le factoriser par $z - a$ ; on trouve l’autre facteur par identification des coefficients. Un polynôme de degré $3$ a au plus $3$ racines : quand on en a trouvé trois, la liste est complète.
---
