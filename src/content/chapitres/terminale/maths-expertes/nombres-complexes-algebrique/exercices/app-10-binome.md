---
titre: Puissances avec la formule du binôme
type: application
notion: Forme algébrique et opérations
difficulte: Moyen
ordre: 10

enonce: |
  1. Développer $(2 - \mathrm{i})^3$ à l’aide de la formule du binôme de Newton.
  2. Développer $(1 + \mathrm{i})^4$ avec la formule du binôme, puis retrouver le résultat à partir de $(1 + \mathrm{i})^2$.
  3. En déduire $(1 + \mathrm{i})^{10}$ sous forme algébrique.
  4. Calculer $(1 - \mathrm{i})^5$ sous forme algébrique.

indices:
  - |
    $(a + b)^n = \displaystyle\sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$ ; pour $n = 3$, les coefficients sont $1$, $3$, $3$, $1$ et pour $n = 4$, ce sont $1$, $4$, $6$, $4$, $1$.
  - |
    $(1 + \mathrm{i})^2 = 2\mathrm{i}$ : pour une puissance paire, écris $(1 + \mathrm{i})^{2k} = (2\mathrm{i})^k$. Pour la question 4, écris $(1 - \mathrm{i})^5 = \left((1 - \mathrm{i})^2\right)^2 (1 - \mathrm{i})$.

correction: |
  > **1. Démarche.** On applique la formule avec $a = 2$, $b = -\mathrm{i}$ et $n = 3$, puis on simplifie les puissances de $\mathrm{i}$.

  $$
  (2 - \mathrm{i})^3 = 2^3 + 3 \times 2^2 \times (-\mathrm{i}) + 3 \times 2 \times (-\mathrm{i})^2 + (-\mathrm{i})^3 = 8 - 12\mathrm{i} - 6 + \mathrm{i} = 2 - 11\mathrm{i}.
  $$

  On a utilisé $(-\mathrm{i})^2 = \mathrm{i}^2 = -1$ et $(-\mathrm{i})^3 = -\mathrm{i}^3 = \mathrm{i}$.

  > **2. Démarche.** Formule avec $n = 4$ et les coefficients $1$, $4$, $6$, $4$, $1$ ; puis vérification par une autre voie, plus rapide.

  $$
  (1 + \mathrm{i})^4 = 1 + 4\mathrm{i} + 6\mathrm{i}^2 + 4\mathrm{i}^3 + \mathrm{i}^4 = 1 + 4\mathrm{i} - 6 - 4\mathrm{i} + 1 = -4.
  $$

  Autre voie : $(1 + \mathrm{i})^2 = 1 + 2\mathrm{i} + \mathrm{i}^2 = 2\mathrm{i}$, donc $(1 + \mathrm{i})^4 = (2\mathrm{i})^2 = 4\mathrm{i}^2 = -4$.

  > **3. Démarche.** Développer une puissance $10$ avec le binôme serait long. On utilise $(1 + \mathrm{i})^2 = 2\mathrm{i}$.

  $(1 + \mathrm{i})^{10} = \left((1 + \mathrm{i})^2\right)^5 = (2\mathrm{i})^5 = 32\,\mathrm{i}^5 = 32\mathrm{i}$.

  > **4. Démarche.** De même, $(1 - \mathrm{i})^2 = -2\mathrm{i}$, et $5 = 2 \times 2 + 1$.

  $$
  (1 - \mathrm{i})^5 = \left((1 - \mathrm{i})^2\right)^2 (1 - \mathrm{i}) = (-2\mathrm{i})^2 (1 - \mathrm{i}) = -4(1 - \mathrm{i}) = -4 + 4\mathrm{i}.
  $$

  Conclusion : $(2 - \mathrm{i})^3 = 2 - 11\mathrm{i}$, $(1 + \mathrm{i})^4 = -4$, $(1 + \mathrm{i})^{10} = 32\mathrm{i}$ et $(1 - \mathrm{i})^5 = -4 + 4\mathrm{i}$.

  **À retenir.** La formule du binôme est valable dans $\C$. Pour des puissances élevées de $1 \pm \mathrm{i}$, mieux vaut passer par le carré : $(1 + \mathrm{i})^2 = 2\mathrm{i}$ et $(1 - \mathrm{i})^2 = -2\mathrm{i}$. Le chapitre sur la forme exponentielle donnera une méthode encore plus rapide.
---
