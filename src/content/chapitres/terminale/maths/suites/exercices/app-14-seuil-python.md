---
titre: Chercher un seuil avec Python
type: application
notion: Seuils et algorithmes
difficulte: Moyen
ordre: 14

enonce: |
  Soit $(u_n)$ la suite définie pour tout $n \in \N$ par $u_n = 80 \times 0,9^n + 20$.

  1. Déterminer la limite de la suite $(u_n)$.
  2. Montrer que la suite $(u_n)$ est décroissante.
  3. Compléter le programme Python suivant pour qu’il affiche le plus petit entier $n$ tel que $u_n < 20,5$, puis donner la valeur affichée.

  ```python
  n = 0
  u = 100
  while ...:
      n = n + 1
      u = ...
  print(n)
  ```

indices:
  - |
    Pour la limite, regarde la raison $0,9$ de la suite $(0,9^n)$. Pour le programme, la condition de la boucle est la négation de « $u_n < 20,5$ ».
  - |
    La boucle s’écrit `while u >= 20.5:`. Dans la boucle, après `n = n + 1`, on calcule `u = 80 * 0.9 ** n + 20`. Pour trouver la valeur affichée, compare $u_{48}$ et $u_{49}$ à la calculatrice.

correction: |
  > **1. Démarche.** On repère la partie géométrique $0{,}9^n$, dont on connaît la limite, puis on applique les opérations.

  $-1 < 0{,}9 < 1$, donc $\lim\limits_{n \to +\infty} 0{,}9^n = 0$. Par produit, $80 \times 0{,}9^n$ tend vers $0$. Par somme :

  $$
  \lim_{n \to +\infty} u_n = 0 + 20 = 20.
  $$

  > **2. Démarche.** On étudie le signe de $u_{n+1} - u_n$, en factorisant par $80 \times 0{,}9^n$.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \left(80 \times 0{,}9^{n+1} + 20\right) - \left(80 \times 0{,}9^n + 20\right) \\
  &= 80 \times 0{,}9^n \times 0{,}9 - 80 \times 0{,}9^n \\
  &= 80 \times 0{,}9^n \times (0{,}9 - 1) \\
  &= -8 \times 0{,}9^n.
  \end{aligned}
  $$

  Comme $0{,}9^n > 0$, on a $u_{n+1} - u_n < 0$.

  **Conclusion.** La suite $(u_n)$ est strictement décroissante.

  > **3. Démarche.** On cherche le premier rang où $u_n < 20{,}5$. La boucle doit continuer tant que ce n’est **pas** le cas, donc tant que $u_n \geq 20{,}5$.

  **Étape 1 : programme.** On vérifie d’abord l’initialisation : $u_0 = 80 \times 1 + 20 = 100$. Dans la boucle, on augmente `n`, puis on recalcule `u` avec la formule explicite.

  ```python
  n = 0
  u = 100
  while u >= 20.5:
      n = n + 1
      u = 80 * 0.9 ** n + 20
  print(n)
  ```

  **Étape 2 : valeur affichée.** Avec la calculatrice :

  - $u_{48} \approx 20{,}509$, encore supérieur à $20{,}5$ : la boucle continue ;
  - $u_{49} \approx 20{,}458$, inférieur à $20{,}5$ : la boucle s’arrête.

  La suite est décroissante, donc tous les termes avant $u_{48}$ sont supérieurs à $20{,}5$.

  **Conclusion.** Le programme affiche $49$.

  **À retenir.** On est sûr que la boucle s’arrête, car la suite tend vers $20$, qui est inférieur au seuil $20{,}5$. Avec un seuil de $20$, le programme ne s’arrêterait jamais en théorie.
---
