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

  **Étape 1 : le comité.** On choisit $k$ personnes parmi $n$, sans ordre : $\dbinom{n}{k}$ possibilités.

  **Étape 2 : le président.** On le choisit parmi les $k$ membres du comité : $k$ possibilités.

  **Conclusion.** Il y a $k\dbinom{n}{k}$ façons de procéder.

  > **2. Démarche.** On procède dans l’autre ordre : le président d’abord, puis les autres membres.

  **Étape 1 : le président.** On le choisit parmi les $n$ personnes : $n$ possibilités.

  **Étape 2 : les autres membres.** Il manque $k - 1$ personnes, à choisir parmi les $n - 1$ restantes : $\dbinom{n - 1}{k - 1}$ possibilités.

  **Conclusion.** Il y a $n\dbinom{n - 1}{k - 1}$ façons de procéder.

  > **3. Démarche.** Les deux questions comptent le même ensemble (les couples « comité, président ») : les deux nombres sont égaux.

  **Étape 1 : égalité.** Les deux méthodes comptent exactement les mêmes objets : les couples (comité, président). Donc $k\dbinom{n}{k} = n\dbinom{n - 1}{k - 1}$.

  **Étape 2 : vérification pour $n = 6$ et $k = 2$.**

  $$
  \begin{aligned}
  2 \times \binom{6}{2} &= 2 \times 15 = 30 \\
  6 \times \binom{5}{1} &= 6 \times 5 = 30
  \end{aligned}
  $$

  **Conclusion.** L’égalité est démontrée, et elle est bien vérifiée sur l’exemple.

  > **4. Démarche.** On transforme chaque terme avec la question 3, puis on reconnaît une somme connue.

  **Étape 1 : transformer chaque terme.** Le nombre $n$ ne dépend pas de $k$ : on peut le sortir de la somme.

  $$
  \begin{aligned}
  \sum_{k=1}^{n} k\binom{n}{k} &= \sum_{k=1}^{n} n\binom{n - 1}{k - 1} \\
  &= n\sum_{k=1}^{n} \binom{n - 1}{k - 1}.
  \end{aligned}
  $$

  **Étape 2 : changer d’indice.** On pose $j = k - 1$. Quand $k$ va de $1$ à $n$, $j$ va de $0$ à $n - 1$. On reconnaît la somme de toute la ligne $n - 1$ du triangle de Pascal :

  $$
  \sum_{j=0}^{n - 1} \binom{n - 1}{j} = 2^{n - 1}.
  $$

  **Conclusion.** $\displaystyle\sum_{k=1}^{n} k\binom{n}{k} = n \times 2^{n - 1}$.

  *Vérification pour $n = 4$ :* $1 \times 4 + 2 \times 6 + 3 \times 4 + 4 \times 1 = 32$, et $4 \times 2^3 = 32$.

  *Interprétation :* on compte les couples (comité de taille quelconque, président). On choisit le président ($n$ choix), puis n’importe quelle partie des $n - 1$ autres personnes ($2^{n - 1}$ choix).

  **À retenir.** Pour démontrer une égalité entre nombres entiers, on peut compter un même ensemble de deux façons différentes : c’est un raisonnement par double dénombrement.
---
