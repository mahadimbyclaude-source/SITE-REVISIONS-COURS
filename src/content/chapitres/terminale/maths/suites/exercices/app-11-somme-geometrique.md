---
titre: Limite d’une somme de termes géométriques
type: application
notion: Suites géométriques
difficulte: Moyen
ordre: 11

enonce: |
  Pour tout $n \in \N$, on pose :

  $$
  S_n = 1 + \frac{1}{3} + \frac{1}{3^2} + \cdots + \frac{1}{3^n}
  \qquad\text{et}\qquad
  T_n = 1 + 3 + 3^2 + \cdots + 3^n.
  $$

  1. Exprimer $S_n$ en fonction de $n$, puis déterminer la limite de $(S_n)$.
  2. Exprimer $T_n$ en fonction de $n$, puis déterminer la limite de $(T_n)$.

indices:
  - |
    Utilise la formule vue en Première : pour tout réel $q \neq 1$, $1 + q + q^2 + \cdots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.
  - |
    Pour $S_n$, la raison est $q = \dfrac{1}{3}$ et on trouve $S_n = \dfrac{3}{2}\left(1 - \left(\dfrac{1}{3}\right)^{n+1}\right)$.

correction: |
  > **1. Démarche.** On ne peut pas dire « somme de termes qui tendent vers $0$, donc limite nulle », car le **nombre de termes** augmente avec $n$. On calcule d’abord la somme avec la formule des suites géométriques, puis on passe à la limite.

  **Étape 1 : formule.** Les termes sont $\left(\dfrac{1}{3}\right)^0$, $\left(\dfrac{1}{3}\right)^1$, …, $\left(\dfrac{1}{3}\right)^n$ : il y en a $n + 1$, et la raison est $q = \dfrac{1}{3} \neq 1$. Donc

  $$
  S_n = \frac{1 - \left(\frac{1}{3}\right)^{n+1}}{1 - \frac{1}{3}} = \frac{1 - \left(\frac{1}{3}\right)^{n+1}}{\frac{2}{3}}.
  $$

  Diviser par $\dfrac{2}{3}$, c’est multiplier par $\dfrac{3}{2}$ :

  $$
  S_n = \frac{3}{2}\left(1 - \left(\frac{1}{3}\right)^{n+1}\right).
  $$

  **Étape 2 : limite.** $-1 < \dfrac{1}{3} < 1$, donc $\left(\dfrac{1}{3}\right)^{n+1}$ tend vers $0$ et la parenthèse tend vers $1$.

  **Conclusion.** $\lim\limits_{n \to +\infty} S_n = \dfrac{3}{2}$.

  *Vérification :* $1 + \dfrac{1}{3} + \dfrac{1}{9} + \dfrac{1}{27} \approx 1{,}48$, déjà proche de $1{,}5$.

  > **2. Démarche.** Même formule avec $q = 3$. Cette fois, la raison est plus grande que $1$ : on s’attend à une limite infinie.

  **Étape 1 : formule.** Il y a $n + 1$ termes et $q = 3 \neq 1$ :

  $$
  \begin{aligned}
  T_n &= \frac{1 - 3^{n+1}}{1 - 3} \\
  &= \frac{1 - 3^{n+1}}{-2} \\
  &= \frac{3^{n+1} - 1}{2}.
  \end{aligned}
  $$

  **Étape 2 : limite.** $3 > 1$, donc $\lim\limits_{n \to +\infty} 3^{n+1} = +\infty$. On retire $1$, puis on divise par $2 > 0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} T_n = +\infty$.

  **À retenir.** Les règles sur les sommes de limites ne s’appliquent que si le nombre de termes est **fixé**. Une somme de plus en plus longue peut avoir une limite finie, comme $S_n$.
---
