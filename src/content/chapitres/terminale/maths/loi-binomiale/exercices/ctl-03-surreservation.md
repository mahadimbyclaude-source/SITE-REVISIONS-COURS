---
titre: La surréservation des avions
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - loi-binomiale
ordre: 3

enonce: |
  Une compagnie aérienne exploite un avion de $150$ places. Elle sait que chaque passager ayant réservé se présente à l’embarquement avec la probabilité $0,92$, indépendamment des autres. Pour remplir ses avions, elle vend plus de billets qu’il n’y a de places : c’est la **surréservation**.

  Pour un vol, la compagnie vend $n$ billets ($n \geq 150$). On note $X_n$ le nombre de passagers qui se présentent à l’embarquement.

  1. Quelle est la loi de $X_n$ ?
  2. On suppose dans cette question que $n = 150$.
     1. Calculer l’espérance de $X_{150}$. Combien de places restent vides en moyenne ?
     2. Calculer la probabilité que l’avion soit plein. Donner une valeur approchée au millième, ou une majoration si elle est très petite.
  3. On suppose maintenant $n = 160$.
     1. Calculer $E(X_{160})$.
     2. Exprimer, à l’aide de $X_{160}$, l’événement « au moins un passager ne peut pas embarquer ». La calculatrice donne $P(X_{160} \leq 150) \approx 0,8316$. Calculer la probabilité de cet événement. Commenter.
  4. La compagnie veut que la probabilité de refuser au moins un passager soit inférieure ou égale à $0,05$. On donne le tableau suivant, où $q_n = P(X_n \geq 151)$ :

     | $n$ | $154$ | $155$ | $156$ | $157$ | $158$ |
     | --- | --- | --- | --- | --- | --- |
     | $q_n$ | $0,0013$ | $0,0045$ | $0,0122$ | $0,0285$ | $0,0575$ |

     Combien de billets peut-elle vendre au maximum ? Combien de places restent alors vides en moyenne ?
  5. Écrire une fonction Python `q(n)` qui renvoie $P(X_n \geq 151)$, en utilisant la fonction `comb` du module `math`.

indices:
  - |
    Chaque billet vendu est une épreuve de Bernoulli de succès « le passager se présente », de probabilité $0,92$. L’avion est plein si $X_{150} = 150$. Au moins un passager est refusé si plus de $150$ passagers se présentent.
  - |
    Question 4 : cherche le plus grand $n$ du tableau avec $q_n \leq 0,05$. Le nombre moyen de places vides est $150 - E(X_n)$ si l’on ignore le cas, très rare, où des passagers sont refusés. Question 5 : $P(X_n \geq 151)$ est la somme des $P(X_n = k)$ pour $k$ de $151$ à $n$.

correction: |
  > **1. Démarche.** On identifie le schéma de Bernoulli.

  **Étape 1 : épreuve.** On considère un passager ayant réservé. Le succès est « il se présente à l’embarquement », de probabilité $0{,}92$.

  **Étape 2 : répétition.** Les $n$ passagers se comportent de façon identique et indépendante, et $X_n$ compte les succès.

  **Conclusion.** $X_n$ suit la loi $\mathcal{B}(n\,;\,0{,}92)$.

  > **2. Démarche.** Espérance $np$, puis probabilité que les $150$ passagers se présentent tous.

  **2.a.** $E(X_{150}) = 150 \times 0{,}92 = 138$. En moyenne, $138$ passagers se présentent : il reste $150 - 138 = 12$ places vides.

  **2.b.** L’avion est plein si les $150$ passagers se présentent tous :

  $$
  P(X_{150} = 150) = 0{,}92^{150} \approx 3{,}7 \times 10^{-6}.
  $$

  **Conclusion.** Sans surréservation, l’avion n’est presque jamais plein : cette probabilité est inférieure à $0{,}00001$.

  > **3. Démarche.** Un passager est refusé lorsque plus de $150$ passagers se présentent : c’est l’événement $\{X_{160} \geq 151\}$, contraire de $\{X_{160} \leq 150\}$.

  **3.a.** $E(X_{160}) = 160 \times 0{,}92 = 147{,}2$.

  **3.b.** Un passager est refusé dès que plus de $150$ passagers se présentent : c’est l’événement $\{X_{160} \geq 151\}$, contraire de $\{X_{160} \leq 150\}$.

  $$
  \begin{aligned}
  P(X_{160} \geq 151) &= 1 - P(X_{160} \leq 150) \approx 1 - 0{,}8316 \\
  &= 0{,}1684.
  \end{aligned}
  $$

  **Conclusion.** En moyenne, il y a moins de passagers que de places. Pourtant, sur environ un vol sur six, il faut refuser quelqu’un : la moyenne ne suffit pas pour évaluer le risque.

  > **4. Démarche.** $q_n$ augmente avec $n$ : on cherche le plus grand $n$ du tableau vérifiant $q_n \leq 0{,}05$.

  **Étape 1 : lecture du tableau.** Plus on vend de billets, plus le risque $q_n$ augmente. On cherche le plus grand $n$ tel que $q_n \leq 0{,}05$ :

  - $q_{157} \approx 0{,}0285 \leq 0{,}05$ : c’est acceptable ;
  - $q_{158} \approx 0{,}0575 > 0{,}05$ : c’est trop.

  **Étape 2 : places vides.** $E(X_{157}) = 157 \times 0{,}92 = 144{,}44$, et $150 - 144{,}44 \approx 5{,}6$.

  **Conclusion.** La compagnie peut vendre au maximum $157$ billets. Il reste alors en moyenne un peu moins de $6$ places vides, au lieu de $12$ sans surréservation.

  > **5. Démarche.** On additionne les probabilités $P(X_n = k)$ pour $k$ allant de $151$ à $n$.

  ```python
  from math import comb

  def q(n):
      total = 0
      for k in range(151, n + 1):
          total = total + comb(n, k) * 0.92**k * 0.08**(n - k)
      return total
  ```

  **À retenir.** La loi binomiale permet d’évaluer un risque : on traduit la situation redoutée par un événement sur $X$ (ici $X_n \geq 151$), puis on choisit le paramètre (le nombre de billets) pour que ce risque reste sous un seuil fixé.
---
