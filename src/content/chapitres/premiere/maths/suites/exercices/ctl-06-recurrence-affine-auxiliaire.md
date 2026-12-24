---
titre: Une récurrence avec suite auxiliaire
type: controle
difficulte: Très difficile
duree_estimee: 40
chapitres_mobilises:
  - suites
  - Puissances (Seconde)
ordre: 6

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 2$ et, pour tout $n \in \N$, $u_{n+1} = 3u_n - 2n - 1$. On pose $v_n = u_n - n - 1$.

  1. Calculer $u_1$, $u_2$ et $u_3$.
  2. Montrer que $(v_n)$ est géométrique. Préciser sa raison et son premier terme.
  3. En déduire que $u_n = 3^n + n + 1$ pour tout $n \in \N$.
  4. Montrer que $(u_n)$ est strictement croissante.
  5. Montrer que $u_0 + u_1 + \cdots + u_n = \dfrac{3^{n+1} - 1}{2} + \dfrac{(n+1)(n+2)}{2}$.
  6. Compléter le programme suivant pour qu’il affiche le plus petit entier $n$ tel que $u_n > 1000$, puis donner la valeur affichée.

  ```python
  n = 0
  u = 2
  while ...:
      u = ...
      n = n + 1
  print(n)
  ```

indices:
  - |
    Pour la question 2, exprime $v_{n+1}$ à l’aide de $u_{n+1}$, puis remplace $u_{n+1}$ par sa définition et fais apparaître $v_n$.
  - |
    $v_{n+1} = u_{n+1} - (n+1) - 1 = 3u_n - 3n - 3$. Factorise par $3$ et reconnais $v_n$.
  - |
    Pour la question 5, sépare la somme en deux : la somme des $3^k$ (géométrique) et la somme des $k + 1$ (somme des premiers entiers).
  - |
    Pour le programme de la question 6, dans la boucle on utilise $n$ **avant** de l’augmenter : la mise à jour de $u$ doit venir avant $n = n + 1$.

correction: |
  > **1. Démarche.** On calcule les termes l’un après l’autre. Attention : la relation contient $n$, qui est le rang du terme **de départ**.

  - Avec $n = 0$ : $u_1 = 3u_0 - 2 \times 0 - 1 = 6 - 0 - 1 = 5$.
  - Avec $n = 1$ : $u_2 = 3u_1 - 2 \times 1 - 1 = 15 - 2 - 1 = 12$.
  - Avec $n = 2$ : $u_3 = 3u_2 - 2 \times 2 - 1 = 36 - 4 - 1 = 31$.

  > **2. Démarche.** On exprime $v_{n+1}$ en fonction de $v_n$. Dans la définition $v_n = u_n - n - 1$, on remplace **tous** les $n$ par $n + 1$.

  **Étape 1 : calcul de $v_{n+1}$.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  v_{n+1} &= u_{n+1} - (n + 1) - 1 \\
  &= (3u_n - 2n - 1) - n - 2 \\
  &= 3u_n - 3n - 3 \\
  &= 3(u_n - n - 1) \\
  &= 3v_n.
  \end{aligned}
  $$

  **Étape 2 : premier terme.** $v_0 = u_0 - 0 - 1 = 2 - 1 = 1$.

  **Conclusion.** $(v_n)$ est géométrique, de raison $3$ et de premier terme $1$.

  > **3. Démarche.** On écrit la formule explicite de $(v_n)$, puis on revient à $u_n = v_n + n + 1$.

  Pour tout $n \in \N$, $v_n = 1 \times 3^n = 3^n$. Or $v_n = u_n - n - 1$, donc

  $$
  u_n = v_n + n + 1 = 3^n + n + 1.
  $$

  *Vérification :* pour $n = 3$, $27 + 3 + 1 = 31$, ce qui correspond bien à $u_3$.

  > **4. Démarche.** On calcule $u_{n+1} - u_n$ avec la formule explicite.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= (3^{n+1} + n + 2) - (3^n + n + 1) \\
  &= 3 \times 3^n - 3^n + 1 \\
  &= 2 \times 3^n + 1.
  \end{aligned}
  $$

  Comme $3^n > 0$, on a $2 \times 3^n + 1 > 0$.

  **Conclusion.** La suite $(u_n)$ est strictement croissante.

  > **5. Démarche.** Chaque terme s’écrit $u_k = 3^k + (k + 1)$. On regroupe d’un côté les puissances de $3$ (somme géométrique), de l’autre les entiers (somme arithmétique).

  **Étape 1 : on sépare la somme.**

  $$
  \begin{aligned}
  u_0 + \cdots + u_n = {} & \left(3^0 + 3^1 + \cdots + 3^n\right) \\
  & + \left(1 + 2 + \cdots + (n + 1)\right).
  \end{aligned}
  $$

  **Étape 2 : somme géométrique,** de raison $3$, avec $n + 1$ termes et un premier terme égal à $1$ :

  $$
  \begin{aligned}
  1 + 3 + \cdots + 3^n &= \frac{1 - 3^{n+1}}{1 - 3} \\
  &= \frac{3^{n+1} - 1}{2}.
  \end{aligned}
  $$

  **Étape 3 : somme des entiers** de $1$ à $n + 1$. On utilise $1 + 2 + \cdots + N = \dfrac{N(N + 1)}{2}$ avec $N = n + 1$ :

  $$
  1 + 2 + \cdots + (n + 1) = \frac{(n + 1)(n + 2)}{2}.
  $$

  **Conclusion.** Pour tout $n \in \N$ :

  $$
  u_0 + \cdots + u_n = \frac{3^{n+1} - 1}{2} + \frac{(n + 1)(n + 2)}{2}.
  $$

  *Vérification pour $n = 2$ :* $2 + 5 + 12 = 19$ et $\dfrac{27 - 1}{2} + \dfrac{3 \times 4}{2} = 13 + 6 = 19$.

  > **6. Démarche.** On continue tant que $u_n \leq 1\,000$. Dans la boucle, l’ordre des deux instructions est important : le calcul de `u` utilise l’**ancienne** valeur de `n`.

  ```python
  n = 0
  u = 2
  while u <= 1000:
      u = 3 * u - 2 * n - 1
      n = n + 1
  print(n)
  ```

  Si l’on écrivait `n = n + 1` avant le calcul de `u`, le programme utiliserait un mauvais rang et donnerait des termes faux.

  Pour trouver la valeur affichée, on utilise la formule de la question 3 :

  - $u_6 = 3^6 + 6 + 1 = 729 + 7 = 736 \leq 1\,000$ ;
  - $u_7 = 3^7 + 7 + 1 = 2\,187 + 8 = 2\,195 > 1\,000$.

  La suite est croissante, donc $7$ est le premier rang qui convient.

  **Conclusion.** Le programme affiche $7$.

  **À retenir.** Dans une suite auxiliaire qui contient $n$, comme $v_n = u_n - n - 1$, on n’oublie pas de remplacer aussi ce $n$ par $n + 1$. Dans un programme, on calcule le nouveau terme **avant** d’augmenter le compteur.
---
