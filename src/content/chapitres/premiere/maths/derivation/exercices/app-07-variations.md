---
titre: Variations d’une fonction polynôme
type: application
notion: Dérivée et variations
difficulte: Moyen
ordre: 7
enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 3x + 1$.

  1. Calculer $f'(x)$ et étudier son signe.
  2. Dresser le tableau de variations de $f$ en précisant les extremums locaux.
indices:
  - |
    Le sens de variation de $f$ se lit sur le signe de $f'$. Factorise $f'(x)$ pour étudier son signe.
  - |
    $f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1)$ : c’est un trinôme positif à l’extérieur de ses racines.
correction: |
  > **1. Démarche.** On dérive terme à terme, puis on cherche le signe de $f'(x)$. Pour cela, on **factorise** $f'(x)$ : on reconnaît alors les racines du trinôme.

  **Étape 1 : calcul de $f'(x)$.** $f$ est une fonction polynôme, donc elle est dérivable sur $\R$. Pour tout réel $x$ :

  $$
  f'(x) = 3x^2 - 3.
  $$

  **Étape 2 : factorisation.** On met $3$ en facteur, puis on utilise l’identité remarquable $a^2 - b^2 = (a - b)(a + b)$ :

  $$
  f'(x) = 3(x^2 - 1) = 3(x - 1)(x + 1).
  $$

  **Étape 3 : signe de $f'(x)$.** $f'(x)$ s’annule pour $x = 1$ et pour $x = -1$. C’est un trinôme du second degré de coefficient dominant $3 > 0$ : il est du signe de $3$, donc **positif**, à l’extérieur des racines, et **négatif** entre les racines.

  - $f'(x) > 0$ sur $\interoo{-\infty}{-1}$ et sur $\interoo{1}{+\infty}$ ;
  - $f'(x) < 0$ sur $\interoo{-1}{1}$ ;
  - $f'(-1) = f'(1) = 0$.

  > **2. Démarche.** Le signe de $f'$ donne les variations de $f$ : $f$ est croissante là où $f'$ est positive, décroissante là où $f'$ est négative. On calcule aussi les valeurs de $f$ en $-1$ et en $1$ pour compléter le tableau.

  **Étape 1 : valeurs aux points où $f'$ s’annule.**

  $$
  \begin{aligned}
  f(-1) &= (-1)^3 - 3 \times (-1) + 1 \\
  &= -1 + 3 + 1 \\
  &= 3,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  f(1) &= 1^3 - 3 \times 1 + 1 \\
  &= 1 - 3 + 1 \\
  &= -1.
  \end{aligned}
  $$

  **Étape 2 : tableau de variations.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 3 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -1 & & \\
  \hline
  \end{array}
  $$

  **Étape 3 : extremums locaux.** En $-1$, $f'$ s’annule en passant du signe $+$ au signe $-$ : $f$ y admet un maximum local. En $1$, $f'$ s’annule en passant du signe $-$ au signe $+$ : $f$ y admet un minimum local.

  **Conclusion.** $f$ est croissante sur $\interof{-\infty}{-1}$, décroissante sur $\interff{-1}{1}$, puis croissante sur $\interfo{1}{+\infty}$. Elle admet un maximum local égal à $3$, atteint en $x = -1$, et un minimum local égal à $-1$, atteint en $x = 1$.

  **À retenir.** Pour étudier les variations d’une fonction : on dérive, on **factorise** la dérivée, on étudie son signe, puis on dresse le tableau. Un extremum local correspond à un point où la dérivée s’annule **en changeant de signe**. Ces extremums sont seulement *locaux* : par exemple, $f(3) = 27 - 9 + 1 = 19$ est bien plus grand que $3$.
---
