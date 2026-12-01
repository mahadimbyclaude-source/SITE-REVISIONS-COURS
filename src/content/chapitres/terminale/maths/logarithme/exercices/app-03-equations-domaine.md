---
titre: Équations avec un ensemble de définition
type: application
notion: Équations et inéquations
difficulte: Moyen
ordre: 3

enonce: |
  Résoudre les équations suivantes, en commençant par déterminer l’ensemble des réels pour lesquels elles ont un sens.

  1. $\ln x + \ln(x - 2) = \ln 3$
  2. $\ln(x + 1) - \ln x = \ln 2$
  3. $2\ln x = \ln(x + 6)$
  4. $(\ln x)^2 - 3\ln x + 2 = 0$

indices:
  - |
    Chaque logarithme impose une condition : par exemple $\ln(x - 2)$ n’existe que si $x > 2$. Regroupe ensuite les logarithmes en un seul pour obtenir $\ln A = \ln B$, puis $A = B$.
  - |
    Les équations obtenues sont du second degré : n’oublie pas de rejeter les solutions qui ne sont pas dans l’ensemble de définition. Pour la question 4, pose $X = \ln x$.

correction: |
  > **1. Démarche.** Les deux logarithmes doivent exister : on cherche les $x$ pour lesquels $x > 0$ **et** $x - 2 > 0$. Sur cet ensemble, on regroupe la somme en un seul logarithme, puis on supprime les $\ln$.

  L’équation a un sens si $x > 0$ et $x > 2$, c’est-à-dire sur $\interoo{2}{+\infty}$. Pour $x > 2$ :

  $$
  \begin{aligned}
  \ln x + \ln(x - 2) = \ln 3 &\iff \ln\big(x(x - 2)\big) = \ln 3 \\
  &\iff x^2 - 2x = 3 \iff x^2 - 2x - 3 = 0.
  \end{aligned}
  $$

  $\Delta = 4 + 12 = 16$, donc $x = \dfrac{2 - 4}{2} = -1$ ou $x = \dfrac{2 + 4}{2} = 3$. Seul $3$ appartient à $\interoo{2}{+\infty}$. Solution : $3$.

  > **2. Démarche.** Même méthode : ensemble de définition, puis une différence de logarithmes devient le logarithme d’un quotient.

  L’équation a un sens si $x + 1 > 0$ et $x > 0$, c’est-à-dire sur $\interoo{0}{+\infty}$. Pour $x > 0$ :

  $$
  \ln\left(\frac{x + 1}{x}\right) = \ln 2 \iff \frac{x + 1}{x} = 2 \iff x + 1 = 2x \iff x = 1.
  $$

  Comme $1 > 0$, la solution est $1$.

  > **3. Démarche.** On transforme $2\ln x$ en $\ln\left(x^2\right)$, ce qui est permis car $x > 0$ sur l’ensemble de définition. On obtient encore une équation du second degré.

  L’équation a un sens si $x > 0$ et $x + 6 > 0$, c’est-à-dire sur $\interoo{0}{+\infty}$. Pour $x > 0$ :

  $$
  \ln\left(x^2\right) = \ln(x + 6) \iff x^2 = x + 6 \iff x^2 - x - 6 = 0.
  $$

  $\Delta = 1 + 24 = 25$, donc $x = \dfrac{1 - 5}{2} = -2$ ou $x = \dfrac{1 + 5}{2} = 3$. On rejette $-2$, qui est négatif. Solution : $3$.

  > **4. Démarche.** L’équation ne contient que $\ln x$, au carré et à la puissance $1$ : c’est un trinôme en $\ln x$. On pose $X = \ln x$, on résout en $X$, puis on revient à $x$ avec l’exponentielle.

  L’équation a un sens sur $\interoo{0}{+\infty}$. Avec $X = \ln x$, elle devient $X^2 - 3X + 2 = 0$, de racines évidentes $X = 1$ et $X = 2$ (car $1 - 3 + 2 = 0$ et le produit des racines vaut $2$).

  $\ln x = 1 \iff x = \mathrm{e}$ et $\ln x = 2 \iff x = \mathrm{e}^2$. Solutions : $\mathrm{e}$ et $\mathrm{e}^2$.

  **À retenir.** Avec des logarithmes, l’ensemble de définition se cherche **avant** de transformer l’équation : les transformations peuvent faire apparaître de fausses solutions (comme $-1$ ou $-2$ ici). On regroupe les logarithmes en un seul, on les supprime, et on trie les solutions à la fin.
---
