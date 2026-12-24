---
titre: Écrire avec des quantificateurs
type: application
notion: Lire et écrire
difficulte: Facile
ordre: 2

enonce: |
  Écrire chaque phrase avec des quantificateurs. Ici, $f$ est une fonction définie sur $\R$ et $(u_n)$ est une suite.

  1. Tout réel a un carré positif.
  2. L’équation $x^3 = 5$ a au moins une solution réelle.
  3. La fonction $f$ est constante, égale à $2$, sur l’intervalle $\interff{0}{1}$.
  4. La fonction $f$ s’annule au moins une fois.
  5. Tous les termes de la suite $(u_n)$ sont strictement positifs.
  6. Il existe un entier naturel dont le carré dépasse $1000$.
  7. La suite $(u_n)$ est décroissante.

indices:
  - |
    Repère d’abord le mot qui annonce le quantificateur : « tout », « tous », « chaque » pour $\forall$ ; « au moins un », « il existe », « s’annule » pour $\exists$.
  - |
    Précise toujours l’ensemble de la variable : $x \in \R$, $x \in \interff{0}{1}$, $n \in \N$. Une suite décroissante vérifie $u_{n+1} \leq u_n$ pour tout $n$.

correction: |
  > **1. Démarche.** « Tout réel » annonce $\forall x \in \R$ ; « positif » se traduit par $\geq 0$.

  « Tout réel » se traduit par $\forall x \in \R$. « A un carré positif » se traduit par $x^2 \geq 0$.

  **Conclusion.** $\forall x \in \R,\ x^2 \geq 0$.

  *Attention :* « positif » signifie « positif ou nul », donc $\geq 0$. Pour « strictement positif », on écrirait $> 0$.

  > **2. Démarche.** « Au moins une solution » annonce un « il existe ».

  « A au moins une solution réelle » signifie qu’il existe un réel qui vérifie l’équation.

  **Conclusion.** $\exists x \in \R,\ x^3 = 5$.

  > **3. Démarche.** « Constante sur l’intervalle » : la valeur est $2$ en chaque point de l’intervalle.

  $f$ prend la valeur $2$ en **chaque** réel de l’intervalle : c’est un « pour tout », et l’ensemble est $\interff{0}{1}$.

  **Conclusion.** $\forall x \in \interff{0}{1},\ f(x) = 2$.

  > **4. Démarche.** « S’annule » : il y a un réel où $f$ vaut $0$.

  « S’annule » signifie « prend la valeur $0$ ». « Au moins une fois » se traduit par « il existe ».

  **Conclusion.** $\exists x \in \R,\ f(x) = 0$.

  > **5. Démarche.** « Tous les termes » : pour chaque indice $n$.

  Les termes de la suite sont repérés par leur indice $n$, qui est un entier naturel. « Tous les termes » se traduit donc par $\forall n \in \N$.

  **Conclusion.** $\forall n \in \N,\ u_n > 0$.

  > **6. Démarche.** On écrit l’existence d’un entier, puis la propriété.

  « Il existe un entier naturel » se traduit par $\exists n \in \N$. « Dont le carré dépasse $1000$ » se traduit par $n^2 > 1\,000$.

  **Conclusion.** $\exists n \in \N,\ n^2 > 1\,000$.

  *Remarque :* cette proposition est vraie, car $32^2 = 1\,024$.

  > **7. Démarche.** Chaque terme est inférieur ou égal au précédent.

  « Décroissante » signifie que chaque terme est inférieur ou égal au précédent, et ce pour tous les indices.

  **Conclusion.** $\forall n \in \N,\ u_{n+1} \leq u_n$.

  **À retenir.** Une phrase quantifiée se lit dans l’ordre : quantificateur, variable, ensemble, puis propriété. On n’oublie jamais l’ensemble.
---
