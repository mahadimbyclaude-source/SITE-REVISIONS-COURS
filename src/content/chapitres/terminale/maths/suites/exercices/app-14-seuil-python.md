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
  **1.** Comme $-1 < 0,9 < 1$, $\lim\limits_{n \to +\infty} 0,9^n = 0$. Par produit et somme, $\lim\limits_{n \to +\infty} u_n = 80 \times 0 + 20 = 20$.

  **2.** Pour tout $n \in \N$ :

  $$
  u_{n+1} - u_n = 80 \times 0,9^{n+1} - 80 \times 0,9^n = 80 \times 0,9^n \times (0,9 - 1) = -8 \times 0,9^n.
  $$

  Comme $0,9^n > 0$, on a $u_{n+1} - u_n < 0$ : la suite $(u_n)$ est strictement décroissante.

  **3.** On continue tant que la condition cherchée n’est pas réalisée, c’est-à-dire tant que $u_n \geq 20,5$ :

  ```python
  n = 0
  u = 100
  while u >= 20.5:
      n = n + 1
      u = 80 * 0.9 ** n + 20
  print(n)
  ```

  On a $u_0 = 80 + 20 = 100$, ce qui justifie l’initialisation. À la calculatrice, $u_{48} \approx 20,509 \geq 20,5$ et $u_{49} \approx 20,458 < 20,5$. Le programme affiche donc $49$. Comme la suite est décroissante, tous les termes suivants restent aussi inférieurs à $20,5$.
---
