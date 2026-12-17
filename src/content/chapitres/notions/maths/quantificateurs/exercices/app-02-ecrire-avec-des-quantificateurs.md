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

  $\forall x \in \R,\ x^2 \geq 0$.

  > **2. Démarche.** « Au moins une solution » annonce un « il existe ».

  $\exists x \in \R,\ x^3 = 5$.

  > **3. Démarche.** « Constante sur l’intervalle » : la valeur est $2$ en chaque point de l’intervalle.

  $\forall x \in \interff{0}{1},\ f(x) = 2$.

  > **4. Démarche.** « S’annule » : il y a un réel où $f$ vaut $0$.

  $\exists x \in \R,\ f(x) = 0$.

  > **5. Démarche.** « Tous les termes » : pour chaque indice $n$.

  $\forall n \in \N,\ u_n > 0$.

  > **6. Démarche.** On écrit l’existence d’un entier, puis la propriété.

  $\exists n \in \N,\ n^2 > 1000$. (C’est vrai : $32^2 = 1024$.)

  > **7. Démarche.** Chaque terme est inférieur ou égal au précédent.

  $\forall n \in \N,\ u_{n+1} \leq u_n$.

  **À retenir.** Une phrase quantifiée se lit dans l’ordre : quantificateur, variable, ensemble, puis propriété. On n’oublie jamais l’ensemble.
---
