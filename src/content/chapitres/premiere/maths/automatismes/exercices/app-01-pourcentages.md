---
titre: Pourcentages et coefficients multiplicateurs
type: application
notion: Pourcentages
difficulte: Facile
ordre: 1

enonce: |
  1. Un article coûte $80$ €. Son prix augmente de $15\ \%$. Quel est le nouveau prix ?
  2. Un article coûte $80$ €. Son prix baisse de $30\ \%$. Quel est le nouveau prix ?
  3. Un prix augmente de $25\ \%$ puis baisse de $20\ \%$. Quelle est l’évolution globale ?
  4. Quelle baisse (en pourcentage) annule une hausse de $25\ \%$ ?

indices:
  - |
    Piste générale : une hausse de $t\ \%$ se traduit par la multiplication par $1 + \dfrac{t}{100}$, une baisse par $1 - \dfrac{t}{100}$.
  - |
    Plus précis : pour des évolutions successives, on multiplie les coefficients. L’évolution réciproque correspond à l’inverse du coefficient multiplicateur.

correction: |
  > **1. Démarche.** Augmenter une valeur de $t\ \%$, c’est la multiplier par le coefficient multiplicateur $1 + \dfrac{t}{100}$.

  Pour une hausse de $15\ \%$, le coefficient multiplicateur est $1 + \dfrac{15}{100} = 1{,}15$. Le nouveau prix est

  $$
  80 \times 1{,}15 = 92.
  $$

  **Conclusion.** Le nouveau prix est de $92$ €.

  *Calcul mental :* $10\ \%$ de $80$ font $8$ et $5\ \%$ font $4$, donc l’augmentation est de $12$ €, et $80 + 12 = 92$.

  > **2. Démarche.** Diminuer une valeur de $t\ \%$, c’est la multiplier par $1 - \dfrac{t}{100}$.

  Pour une baisse de $30\ \%$, le coefficient multiplicateur est $1 - \dfrac{30}{100} = 0{,}7$. Le nouveau prix est

  $$
  80 \times 0{,}7 = 56.
  $$

  **Conclusion.** Le nouveau prix est de $56$ €.

  *Calcul mental :* payer $30\ \%$ de moins, c’est payer $70\ \%$ du prix, soit $7$ fois $8$ €.

  > **3. Démarche.** Pour des évolutions successives, on **multiplie** les coefficients multiplicateurs. On n’additionne jamais les pourcentages, car ils ne portent pas sur la même valeur.

  La hausse de $25\ \%$ a pour coefficient $1 + \dfrac{25}{100} = 1{,}25$ et la baisse de $20\ \%$ a pour coefficient $1 - \dfrac{20}{100} = 0{,}8$. Le coefficient global est

  $$
  1{,}25 \times 0{,}8 = 1.
  $$

  **Conclusion.** Le prix est multiplié par $1$ : il revient à sa valeur de départ, et l’évolution globale est de $0\ \%$.

  > **4. Démarche.** Pour annuler une évolution, il faut multiplier par l’**inverse** de son coefficient multiplicateur : on revient ainsi à la valeur de départ.

  La hausse de $25\ \%$ a pour coefficient $1{,}25$. Le coefficient de l’évolution réciproque est

  $$
  \frac{1}{1{,}25} = \frac{100}{125} = \frac{4}{5} = 0{,}8.
  $$

  Comme $0{,}8 = 1 - 0{,}2 = 1 - \dfrac{20}{100}$, il correspond à une baisse de $20\ \%$.

  **Conclusion.** Une baisse de $20\ \%$ annule une hausse de $25\ \%$. C’est cohérent avec la question 3.

  **À retenir.** Tout exercice sur les pourcentages d’évolution commence par le coefficient multiplicateur. Une hausse de $25\ \%$ n’est **pas** annulée par une baisse de $25\ \%$, car cette baisse porte sur un prix plus élevé.
---
