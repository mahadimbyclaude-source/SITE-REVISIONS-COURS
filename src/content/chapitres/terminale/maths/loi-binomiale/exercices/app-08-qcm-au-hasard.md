---
titre: Répondre au hasard à un QCM
type: application
notion: Loi binomiale
difficulte: Moyen
ordre: 8

enonce: |
  Un QCM comporte $10$ questions. Pour chacune, $4$ réponses sont proposées, dont une seule est juste. Un élève répond entièrement au hasard. On note $X$ le nombre de bonnes réponses.

  1. Quelle est la loi de $X$ ? Calculer $E(X)$.
  2. Calculer la probabilité que l’élève n’ait aucune bonne réponse, puis qu’il ait les $10$ bonnes réponses.
  3. On donne $P(X \leq 4) \approx 0,9219$. Quelle est la probabilité qu’il obtienne au moins $5$ bonnes réponses ?
  4. Le barème attribue $1$ point par bonne réponse et retire $0,5$ point par mauvaise réponse. On note $N$ la note obtenue.
     1. Montrer que $N = 1,5X - 5$.
     2. Calculer l’espérance de $N$. Commenter.
  5. On retire maintenant $c$ points par mauvaise réponse ($c > 0$). Quelle valeur de $c$ rend nulle l’espérance de la note d’un élève qui répond au hasard ?

indices:
  - |
    Les $10$ questions sont des épreuves identiques et indépendantes, de succès « bonne réponse », de probabilité $\dfrac{1}{4}$.
  - |
    Le nombre de mauvaises réponses est $10 - X$. Pour la question 5, $N = X - c(10 - X) = (1 + c)X - 10c$.

correction: |
  > **1. Démarche.** On identifie le schéma de Bernoulli, puis on applique $E(X) = np$.

  **Étape 1 : épreuve.** L’élève répond au hasard à une question. Le succès est « la réponse est juste », de probabilité $\dfrac{1}{4} = 0{,}25$.

  **Étape 2 : répétition.** On répète l’épreuve $10$ fois, de façon identique et indépendante, et $X$ compte les succès.

  **Conclusion.** $X$ suit la loi $\mathcal{B}(10\,;\,0{,}25)$, et $E(X) = 10 \times 0{,}25 = 2{,}5$.

  > **2. Démarche.** Formule de la loi binomiale pour $k = 0$ et $k = 10$.

  **Aucune bonne réponse.** Les $10$ réponses sont fausses :

  $$
  P(X = 0) = 0{,}75^{10} \approx 0{,}056.
  $$

  **Dix bonnes réponses.** Les $10$ réponses sont justes :

  $$
  P(X = 10) = 0{,}25^{10} \approx 9{,}5 \times 10^{-7}.
  $$

  **Conclusion.** Avoir tout faux arrive presque $6$ fois sur $100$ ; avoir tout juste arrive moins d’une fois sur un million.

  > **3. Démarche.** « Au moins $5$ » est le contraire de « au plus $4$ ».

  $$
  \begin{aligned}
  P(X \geq 5) &= 1 - P(X \leq 4) \approx 1 - 0{,}9219 \\
  &= 0{,}0781.
  \end{aligned}
  $$

  **Conclusion.** En répondant au hasard, l’élève a moins de $8$ % de chances d’obtenir au moins $5$ bonnes réponses.

  > **4. Démarche.** On exprime la note avec le nombre de bonnes réponses $X$ et de mauvaises réponses $10 - X$, puis on utilise la linéarité.

  **4.a.** Il y a $X$ bonnes réponses, qui rapportent $1$ point chacune, et $10 - X$ mauvaises réponses, qui font perdre $0{,}5$ point chacune :

  $$
  \begin{aligned}
  N &= 1 \times X - 0{,}5(10 - X) \\
  &= X - 5 + 0{,}5X \\
  &= 1{,}5X - 5.
  \end{aligned}
  $$

  **4.b.** Par linéarité :

  $$
  \begin{aligned}
  E(N) &= 1{,}5E(X) - 5 \\
  &= 1{,}5 \times 2{,}5 - 5 \\
  &= -1{,}25.
  \end{aligned}
  $$

  **Conclusion.** En moyenne, répondre au hasard fait perdre $1{,}25$ point : ce barème dissuade de répondre au hasard.

  > **5. Démarche.** Même calcul avec une pénalité $c$ quelconque, puis on résout $E(N) = 0$.

  **Étape 1 : note.** $N = X - c(10 - X) = (1 + c)X - 10c$.

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(N) &= (1 + c) \times 2{,}5 - 10c \\
  &= 2{,}5 + 2{,}5c - 10c \\
  &= 2{,}5 - 7{,}5c.
  \end{aligned}
  $$

  **Étape 3 : équation.** $2{,}5 - 7{,}5c = 0 \iff c = \dfrac{2{,}5}{7{,}5} = \dfrac{1}{3}$.

  **Conclusion.** Avec une pénalité de $\dfrac{1}{3}$ de point, répondre au hasard ne rapporte rien en moyenne.

  **À retenir.** Une note ou un gain s’exprime souvent comme une fonction affine d’une variable binomiale : on calcule son espérance avec $E(aX + b) = aE(X) + b$, sans chercher la loi de la note.
---
