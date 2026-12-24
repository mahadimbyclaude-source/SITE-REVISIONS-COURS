---
titre: Évolutions en pourcentage et suites géométriques
type: application
notion: Suites géométriques
difficulte: Facile
ordre: 20

enonce: |
  1. Une ville comptait $20\,000$ habitants en 2025. Chaque année, sa population diminue de $3\,\%$. On note $p_n$ le nombre d’habitants en l’année $2025 + n$, avec $p_0 = 20\,000$.
     1. Justifier que $p_{n+1} = 0,97\,p_n$ pour tout $n \in \N$. Quelle est la nature de la suite $(p_n)$ ?
     2. Exprimer $p_n$ en fonction de $n$, puis estimer la population en 2030 (arrondie à l’unité).
     3. Donner le sens de variation de la suite $(p_n)$.
     4. À l’aide de la calculatrice, déterminer en quelle année la population passera pour la première fois sous $15\,000$ habitants.
  2. Le prix d’un article augmente de $2\,\%$ chaque mois. Un élève affirme : « En un an, le prix aura augmenté de $24\,\%$. » A-t-il raison ?

indices:
  - |
    Diminuer une quantité de $3\,\%$ revient à la multiplier par $1 - \dfrac{3}{100}$. Augmenter de $2\,\%$ revient à multiplier par $1 + \dfrac{2}{100}$.
  - |
    Pour la question 2, chaque mois le prix est multiplié par $1,02$ : sur $12$ mois, il est multiplié par $1,02^{12}$, et non par $1 + 12 \times 0,02$.

correction: |
  > **1.a. Démarche.** Une évolution en pourcentage se traduit par une **multiplication** par un coefficient multiplicateur. Une diminution de $t\,\%$ correspond au coefficient $1 - \dfrac{t}{100}$.

  **Étape 1 : relation.** Chaque année, on retire $3\,\%$ de la population de l’année précédente :

  $$
  \begin{aligned}
  p_{n+1} &= p_n - \frac{3}{100}\,p_n \\
  &= \left(1 - 0{,}03\right)p_n \\
  &= 0{,}97\,p_n.
  \end{aligned}
  $$

  **Étape 2 : nature.** On passe d’un terme au suivant en multipliant toujours par le même nombre, $0{,}97$.

  **Conclusion.** La suite $(p_n)$ est **géométrique**, de raison $q = 0{,}97$ et de premier terme $p_0 = 20\,000$.

  > **1.b. Démarche.** On utilise le terme général d’une suite géométrique, $p_n = p_0 \times q^n$. L’année 2030 correspond à $n = 2030 - 2025 = 5$.

  **Étape 1 : expression.** Pour tout $n \in \N$ :

  $$
  p_n = p_0 \times q^n = 20\,000 \times 0{,}97^n.
  $$

  **Étape 2 : année 2030.** On prend $n = 5$ :

  $$
  p_5 = 20\,000 \times 0{,}97^5 \approx 17\,174{,}7.
  $$

  **Conclusion.** La ville compterait environ $17\,175$ habitants en 2030.

  > **1.c. Démarche.** Pour une suite géométrique, le sens de variation dépend de la raison et du signe du premier terme (tableau du cours).

  La raison vérifie $0 < 0{,}97 < 1$ et le premier terme $20\,000$ est strictement positif.

  **Conclusion.** La suite $(p_n)$ est **strictement décroissante** : la population diminue chaque année, ce qui est cohérent avec l’énoncé.

  *Vérification :* $p_{n+1} - p_n = 0{,}97\,p_n - p_n = -0{,}03\,p_n < 0$, car $p_n > 0$.

  > **1.d. Démarche.** On cherche le premier rang $n$ tel que $p_n < 15\,000$. On calcule les termes à la calculatrice (mode tableau ou suites) et on repère le passage sous le seuil. Comme la suite est décroissante, une fois sous $15\,000$, elle y reste.

  **Étape 1 : recherche à la calculatrice.**

  - $p_9 = 20\,000 \times 0{,}97^9 \approx 15\,204{,}6$, qui est encore supérieur à $15\,000$ ;
  - $p_{10} = 20\,000 \times 0{,}97^{10} \approx 14\,748{,}5$, qui est inférieur à $15\,000$.

  **Étape 2 : premier rang.** La suite est décroissante. Tous les termes d’avant sont donc supérieurs à $p_9$, et tous ceux d’après sont inférieurs à $p_{10}$ : le premier rang qui convient est $n = 10$.

  **Conclusion.** La population passera pour la première fois sous $15\,000$ habitants en $2025 + 10 = 2035$.

  > **2. Démarche.** Des pourcentages successifs ne s’additionnent pas : ils se traduisent par des coefficients qui se **multiplient**. On calcule le coefficient global sur un an, puis on le retraduit en pourcentage.

  **Étape 1 : coefficient mensuel.** Augmenter de $2\,\%$, c’est multiplier par $1 + \dfrac{2}{100} = 1{,}02$. Si $P_0$ est le prix de départ et $P_n$ le prix au bout de $n$ mois, alors $P_{n+1} = 1{,}02\,P_n$ : la suite est géométrique et $P_n = P_0 \times 1{,}02^n$.

  **Étape 2 : coefficient sur un an.** Au bout de $12$ mois :

  $$
  P_{12} = P_0 \times 1{,}02^{12} \approx P_0 \times 1{,}268.
  $$

  **Étape 3 : retour au pourcentage.** $1{,}268 = 1 + \dfrac{26{,}8}{100}$ : le prix a augmenté d’environ $26{,}8\,\%$.

  **Conclusion.** L’élève a tort : la hausse sur un an est d’environ $26{,}8\,\%$, et non de $12 \times 2 = 24\,\%$. Chaque hausse de $2\,\%$ s’applique en effet à un prix qui a déjà augmenté.

  **À retenir.** Une évolution d’un même pourcentage à chaque étape donne une suite géométrique : la raison est le coefficient multiplicateur $1 + \dfrac{t}{100}$ (hausse) ou $1 - \dfrac{t}{100}$ (baisse). Les pourcentages successifs se combinent en multipliant les coefficients.
---
