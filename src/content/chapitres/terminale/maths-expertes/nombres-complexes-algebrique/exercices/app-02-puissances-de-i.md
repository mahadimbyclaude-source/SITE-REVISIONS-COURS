---
titre: Les puissances de i
type: application
notion: Forme algébrique et opérations
difficulte: Facile
ordre: 2

enonce: |
  1. Calculer $\mathrm{i}^3$, $\mathrm{i}^4$ et $\mathrm{i}^{10}$.
  2. Calculer $\mathrm{i}^{2027}$ et $(-\mathrm{i})^5$.
  3. Calculer $(1 - \mathrm{i})^2$, puis en déduire $(1 - \mathrm{i})^8$.
  4. On pose $S = 1 + \mathrm{i} + \mathrm{i}^2 + \cdots + \mathrm{i}^{2026}$. En reconnaissant la somme des termes d’une suite géométrique, montrer que $S = \mathrm{i}$.

indices:
  - |
    Comme $\mathrm{i}^4 = 1$, il suffit de connaître le reste de la division de l’exposant par $4$.
  - |
    Pour la question 4, la somme $1 + q + \cdots + q^n$ vaut $\dfrac{1 - q^{n+1}}{1 - q}$ pour $q \neq 1$, y compris quand $q$ est complexe. Ici $q = \mathrm{i}$ et il y a $2027$ termes.

correction: |
  > **1. Démarche.** On part de $\mathrm{i}^2 = -1$ et on multiplie par $\mathrm{i}$ autant de fois que nécessaire, ou on découpe l’exposant à l’aide de $\mathrm{i}^4 = 1$.

  $$
  \begin{aligned}
  \mathrm{i}^3 &= \mathrm{i}^2 \times \mathrm{i} = -\mathrm{i} \\
  \mathrm{i}^4 &= \left(\mathrm{i}^2\right)^2 = (-1)^2 = 1
  \end{aligned}
  $$

  Pour $\mathrm{i}^{10}$, on écrit $10 = 4 \times 2 + 2$ :

  $$
  \begin{aligned}
  \mathrm{i}^{10} &= \left(\mathrm{i}^4\right)^2 \times \mathrm{i}^2 \\
  &= 1^2 \times (-1) \\
  &= -1.
  \end{aligned}
  $$

  > **2. Démarche.** On divise l’exposant par $4$ : seul le reste compte. Pour $(-\mathrm{i})^5$, on sépare le signe : $(-\mathrm{i})^5 = (-1)^5 \mathrm{i}^5$.

  **Premier nombre.** $2027 = 4 \times 506 + 3$ : le reste est $3$.

  $$
  \begin{aligned}
  \mathrm{i}^{2027} &= \left(\mathrm{i}^4\right)^{506} \times \mathrm{i}^3 \\
  &= 1 \times (-\mathrm{i}) \\
  &= -\mathrm{i}.
  \end{aligned}
  $$

  **Deuxième nombre.** $5 = 4 + 1$, donc $\mathrm{i}^5 = \mathrm{i}^4 \times \mathrm{i} = \mathrm{i}$ :

  $$
  (-\mathrm{i})^5 = (-1)^5 \times \mathrm{i}^5 = -\mathrm{i}.
  $$

  > **3. Démarche.** On développe le carré, puis on remarque que $8 = 2 \times 4$ : $(1 - \mathrm{i})^8 = \left((1 - \mathrm{i})^2\right)^4$.

  **Étape 1 : carré.** $(1 - \mathrm{i})^2 = 1 - 2\mathrm{i} + \mathrm{i}^2 = 1 - 2\mathrm{i} - 1 = -2\mathrm{i}$.

  **Étape 2 : puissance $8$.**

  $$
  \begin{aligned}
  (1 - \mathrm{i})^8 &= \left((1 - \mathrm{i})^2\right)^4 \\
  &= (-2\mathrm{i})^4 \\
  &= (-2)^4 \times \mathrm{i}^4 \\
  &= 16.
  \end{aligned}
  $$

  > **4. Démarche.** $S$ est la somme des $2027$ premiers termes de la suite géométrique de premier terme $1$ et de raison $\mathrm{i} \neq 1$. La formule de Première reste vraie dans $\C$, car sa démonstration n’utilise que des règles de calcul valables dans $\C$.

  **Étape 1 : formule de la somme.** De $\mathrm{i}^0$ à $\mathrm{i}^{2026}$, il y a $2027$ termes. La raison est $\mathrm{i} \neq 1$ :

  $$
  \begin{aligned}
  S &= \frac{1 - \mathrm{i}^{2027}}{1 - \mathrm{i}} \\
  &= \frac{1 - (-\mathrm{i})}{1 - \mathrm{i}} \\
  &= \frac{1 + \mathrm{i}}{1 - \mathrm{i}}.
  \end{aligned}
  $$

  On a utilisé $\mathrm{i}^{2027} = -\mathrm{i}$ (question 2).

  **Étape 2 : forme algébrique.** On multiplie le numérateur et le dénominateur par $1 + \mathrm{i}$, conjugué du dénominateur. Comme $(1 + \mathrm{i})^2 = 1 + 2\mathrm{i} - 1 = 2\mathrm{i}$ :

  $$
  \begin{aligned}
  S &= \frac{(1 + \mathrm{i})^2}{(1 - \mathrm{i})(1 + \mathrm{i})} \\
  &= \frac{2\mathrm{i}}{2} \\
  &= \mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** $S = \mathrm{i}$.

  *Vérification :* quatre puissances consécutives de $\mathrm{i}$ ont une somme nulle ($1 + \mathrm{i} - 1 - \mathrm{i} = 0$). Comme $2027 = 4 \times 506 + 3$, il reste les trois derniers termes, égaux à $1 + \mathrm{i} - 1 = \mathrm{i}$.

  **À retenir.** Les puissances de $\mathrm{i}$ forment un cycle de longueur $4$ : $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$. Pour calculer $\mathrm{i}^n$, on cherche le reste de $n$ dans la division par $4$. Les formules sur les suites géométriques restent valables avec une raison complexe.
---
