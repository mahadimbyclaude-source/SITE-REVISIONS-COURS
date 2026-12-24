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

  **Étape 1 : ensemble de définition.** Il faut $x > 0$ **et** $x - 2 > 0$, donc $x > 2$. On travaille sur $\interoo{2}{+\infty}$.

  **Étape 2 : résolution.** Pour $x > 2$ :

  $$
  \begin{aligned}
  & \ln x + \ln(x - 2) = \ln 3 \\
  \iff\ & \ln\big(x(x - 2)\big) = \ln 3 \\
  \iff\ & x(x - 2) = 3 \\
  \iff\ & x^2 - 2x - 3 = 0.
  \end{aligned}
  $$

  $\Delta = (-2)^2 - 4 \times (-3) = 16$, donc les racines sont $\dfrac{2 - 4}{2} = -1$ et $\dfrac{2 + 4}{2} = 3$.

  **Étape 3 : tri.** $-1$ n’est pas dans $\interoo{2}{+\infty}$ : on le rejette. $3$ convient.

  **Conclusion.** L’unique solution est $3$.

  > **2. Démarche.** Même méthode : ensemble de définition, puis une différence de logarithmes devient le logarithme d’un quotient.

  **Étape 1 : ensemble de définition.** Il faut $x + 1 > 0$ et $x > 0$, donc $x > 0$. On travaille sur $\interoo{0}{+\infty}$.

  **Étape 2 : résolution.** Pour $x > 0$ :

  $$
  \begin{aligned}
  & \ln(x + 1) - \ln x = \ln 2 \\
  \iff\ & \ln\left(\frac{x + 1}{x}\right) = \ln 2 \\
  \iff\ & \frac{x + 1}{x} = 2 \\
  \iff\ & x + 1 = 2x \\
  \iff\ & x = 1.
  \end{aligned}
  $$

  **Conclusion.** $1 > 0$, donc l’unique solution est $1$.

  > **3. Démarche.** On transforme $2\ln x$ en $\ln\left(x^2\right)$, ce qui est permis car $x > 0$ sur l’ensemble de définition. On obtient encore une équation du second degré.

  **Étape 1 : ensemble de définition.** Il faut $x > 0$ et $x + 6 > 0$, donc $x > 0$. On travaille sur $\interoo{0}{+\infty}$.

  **Étape 2 : résolution.** Pour $x > 0$ :

  $$
  \begin{aligned}
  & 2\ln x = \ln(x + 6) \\
  \iff\ & \ln\left(x^2\right) = \ln(x + 6) \\
  \iff\ & x^2 = x + 6 \\
  \iff\ & x^2 - x - 6 = 0.
  \end{aligned}
  $$

  $\Delta = (-1)^2 - 4 \times (-6) = 25$, donc les racines sont $\dfrac{1 - 5}{2} = -2$ et $\dfrac{1 + 5}{2} = 3$.

  **Étape 3 : tri.** $-2$ est négatif : on le rejette.

  **Conclusion.** L’unique solution est $3$.

  > **4. Démarche.** L’équation ne contient que $\ln x$, au carré et à la puissance $1$ : c’est un trinôme en $\ln x$. On pose $X = \ln x$, on résout en $X$, puis on revient à $x$ avec l’exponentielle.

  **Étape 1 : ensemble de définition.** Il faut $x > 0$ : on travaille sur $\interoo{0}{+\infty}$.

  **Étape 2 : changement d’inconnue.** On pose $X = \ln x$. L’équation devient $X^2 - 3X + 2 = 0$.

  **Étape 3 : résolution en $X$.** $\Delta = (-3)^2 - 4 \times 2 = 1$, donc $X = \dfrac{3 - 1}{2} = 1$ ou $X = \dfrac{3 + 1}{2} = 2$.

  **Étape 4 : retour à $x$.**

  $$
  \begin{aligned}
  \ln x = 1 &\iff x = \mathrm{e} \\
  \ln x = 2 &\iff x = \mathrm{e}^2
  \end{aligned}
  $$

  **Conclusion.** Les solutions sont $\mathrm{e}$ et $\mathrm{e}^2$, toutes deux strictement positives.

  *Remarque :* $X = \ln x$ peut prendre n’importe quelle valeur réelle, même négative. Ici, on ne rejette donc aucune valeur de $X$ (contrairement au cas $X = \mathrm{e}^x$).

  **À retenir.** Avec des logarithmes, l’ensemble de définition se cherche **avant** de transformer l’équation : les transformations peuvent faire apparaître de fausses solutions (comme $-1$ ou $-2$ ici). On regroupe les logarithmes en un seul, on les supprime, et on trie les solutions à la fin.
---
