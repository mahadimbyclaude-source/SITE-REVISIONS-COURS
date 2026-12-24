---
titre: Série 1 — calcul numérique
type: controle
difficulte: Moyen
duree_estimee: 15
chapitres_mobilises:
  - automatismes
ordre: 1

enonce: |
  Sans calculatrice, répondre à chaque question.

  1. Calculer $\dfrac{3}{4} + \dfrac{5}{6}$.
  2. Calculer $\dfrac{2}{5} \div \dfrac{4}{15}$.
  3. Simplifier $\dfrac{2^7}{2^4}$.
  4. Écrire $\sqrt{72}$ sous la forme $a\sqrt{b}$ avec $b$ entier le plus petit possible.
  5. Calculer $15\ \%$ de $240$.
  6. Un article à $120$ € est soldé à $-30\ \%$. Quel est son prix soldé ?
  7. Une hausse de $20\ \%$ est suivie d’une hausse de $50\ \%$. Quelle est la hausse globale ?
  8. Quelle évolution annule une baisse de $20\ \%$ ?
  9. Écrire $0{,}00045 \times 2\,000\,000$ en notation scientifique.
  10. Calculer $\left(\sqrt{5} + 1\right)\left(\sqrt{5} - 1\right)$.

indices:
  - |
    Piste générale : pour les pourcentages, passe par les coefficients multiplicateurs.
  - |
    Plus précis : pour les racines, cherche le plus grand carré parfait qui divise. Pour la 10, c’est une identité remarquable.

correction: |
  > **1. Démarche.** Pour additionner, on réduit au même dénominateur. Le plus petit multiple commun à $4$ et à $6$ est $12$.

  $$
  \begin{aligned}
  \frac{3}{4} + \frac{5}{6} &= \frac{3 \times 3}{4 \times 3} + \frac{5 \times 2}{6 \times 2} \\
  &= \frac{9}{12} + \frac{10}{12} \\
  &= \frac{19}{12}.
  \end{aligned}
  $$

  > **2. Démarche.** Diviser par une fraction, c’est multiplier par son inverse. On simplifie avant de calculer.

  $$
  \frac{2}{5} \div \frac{4}{15} = \frac{2}{5} \times \frac{15}{4} = \frac{2 \times 3 \times 5}{5 \times 2 \times 2} = \frac{3}{2}.
  $$

  > **3. Démarche.** Pour un quotient de puissances du même nombre, on soustrait les exposants.

  $$
  \frac{2^7}{2^4} = 2^{7 - 4} = 2^3 = 8.
  $$

  > **4. Démarche.** On cherche le plus grand carré parfait qui divise $72$ : c’est $36$, car $72 = 36 \times 2$.

  $$
  \begin{aligned}
  \sqrt{72} &= \sqrt{36 \times 2} \\
  &= \sqrt{36} \times \sqrt{2} \\
  &= 6\sqrt{2}.
  \end{aligned}
  $$

  > **5. Démarche.** Prendre $15\ \%$ d’un nombre, c’est le multiplier par $\dfrac{15}{100}$. De tête, on décompose $15\ \% = 10\ \% + 5\ \%$.

  $10\ \%$ de $240$ font $24$, et $5\ \%$ font la moitié, soit $12$. Donc $15\ \%$ de $240$ font $24 + 12 = 36$.

  > **6. Démarche.** Une baisse de $30\ \%$ correspond au coefficient multiplicateur $1 - 0{,}3 = 0{,}7$.

  $$
  120 \times 0{,}7 = 84.
  $$

  L’article soldé coûte $84$ €.

  > **7. Démarche.** Pour deux évolutions successives, on multiplie les coefficients multiplicateurs, puis on revient au pourcentage.

  $$
  1{,}2 \times 1{,}5 = 1{,}8 = 1 + \frac{80}{100}.
  $$

  La hausse globale est de $80\ \%$, et non de $70\ \%$ : la seconde hausse porte sur un prix déjà augmenté.

  > **8. Démarche.** L’évolution qui annule une baisse a pour coefficient multiplicateur l’inverse de celui de cette baisse.

  Une baisse de $20\ \%$ a pour coefficient $0{,}8$. Son inverse est

  $$
  \frac{1}{0{,}8} = \frac{10}{8} = 1{,}25 = 1 + \frac{25}{100}.
  $$

  C’est une **hausse de $25\ \%$** qui annule une baisse de $20\ \%$.

  > **9. Démarche.** On écrit chaque facteur en notation scientifique, puis on regroupe les nombres d’un côté et les puissances de $10$ de l’autre.

  $0{,}00045 = 4{,}5 \times 10^{-4}$ et $2\,000\,000 = 2 \times 10^6$. Donc

  $$
  \begin{aligned}
  0{,}00045 \times 2\,000\,000 &= (4{,}5 \times 2) \times 10^{-4 + 6} \\
  &= 9 \times 10^2.
  \end{aligned}
  $$

  > **10. Démarche.** On reconnaît l’identité remarquable $(a + b)(a - b) = a^2 - b^2$, avec $a = \sqrt{5}$ et $b = 1$.

  $$
  \begin{aligned}
  \left(\sqrt{5} + 1\right)\left(\sqrt{5} - 1\right) &= \left(\sqrt{5}\right)^2 - 1^2 \\
  &= 5 - 1 \\
  &= 4.
  \end{aligned}
  $$

  **À retenir.** Sans calculatrice, on gagne du temps en simplifiant **avant** de multiplier, en décomposant les pourcentages ($15 = 10 + 5$) et en repérant les identités remarquables. Pour les évolutions, le réflexe est toujours le coefficient multiplicateur.
---
