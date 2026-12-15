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

  $\mathrm{i}^3 = \mathrm{i}^2 \times \mathrm{i} = -\mathrm{i}$ et $\mathrm{i}^4 = \left(\mathrm{i}^2\right)^2 = (-1)^2 = 1$.

  $10 = 4 \times 2 + 2$, donc $\mathrm{i}^{10} = \left(\mathrm{i}^4\right)^2 \times \mathrm{i}^2 = -1$.

  > **2. Démarche.** On divise l’exposant par $4$ : seul le reste compte. Pour $(-\mathrm{i})^5$, on sépare le signe : $(-\mathrm{i})^5 = (-1)^5 \mathrm{i}^5$.

  $2027 = 4 \times 506 + 3$, donc $\mathrm{i}^{2027} = \left(\mathrm{i}^4\right)^{506} \times \mathrm{i}^3 = -\mathrm{i}$.

  $(-\mathrm{i})^5 = (-1)^5 \times \mathrm{i}^5 = -\mathrm{i}^4 \times \mathrm{i} = -\mathrm{i}$.

  > **3. Démarche.** On développe le carré, puis on remarque que $8 = 2 \times 4$ : $(1 - \mathrm{i})^8 = \left((1 - \mathrm{i})^2\right)^4$.

  $(1 - \mathrm{i})^2 = 1 - 2\mathrm{i} + \mathrm{i}^2 = -2\mathrm{i}$.

  $(1 - \mathrm{i})^8 = (-2\mathrm{i})^4 = (-2)^4 \times \mathrm{i}^4 = 16 \times 1 = 16$.

  > **4. Démarche.** $S$ est la somme des $2027$ premiers termes de la suite géométrique de premier terme $1$ et de raison $\mathrm{i} \neq 1$. La formule de Première reste vraie dans $\C$, car sa démonstration n’utilise que des règles de calcul valables dans $\C$.

  $$
  S = \frac{1 - \mathrm{i}^{2027}}{1 - \mathrm{i}} = \frac{1 - (-\mathrm{i})}{1 - \mathrm{i}} = \frac{1 + \mathrm{i}}{1 - \mathrm{i}}.
  $$

  On multiplie en haut et en bas par le conjugué $1 + \mathrm{i}$ du dénominateur :

  $$
  S = \frac{(1 + \mathrm{i})^2}{(1 - \mathrm{i})(1 + \mathrm{i})} = \frac{2\mathrm{i}}{2} = \mathrm{i}.
  $$

  Conclusion : $S = \mathrm{i}$.

  **À retenir.** Les puissances de $\mathrm{i}$ forment un cycle de longueur $4$ : $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$. Pour calculer $\mathrm{i}^n$, on cherche le reste de $n$ dans la division par $4$. Les formules sur les suites géométriques restent valables avec une raison complexe.
---
