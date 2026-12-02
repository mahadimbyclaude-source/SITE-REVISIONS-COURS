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

  Chaque question est une épreuve de Bernoulli de paramètre $\dfrac{1}{4}$ ; les $10$ réponses sont données de façon identique et indépendante, et $X$ compte les succès. $X$ suit $\mathcal{B}(10\,;\,0,25)$, et $E(X) = 10 \times 0,25 = 2,5$.

  > **2. Démarche.** Formule de la loi binomiale pour $k = 0$ et $k = 10$.

  $P(X = 0) = 0,75^{10} \approx 0,056$ et $P(X = 10) = 0,25^{10} \approx 9,5 \times 10^{-7}$.

  > **3. Démarche.** « Au moins $5$ » est le contraire de « au plus $4$ ».

  $P(X \geq 5) = 1 - P(X \leq 4) \approx 1 - 0,9219 = 0,0781$ : moins de $8$ % de chances d’avoir la moyenne en répondant au hasard.

  > **4. Démarche.** On exprime la note avec le nombre de bonnes réponses $X$ et de mauvaises réponses $10 - X$, puis on utilise la linéarité.

  1. $N = 1 \times X - 0,5(10 - X) = X - 5 + 0,5X = 1,5X - 5$.
  2. $E(N) = 1,5E(X) - 5 = 1,5 \times 2,5 - 5 = -1,25$. En moyenne, répondre au hasard fait perdre des points : le barème dissuade de répondre au hasard.

  > **5. Démarche.** Même calcul avec une pénalité $c$ quelconque, puis on résout $E(N) = 0$.

  $N = X - c(10 - X) = (1 + c)X - 10c$, donc $E(N) = 2,5(1 + c) - 10c = 2,5 - 7,5c$. On a $E(N) = 0$ si et seulement si $c = \dfrac{1}{3}$ : avec une pénalité d’un tiers de point, répondre au hasard ne rapporte rien en moyenne.

  **À retenir.** Une note ou un gain s’exprime souvent comme une fonction affine d’une variable binomiale : on calcule son espérance avec $E(aX + b) = aE(X) + b$, sans chercher la loi de la note.
---
