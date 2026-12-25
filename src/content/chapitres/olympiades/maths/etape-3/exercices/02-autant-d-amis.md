---
titre: Autant d’amis que quelqu’un d’autre
type: olympiade
theme: Logique
difficulte: Moyen
duree_estimee: 25
ordre: 2
enonce: |
  Dans un groupe, l’amitié est réciproque : si Alix est l’ami de Bao, alors Bao est l’ami d’Alix. On ne compte pas une personne comme son propre ami.

  1. Dans un groupe de $5$ personnes, combien d’amis dans le groupe une personne peut-elle avoir ? Donner toutes les valeurs possibles.
  2. Dans ce groupe de $5$ personnes, peut-il y avoir à la fois une personne qui a $0$ ami et une personne qui en a $4$ ?
  3. En déduire que, dans tout groupe de $5$ personnes, deux personnes au moins ont le même nombre d’amis.
  4. Montrer que ce résultat est vrai pour tout groupe de $n$ personnes, avec $n \geq 2$.
indices:
  - |
    Piste générale : il y a autant de valeurs possibles que de personnes. C’est « un de trop » pour appliquer le principe des tiroirs. La question 2 permet d’éliminer une valeur.
  - |
    Plus précis : si une personne a $4$ amis dans un groupe de $5$, elle est amie avec tout le monde. Est-ce compatible avec quelqu’un qui n’a aucun ami ?
correction: |
  > **1. Démarche.** Une personne peut être l’amie de personne, de tout le monde, ou d’une partie des autres.

  Il y a $4$ autres personnes dans le groupe.

  **Conclusion.** Le nombre d’amis peut valoir $0$, $1$, $2$, $3$ ou $4$ : il y a $5$ valeurs possibles.

  > **2. Démarche.** On suppose que les deux personnes existent, et on regarde si elles sont amies.

  Supposons que X a $0$ ami et que Y en a $4$. Comme Y est ami avec les quatre autres, Y est ami avec X. Mais X n’a aucun ami : c’est une contradiction.

  **Conclusion.** C’est impossible : les valeurs $0$ et $4$ ne peuvent pas apparaître dans le même groupe.

  > **3. Démarche.** On applique le principe des tiroirs. Les tiroirs sont les nombres d’amis possibles, et les objets sont les personnes.

  **Étape 1 : compter les tiroirs utiles.** D’après la question 2, dans un groupe donné, les nombres d’amis sont tous parmi $0$, $1$, $2$, $3$, ou bien tous parmi $1$, $2$, $3$, $4$. Il y a donc au plus $4$ valeurs différentes.

  **Étape 2 : ranger les personnes.** On range $5$ personnes dans $4$ tiroirs. Un tiroir contient donc au moins deux personnes.

  **Conclusion.** Deux personnes au moins ont le même nombre d’amis.

  > **4. Démarche.** On refait le même raisonnement en remplaçant $5$ par $n$ et $4$ par $n - 1$.

  **Étape 1 : les valeurs possibles.** Chaque personne a entre $0$ et $n - 1$ amis : cela fait $n$ valeurs.

  **Étape 2 : deux valeurs incompatibles.** Une personne qui a $n - 1$ amis est amie avec toutes les autres. Dans ce cas, personne n’a $0$ ami. Les valeurs $0$ et $n - 1$ ne sont donc jamais présentes ensemble. Comme $n \geq 2$, elles sont bien différentes.

  **Étape 3 : les tiroirs.** Il reste au plus $n - 1$ valeurs pour $n$ personnes : deux personnes ont la même valeur.

  **Conclusion.** Dans tout groupe d’au moins deux personnes, deux personnes ont le même nombre d’amis dans le groupe.

  **À retenir.** Quand il y a **autant** de tiroirs que d’objets, le principe des tiroirs ne s’applique pas directement. Il faut d’abord montrer qu’un tiroir est forcément vide.
---
