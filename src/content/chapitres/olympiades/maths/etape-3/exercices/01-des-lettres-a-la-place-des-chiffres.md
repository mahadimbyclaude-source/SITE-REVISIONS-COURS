---
titre: Des lettres à la place des chiffres
type: olympiade
theme: Logique
difficulte: Moyen
duree_estimee: 25
ordre: 1
enonce: |
  Dans chaque opération, une lettre remplace un chiffre. La même lettre remplace toujours le même chiffre, deux lettres différentes remplacent deux chiffres différents, et aucun nombre ne commence par $0$.

  1. Retrouver l’addition $AB + BA = CAC$, où $AB$ est un nombre à deux chiffres et $CAC$ un nombre à trois chiffres.
  2. Retrouver la multiplication $ABCD \times 4 = DCBA$, où $ABCD$ et $DCBA$ sont des nombres à quatre chiffres.
indices:
  - |
    Piste générale : commence par le chiffre qui a le moins de possibilités. Dans la première opération, combien peut valoir au maximum la somme de deux nombres à deux chiffres ? Que vaut donc $C$ ?
  - |
    Plus précis : pour la question 2, $DCBA$ est inférieur à $10\,000$, donc $ABCD$ est inférieur à $2\,500$. De plus, $DCBA$ est pair. Que vaut $A$ ? Cherche ensuite $D$, puis traduis tout par une équation avec $B$ et $C$.
correction: |
  > **1. Démarche.** On trouve d’abord $C$, car une somme de deux nombres à deux chiffres est limitée. On traduit ensuite l’addition par une équation.

  **Étape 1 : trouver $C$.** La somme de deux nombres à deux chiffres vaut au plus $99 + 99 = 198$. Le nombre $CAC$ est donc compris entre $100$ et $198$ : $C = 1$.

  **Étape 2 : écrire l’équation.** On a $AB = 10A + B$, $BA = 10B + A$ et $CAC = 101 + 10A$. La somme $AB + BA$ vaut donc $11A + 11B$ :

  $$
  \begin{aligned}
  & 11A + 11B = 101 + 10A \\
  \iff\ & A = 101 - 11B
  \end{aligned}
  $$

  **Étape 3 : trouver $B$ et $A$.** $A$ est un chiffre non nul. Pour $B = 9$, on trouve $A = 101 - 99 = 2$. Pour $B = 8$, on trouve $A = 13$ : c’est trop grand, et ce serait pire pour $B$ plus petit.

  **Conclusion.** $A = 2$, $B = 9$ et $C = 1$ : l’addition est $29 + 92 = 121$.

  > **2. Démarche.** On encadre $A$, puis on étudie les derniers chiffres pour trouver $D$. Il reste une équation à deux inconnues, qui sont des chiffres.

  **Étape 1 : trouver $A$.** Le produit $DCBA$ a quatre chiffres, donc $4 \times ABCD < 10\,000$ et $ABCD < 2\,500$. Ainsi $A = 1$ ou $A = 2$. De plus, $DCBA$ est un multiple de $4$, donc il est pair : son dernier chiffre $A$ est pair. Donc $A = 2$.

  **Étape 2 : trouver $D$.** Le nombre $ABCD$ vaut au moins $2\,000$, donc $DCBA$ vaut au moins $8\,000$ : $D = 8$ ou $D = 9$. Le dernier chiffre de $4 \times D$ doit être $A = 2$ :

  - $4 \times 8 = 32$ : cela convient ;
  - $4 \times 9 = 36$ : cela ne convient pas.

  Donc $D = 8$.

  **Étape 3 : l’équation pour $B$ et $C$.** On remplace $A$ par $2$ et $D$ par $8$ :

  - $ABCD = 2\,008 + 100B + 10C$, donc $4 \times ABCD = 8\,032 + 400B + 40C$ ;
  - $DCBA = 8\,002 + 100C + 10B$.

  Ces deux nombres sont égaux. On regroupe les $B$ et les constantes à gauche, et les $C$ à droite :

  $$
  \begin{aligned}
  & 390B + 30 = 60C \\
  \iff\ & 13B + 1 = 2C
  \end{aligned}
  $$

  **Étape 4 : résoudre avec des chiffres.** Comme $C \leq 9$, on a $13B + 1 \leq 18$, donc $B = 0$ ou $B = 1$. Pour $B = 0$, on aurait $2C = 1$ : impossible. Pour $B = 1$, on trouve $2C = 14$, donc $C = 7$.

  **Conclusion.** La multiplication est $2\,178 \times 4 = 8\,712$.

  **À retenir.** Dans ce type de problème, on ne teste pas au hasard. On cherche d’abord le chiffre le plus **contraint** (premier chiffre, parité, dernier chiffre), puis on traduit le reste par une équation.
---
