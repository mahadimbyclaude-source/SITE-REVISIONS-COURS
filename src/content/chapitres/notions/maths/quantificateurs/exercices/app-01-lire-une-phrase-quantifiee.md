---
titre: Lire une phrase quantifiée
type: application
notion: Lire et écrire
difficulte: Facile
ordre: 1

enonce: |
  Traduire chaque proposition par une phrase en français, puis dire si elle est vraie ou fausse, en justifiant.

  1. $\forall x \in \R,\ x^2 + 1 > 0$
  2. $\exists x \in \R,\ x^2 = -1$
  3. $\forall n \in \N,\ n^2 \geq n$
  4. $\exists n \in \N,\ n^2 = 2n$
  5. $\forall x \in \R,\ 2x \geq x$
  6. $\exists!\, x \in \R,\ x^2 = 4$

indices:
  - |
    $\forall$ se lit « pour tout » et $\exists$ « il existe ». Un « pour tout » est faux dès qu’il y a un contre-exemple ; un « il existe » est vrai dès qu’on a un exemple.
  - |
    Question 5 : essaie un nombre négatif. Question 6 : $\exists!$ veut dire « il existe un unique ».

correction: |
  > **1. Démarche.** On traduit, puis on raisonne sur un réel quelconque.

  **Traduction.** « Pour tout réel $x$, le nombre $x^2 + 1$ est strictement positif. »

  **Justification.** Soit $x$ un réel quelconque. Un carré est positif : $x^2 \geq 0$. On ajoute $1$ : $x^2 + 1 \geq 1 > 0$.

  **Conclusion.** La proposition est vraie.

  > **2. Démarche.** Pour réfuter un « il existe », il faut traiter tous les réels.

  **Traduction.** « Il existe un réel dont le carré est égal à $-1$. »

  **Justification.** Soit $x$ un réel quelconque. On a $x^2 \geq 0 > -1$, donc $x^2 \neq -1$. Aucun réel ne convient.

  **Conclusion.** La proposition est fausse.

  > **3. Démarche.** On traite $n = 0$ à part, puis un entier $n \geq 1$ quelconque.

  **Traduction.** « Le carré de tout entier naturel est supérieur ou égal à cet entier. »

  **Justification.** On distingue deux cas :

  - si $n = 0$, alors $0^2 = 0 \geq 0$ ;
  - si $n \geq 1$, on multiplie cette inégalité par $n > 0$ : $n \times n \geq n \times 1$, c’est-à-dire $n^2 \geq n$.

  **Conclusion.** La proposition est vraie.

  > **4. Démarche.** Il suffit d’un exemple.

  **Traduction.** « Il existe un entier naturel dont le carré est égal à son double. »

  **Justification.** Pour $n = 2$, $n^2 = 4$ et $2n = 4$ : cet entier convient.

  **Conclusion.** La proposition est vraie.

  *Remarque :* $n = 0$ convient aussi, mais un seul exemple suffit.

  > **5. Démarche.** On cherche un contre-exemple parmi les nombres négatifs.

  **Traduction.** « Pour tout réel $x$, le double de $x$ est supérieur ou égal à $x$. »

  **Justification.** Pour $x = -1$, $2x = -2$. Or $-2 < -1$ : l’inégalité est fausse pour ce réel. C’est un contre-exemple.

  **Conclusion.** La proposition est fausse.

  > **6. Démarche.** On résout l’équation pour compter ses solutions.

  **Traduction.** « Il existe un unique réel dont le carré est égal à $4$. »

  **Justification.** $x^2 = 4 \iff (x = -2 \text{ ou } x = 2)$ : il y a deux solutions, pas une seule.

  **Conclusion.** La proposition est fausse.

  *Remarque :* sans le « ! », la proposition $\exists x \in \R,\ x^2 = 4$ est vraie.

  **À retenir.** Pour décider, on se demande : faut-il un exemple (« il existe ») ou un raisonnement sur un élément quelconque (« pour tout ») ? Et pour réfuter, c’est l’inverse.
---
