---
titre: Compter deux fois la même chose
type: application
notion: Propriétés des coefficients binomiaux
difficulte: Moyen
ordre: 12

enonce: |
  Soit $n$ un entier naturel non nul. Dans un club de $n$ personnes, on forme un comité de $k$ personnes ($1 \leq k \leq n$), puis on désigne un président parmi les membres du comité.

  1. En choisissant d’abord le comité, puis son président, montrer qu’il y a $k\dbinom{n}{k}$ façons de procéder.
  2. En choisissant d’abord le président parmi les $n$ personnes, puis les autres membres du comité, montrer qu’il y a $n\dbinom{n - 1}{k - 1}$ façons de procéder.
  3. En déduire que $k\dbinom{n}{k} = n\dbinom{n - 1}{k - 1}$. Vérifier cette égalité pour $n = 6$ et $k = 2$.
  4. En déduire que $\displaystyle\sum_{k=1}^{n} k\binom{n}{k} = n \times 2^{n - 1}$. Vérifier pour $n = 4$.

indices:
  - |
    Question 2 : une fois le président choisi, il reste à choisir $k - 1$ personnes parmi les $n - 1$ autres. Question 3 : on a compté le même ensemble de deux façons.
  - |
    Question 4 : remplace chaque terme $k\dbinom{n}{k}$ par $n\dbinom{n - 1}{k - 1}$, sors $n$ de la somme et reconnais la somme d’une ligne du triangle de Pascal (avec $j = k - 1$, qui va de $0$ à $n - 1$).

correction: |
  > **1. Démarche.** Deux choix successifs : le comité (une combinaison), puis le président parmi ses $k$ membres. Principe multiplicatif.

  Il y a $\dbinom{n}{k}$ comités, et pour chacun $k$ choix de président : $k\dbinom{n}{k}$ façons.

  > **2. Démarche.** On procède dans l’autre ordre : le président d’abord, puis les autres membres.

  $n$ choix pour le président, puis $\dbinom{n - 1}{k - 1}$ choix pour les $k - 1$ autres membres parmi les $n - 1$ personnes restantes : $n\dbinom{n - 1}{k - 1}$ façons.

  > **3. Démarche.** Les deux questions comptent le même ensemble (les couples « comité, président ») : les deux nombres sont égaux.

  Donc $k\dbinom{n}{k} = n\dbinom{n - 1}{k - 1}$. Pour $n = 6$, $k = 2$ : $2 \times \dbinom{6}{2} = 2 \times 15 = 30$ et $6 \times \dbinom{5}{1} = 6 \times 5 = 30$.

  > **4. Démarche.** On transforme chaque terme avec la question 3, puis on reconnaît une somme connue.

  $$
  \sum_{k=1}^{n} k\binom{n}{k} = \sum_{k=1}^{n} n\binom{n - 1}{k - 1} = n\sum_{j=0}^{n - 1} \binom{n - 1}{j} = n \times 2^{n - 1}.
  $$

  Pour $n = 4$ : $1 \times 4 + 2 \times 6 + 3 \times 4 + 4 \times 1 = 32$ et $4 \times 2^3 = 32$.

  Interprétation : la somme compte tous les couples « comité de taille quelconque, président ». On choisit le président ($n$ choix), puis n’importe quelle partie des $n - 1$ autres personnes pour compléter le comité ($2^{n - 1}$ choix).

  **À retenir.** Pour démontrer une égalité entre nombres entiers, on peut compter un même ensemble de deux façons différentes : c’est un raisonnement par double dénombrement.
---
