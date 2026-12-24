---
titre: Puissances et racines
type: application
notion: Puissances et racines
difficulte: Facile
ordre: 4

enonce: |
  Simplifier.

  1. $2^5 \times 2^{-3}$
  2. $\dfrac{\left(3^2\right)^3}{3^4}$
  3. $\sqrt{50}$
  4. $\sqrt{12} + \sqrt{27}$
  5. $\left(2\sqrt{3}\right)^2$
  6. $10^{-3} \times 10^5$

indices:
  - |
    Piste générale : $a^m \times a^n = a^{m+n}$ et $\left(a^m\right)^n = a^{mn}$.
  - |
    Plus précis : pour les racines, cherche le plus grand carré parfait qui divise le nombre : $50 = 25 \times 2$, $12 = 4 \times 3$, $27 = 9 \times 3$.

correction: |
  > **1. Démarche.** On multiplie deux puissances du même nombre : on **additionne** les exposants, avec $a^m \times a^n = a^{m + n}$.

  $$
  2^5 \times 2^{-3} = 2^{5 + (-3)} = 2^2 = 4.
  $$

  > **2. Démarche.** Il y a deux règles à enchaîner : une puissance de puissance, $\left(a^m\right)^n = a^{m \times n}$, puis un quotient, $\dfrac{a^m}{a^n} = a^{m - n}$.

  $$
  \frac{\left(3^2\right)^3}{3^4} = \frac{3^{2 \times 3}}{3^4} = \frac{3^6}{3^4} = 3^{6 - 4} = 3^2 = 9.
  $$

  > **3. Démarche.** On cherche le plus grand **carré parfait** ($4$, $9$, $16$, $25$, $36$…) qui divise $50$, puis on utilise $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$.

  $25$ divise $50$, car $50 = 25 \times 2$. Donc

  $$
  \begin{aligned}
  \sqrt{50} &= \sqrt{25 \times 2} \\
  &= \sqrt{25} \times \sqrt{2} \\
  &= 5\sqrt{2}.
  \end{aligned}
  $$

  > **4. Démarche.** On ne peut pas additionner directement $\sqrt{12}$ et $\sqrt{27}$ : en général, $\sqrt{a} + \sqrt{b} \neq \sqrt{a + b}$. On simplifie chaque racine pour faire apparaître la même, ici $\sqrt{3}$.

  - $\sqrt{12} = \sqrt{4 \times 3} = \sqrt{4} \times \sqrt{3} = 2\sqrt{3}$ ;
  - $\sqrt{27} = \sqrt{9 \times 3} = \sqrt{9} \times \sqrt{3} = 3\sqrt{3}$.

  On peut maintenant additionner, comme pour $2x + 3x = 5x$ :

  $$
  \sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}.
  $$

  > **5. Démarche.** Le carré d’un produit est le produit des carrés : $(ab)^2 = a^2 b^2$. De plus, $\left(\sqrt{3}\right)^2 = 3$.

  $$
  \begin{aligned}
  \left(2\sqrt{3}\right)^2 &= 2^2 \times \left(\sqrt{3}\right)^2 \\
  &= 4 \times 3 \\
  &= 12.
  \end{aligned}
  $$

  > **6. Démarche.** C’est la même règle qu’à la question 1, avec des puissances de $10$.

  $$
  10^{-3} \times 10^5 = 10^{-3 + 5} = 10^2 = 100.
  $$

  **Conclusion.** Les résultats sont, dans l’ordre : $4$ ; $9$ ; $5\sqrt{2}$ ; $5\sqrt{3}$ ; $12$ ; $100$.

  **À retenir.** Produit de puissances : on additionne les exposants. Quotient : on les soustrait. Puissance de puissance : on les multiplie. Pour une racine carrée, on cherche le plus grand carré parfait qui divise le nombre.
---
