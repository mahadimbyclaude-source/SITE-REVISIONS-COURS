---
titre: Combien de tickets acheter ?
type: application
notion: Loi binomiale
difficulte: Moyen
ordre: 5

enonce: |
  À un jeu de grattage, chaque ticket est gagnant avec la probabilité $0,05$, indépendamment des autres. Une personne achète $n$ tickets, et l’on note $X$ le nombre de tickets gagnants.

  1. Justifier que $X$ suit une loi binomiale dont on précisera les paramètres.
  2. Pour $n = 10$, calculer la probabilité d’avoir au moins un ticket gagnant, arrondie au millième.
  3. Montrer que, pour tout $n$, $P(X \geq 1) = 1 - 0,95^n$.
  4. Déterminer le nombre minimal de tickets à acheter pour que la probabilité d’avoir au moins un ticket gagnant soit supérieure ou égale à $0,9$.
  5. Même question avec $0,99$. Commenter.

indices:
  - |
    L’événement « au moins un ticket gagnant » est le contraire de « aucun ticket gagnant », c’est-à-dire de $\{X = 0\}$, et $P(X = 0) = (1 - p)^n$.
  - |
    Résous $1 - 0,95^n \geq 0,9$, soit $0,95^n \leq 0,1$, en appliquant la fonction $\ln$, qui est croissante. Attention : $\ln 0,95 < 0$, donc diviser par ce nombre change le sens de l’inégalité.

correction: |
  > **1. Démarche.** On identifie l’épreuve, le succès, sa probabilité, le nombre de répétitions et l’indépendance.

  **Étape 1 : épreuve.** On gratte un ticket. Le succès est « le ticket est gagnant », de probabilité $p = 0{,}05$.

  **Étape 2 : répétition.** On répète cette épreuve $n$ fois, de façon identique et indépendante. $X$ compte les succès.

  **Conclusion.** $X$ suit la loi $\mathcal{B}(n\,;\,0{,}05)$.

  > **2. Démarche.** On passe par le contraire : aucun ticket gagnant.

  Le contraire de « au moins un ticket gagnant » est « aucun ticket gagnant ». Chaque ticket est perdant avec la probabilité $0{,}95$ :

  $$
  \begin{aligned}
  P(X \geq 1) &= 1 - P(X = 0) \\
  &= 1 - 0{,}95^{10} \\
  &\approx 0{,}401.
  \end{aligned}
  $$

  **Conclusion.** Avec $10$ tickets, on a environ $40$ % de chances d’avoir au moins un ticket gagnant.

  > **3. Démarche.** Même calcul avec $n$ quelconque.

  **Étape 1 : aucun succès.**

  $$
  \begin{aligned}
  P(X = 0) &= \binom{n}{0} \times 0{,}05^0 \times 0{,}95^n \\
  &= 0{,}95^n.
  \end{aligned}
  $$

  **Conclusion.** $P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}95^n$.

  > **4. Démarche.** On résout une inéquation dont l’inconnue $n$ est en exposant : on passe au logarithme.

  **Étape 1 : inéquation.**

  $$
  \begin{aligned}
  & 1 - 0{,}95^n \geq 0{,}9 \\
  \iff\ & 0{,}95^n \leq 0{,}1 \\
  \iff\ & n\ln 0{,}95 \leq \ln 0{,}1 \\
  \iff\ & n \geq \frac{\ln 0{,}1}{\ln 0{,}95}.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $\ln 0{,}95 < 0$ : le sens change.

  **Étape 2 : valeur approchée.** $\dfrac{\ln 0{,}1}{\ln 0{,}95} \approx 44{,}9$.

  **Conclusion.** Il faut acheter au moins $45$ tickets.

  > **5. Démarche.** Même méthode avec $0{,}99$.

  $$
  \begin{aligned}
  1 - 0{,}95^n \geq 0{,}99 &\iff 0{,}95^n \leq 0{,}01 \\
  &\iff n \geq \frac{\ln 0{,}01}{\ln 0{,}95}.
  \end{aligned}
  $$

  Or $\dfrac{\ln 0{,}01}{\ln 0{,}95} \approx 89{,}8$.

  **Conclusion.** Il faut au moins $90$ tickets : passer de $0{,}9$ à $0{,}99$ demande de doubler le nombre de tickets. C’est logique, car $\ln 0{,}01 = \ln\left(0{,}1^2\right) = 2\ln 0{,}1$.

  **À retenir.** $P(X \geq 1) = 1 - (1 - p)^n$. Pour trouver le plus petit $n$ qui dépasse un seuil, on résout une inéquation avec le logarithme, en changeant le sens de l’inégalité quand on divise par un logarithme négatif.
---
