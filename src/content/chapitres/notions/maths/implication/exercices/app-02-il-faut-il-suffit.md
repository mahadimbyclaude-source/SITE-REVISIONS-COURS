---
titre: Il faut, il suffit
type: application
notion: Implication
difficulte: Facile
ordre: 2

enonce: |
  Compléter chaque phrase par « il faut », « il suffit » ou « il faut et il suffit », en choisissant la réponse la plus précise. Justifier.

  1. Pour qu’un entier soit divisible par $6$, … qu’il soit divisible par $3$.
  2. Pour qu’un réel $x$ vérifie $x^2 = 0$, … que $x = 0$.
  3. Pour qu’un quadrilatère soit un rectangle, … que ce soit un carré.
  4. Pour que deux réels $a$ et $b$ vérifient $ab > 0$, … que $a > 0$ et $b > 0$.
  5. Pour qu’un triangle $ABC$ soit rectangle en $A$, … que $BC^2 = AB^2 + AC^2$.
  6. Pour qu’un entier $n$ soit pair, … que $n^2$ soit pair.

indices:
  - |
    « Pour que $P$, il faut que $Q$ » veut dire $P \Rightarrow Q$. « Pour que $P$, il suffit que $Q$ » veut dire $Q \Rightarrow P$.
  - |
    Pour chaque phrase, teste les deux implications. Question 4 : pense à deux nombres négatifs.

correction: |
  > **1. Démarche.** On teste les deux implications entre « divisible par $6$ » et « divisible par $3$ ».

  **Nécessaire ?** Si un entier est divisible par $6$, alors il est divisible par $3$, car $6 = 2 \times 3$. Oui.

  **Suffisante ?** $3$ est divisible par $3$, mais il n’est pas divisible par $6$. Non.

  **Conclusion.** « Il faut » qu’il soit divisible par $3$.

  > **2. Démarche.** Même méthode.

  **Nécessaire ?** Si $x^2 = 0$, alors $x = 0$. Oui.

  **Suffisante ?** Si $x = 0$, alors $x^2 = 0$. Oui.

  **Conclusion.** « Il faut et il suffit » que $x = 0$.

  > **3. Démarche.** Ici, c’est la seconde condition qui entraîne la première.

  **Nécessaire ?** Un rectangle de côtés $1$ et $2$ n’est pas un carré. Non.

  **Suffisante ?** Tout carré a quatre angles droits : c’est un rectangle. Oui.

  **Conclusion.** « Il suffit » que ce soit un carré.

  > **4. Démarche.** On cherche si la condition est nécessaire.

  **Nécessaire ?** Pour $a = -1$ et $b = -1$, $ab = 1 > 0$, mais $a$ et $b$ sont négatifs. Non.

  **Suffisante ?** Le produit de deux nombres strictement positifs est strictement positif. Oui.

  **Conclusion.** « Il suffit » que $a > 0$ et $b > 0$.

  > **5. Démarche.** On utilise le théorème de Pythagore et sa réciproque.

  **Nécessaire ?** Si le triangle est rectangle en $A$, le théorème de Pythagore donne $BC^2 = AB^2 + AC^2$. Oui.

  **Suffisante ?** Si $BC^2 = AB^2 + AC^2$, la réciproque du théorème de Pythagore montre que le triangle est rectangle en $A$. Oui.

  **Conclusion.** « Il faut et il suffit » que $BC^2 = AB^2 + AC^2$.

  > **6. Démarche.** On utilise le résultat du cours : $n^2$ est pair $\iff$ $n$ est pair.

  **Nécessaire ?** Si $n = 2k$, alors $n^2 = 2(2k^2)$ est pair. Oui.

  **Suffisante ?** Si $n$ était impair, $n^2$ serait impair. Donc si $n^2$ est pair, $n$ est pair. Oui.

  **Conclusion.** « Il faut et il suffit » que $n^2$ soit pair.

  **À retenir.** « Il faut » annonce une condition nécessaire (une conséquence), « il suffit » une condition suffisante (une cause possible parmi d’autres).
---
