---
titre: Sens de variation des suites arithmétiques et géométriques
type: application
notion: Sens de variation
difficulte: Facile
ordre: 11

enonce: |
  Donner le sens de variation de chacune des suites suivantes (définies sur $\N$), en justifiant.

  1. $(u_n)$ arithmétique de raison $r = -0,5$.
  2. $(v_n)$ géométrique de premier terme $v_0 = 5$ et de raison $q = 1,2$.
  3. $(w_n)$ géométrique de premier terme $w_0 = -4$ et de raison $q = \dfrac{1}{2}$.
  4. $(t_n)$ géométrique de premier terme $t_0 = 1$ et de raison $q = -2$.

indices:
  - |
    Pour une suite arithmétique, tout dépend du signe de la raison. Pour une suite géométrique, regarde la raison **et** le signe du premier terme.
  - |
    Pour la troisième suite, calcule $w_1$ et compare à $w_0$. Pour la quatrième, écris les premiers termes.

correction: |
  > **1. Démarche.** Pour une suite arithmétique, $u_{n+1} - u_n = r$ : le sens de variation dépend seulement du signe de la raison.

  Pour tout $n \in \N$, $u_{n+1} - u_n = r = -0{,}5 < 0$.

  **Conclusion.** $(u_n)$ est strictement décroissante.

  > **2. Démarche.** Pour une suite géométrique, on factorise la différence : $v_{n+1} - v_n = v_0 q^{n+1} - v_0 q^n = v_0\,q^n(q - 1)$. On étudie le signe de chaque facteur.

  Ici, $v_0 = 5 > 0$ ; $q^n = 1{,}2^n > 0$ ; $q - 1 = 0{,}2 > 0$. Le produit de trois nombres strictement positifs est strictement positif, donc $v_{n+1} - v_n > 0$ pour tout $n \in \N$.

  **Conclusion.** $(v_n)$ est strictement croissante.

  > **3. Démarche.** On utilise la même factorisation, en faisant attention au premier terme, qui est négatif.

  $w_{n+1} - w_n = w_0\,q^n(q - 1)$, avec

  - $w_0 = -4 < 0$ ;
  - $q^n = \left(\dfrac{1}{2}\right)^n > 0$ ;
  - $q - 1 = -\dfrac{1}{2} < 0$.

  Il y a deux facteurs négatifs, donc le produit est strictement positif : $w_{n+1} - w_n > 0$.

  **Conclusion.** $(w_n)$ est strictement croissante. *Vérification :* $w_0 = -4$, $w_1 = -2$, $w_2 = -1$ : les termes augmentent bien.

  > **4. Démarche.** La raison est négative : on calcule les premiers termes pour voir ce qui se passe.

  $t_0 = 1$, $t_1 = 1 \times (-2) = -2$, $t_2 = -2 \times (-2) = 4$, $t_3 = 4 \times (-2) = -8$. Les termes changent de signe à chaque étape :

  - $t_1 < t_0$, donc la suite n’est pas croissante ;
  - $t_2 > t_1$, donc la suite n’est pas décroissante.

  **Conclusion.** $(t_n)$ n’est **pas monotone**.

  **À retenir.** « $q > 1$, donc la suite est croissante » n’est vrai que si le premier terme est **positif**. Avec un premier terme négatif, tout est inversé. Avec une raison négative, la suite n’est jamais monotone (sauf si elle est nulle).
---
