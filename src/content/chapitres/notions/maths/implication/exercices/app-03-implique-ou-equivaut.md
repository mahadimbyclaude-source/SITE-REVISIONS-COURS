---
titre: Implique ou équivaut ?
type: application
notion: Réciproque et équivalence
difficulte: Facile
ordre: 3

enonce: |
  Compléter chaque ligne par le symbole le plus précis parmi $\Rightarrow$, $\Leftarrow$ et $\iff$. Ici, $x$ est un réel, $n$ un entier naturel et $ABCD$ un quadrilatère.

  1. $x^2 = x$ … $x = 1$
  2. $x(x - 2) = 0$ … $(x = 0 \text{ ou } x = 2)$
  3. $|x| = 3$ … $x = 3$
  4. $x < 2$ … $x < 5$
  5. $ABCD$ est un parallélogramme … $\overrightarrow{AB} = \overrightarrow{DC}$
  6. $n$ est divisible par $4$ … $n$ est pair
  7. $x^2 > 9$ … $x > 3$

indices:
  - |
    $A \Leftarrow B$ veut dire $B \Rightarrow A$. Pour chaque ligne, teste les deux sens, et cherche un contre-exemple quand un sens te paraît faux.
  - |
    Question 1 : $x^2 = x \iff x(x - 1) = 0$. Question 3 : $|x| = 3 \iff (x = 3 \text{ ou } x = -3)$.

correction: |
  > **1. Démarche.** On résout $x^2 = x$, puis on compare.

  $\Leftarrow$ : si $x = 1$, alors $x^2 = x$. Mais $x^2 = x \iff (x = 0 \text{ ou } x = 1)$ : $x = 0$ est un contre-exemple au sens $\Rightarrow$.

  > **2. Démarche.** On applique la règle du produit nul.

  $\iff$ : un produit est nul si et seulement si l’un des facteurs est nul.

  > **3. Démarche.** On écrit les solutions de $|x| = 3$.

  $\Leftarrow$ : $x = 3$ donne $|x| = 3$, mais $x = -3$ vérifie $|x| = 3$ sans vérifier $x = 3$.

  > **4. Démarche.** On compare les deux intervalles.

  $\Rightarrow$ : si $x < 2$, alors $x < 5$. La réciproque est fausse : $x = 3$.

  > **5. Démarche.** On utilise la caractérisation vectorielle du parallélogramme.

  $\iff$ : c’est la définition (ou la caractérisation) d’un parallélogramme $ABCD$, éventuellement aplati.

  > **6. Démarche.** On teste les deux sens.

  $\Rightarrow$ : si $n = 4k$, alors $n = 2(2k)$ est pair. La réciproque est fausse : $6$ est pair mais pas divisible par $4$.

  > **7. Démarche.** On résout $x^2 > 9$.

  $\Leftarrow$ : si $x > 3$, alors $x^2 > 9$. Mais $x^2 > 9 \iff (x < -3 \text{ ou } x > 3)$, et $x = -4$ est un contre-exemple au sens $\Rightarrow$.

  **À retenir.** Avant d’écrire $\iff$, on vérifie les deux sens ; un seul contre-exemple suffit à rejeter un sens.
---
