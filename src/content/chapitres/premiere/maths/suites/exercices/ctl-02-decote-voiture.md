---
titre: Décote d’un véhicule
type: controle
difficulte: Moyen
duree_estimee: 25
chapitres_mobilises:
  - suites
  - Pourcentages (Seconde)
ordre: 2

enonce: |
  Un véhicule neuf coûte $10\,000$ euros. Chaque année, sa valeur diminue de $20\,\%$. On note $v_n$ sa valeur (en euros) au bout de $n$ années, avec $v_0 = 10\,000$.

  1. Justifier que $v_{n+1} = 0,8\,v_n$. Quelle est la nature de la suite $(v_n)$ ?
  2. Exprimer $v_n$ en fonction de $n$, puis calculer $v_2$ et $v_3$.
  3. Étudier le sens de variation de $(v_n)$.
  4. On souhaite déterminer la première année où la valeur du véhicule passe sous $4000$ euros. Compléter le programme suivant puis donner la valeur affichée.

  ```python
  n = 0
  v = 10000
  while ...:
      v = ...
      n = n + 1
  print(n)
  ```

  5. Calculer la somme $v_0 + v_1 + v_2 + v_3 + v_4$.

indices:
  - |
    Diminuer de $20\,\%$ revient à multiplier par $1 - \dfrac{20}{100}$.
  - |
    $v_n = v_0 \times q^n$ avec $q = 0,8$. Pour la question 4, la boucle continue tant que $v \geq 4000$.
  - |
    Pour la question 5, utilise la formule de la somme d’une suite géométrique avec $5$ termes : $v_0 \times \dfrac{1 - q^5}{1 - q}$.

correction: |
  > **1. Démarche.** Une diminution de $20\,\%$ se traduit par un coefficient multiplicateur. On obtient ainsi $v_{n+1}$ en fonction de $v_n$.

  Diminuer de $20\,\%$, c’est multiplier par $1 - \dfrac{20}{100} = 0{,}8$. La valeur au bout de $n + 1$ années est donc la valeur au bout de $n$ années multipliée par $0{,}8$ : pour tout $n \in \N$, $v_{n+1} = 0{,}8\,v_n$.

  **Conclusion.** On multiplie toujours par le même nombre : $(v_n)$ est une suite **géométrique** de raison $q = 0{,}8$ et de premier terme $v_0 = 10\,000$.

  > **2. Démarche.** On applique la formule $v_n = v_0 \times q^n$, puis on remplace $n$ par $2$ et par $3$.

  Pour tout $n \in \N$, $v_n = 10\,000 \times 0{,}8^n$. On calcule $0{,}8^2 = 0{,}64$ et $0{,}8^3 = 0{,}64 \times 0{,}8 = 0{,}512$. Donc

  $$
  v_2 = 10\,000 \times 0{,}64 = 6\,400,
  $$

  $$
  v_3 = 10\,000 \times 0{,}512 = 5\,120.
  $$

  **Conclusion.** Le véhicule vaut $6\,400$ euros au bout de $2$ ans et $5\,120$ euros au bout de $3$ ans.

  > **3. Démarche.** On étudie le signe de $v_{n+1} - v_n$, en utilisant la relation $v_{n+1} = 0{,}8\,v_n$.

  Pour tout $n \in \N$ :

  $$
  v_{n+1} - v_n = 0{,}8\,v_n - v_n = -0{,}2\,v_n.
  $$

  Or $v_n = 10\,000 \times 0{,}8^n > 0$, donc $-0{,}2\,v_n < 0$.

  **Conclusion.** La suite $(v_n)$ est strictement décroissante : la valeur du véhicule baisse chaque année.

  > **4. Démarche.** On cherche le premier rang où $v_n < 4\,000$. La boucle doit donc continuer **tant que** $v_n \geq 4\,000$, qui est la condition contraire.

  À chaque tour, on multiplie `v` par $0{,}8$ et on augmente `n` de $1$ :

  ```python
  n = 0
  v = 10000
  while v >= 4000:
      v = 0.8 * v
      n = n + 1
  print(n)
  ```

  Pour trouver la valeur affichée, on continue les calculs à partir de $v_3 = 5\,120$ :

  - $v_4 = 0{,}8 \times 5\,120 = 4\,096$, qui est encore supérieur ou égal à $4\,000$ : la boucle continue ;
  - $v_5 = 0{,}8 \times 4\,096 = 3\,276{,}8$, qui est inférieur à $4\,000$ : la boucle s’arrête.

  **Conclusion.** Le programme affiche $5$ : c’est au bout de $5$ ans que la valeur du véhicule passe sous $4\,000$ euros.

  > **5. Démarche.** C’est la somme de termes consécutifs d’une suite géométrique : $\text{premier terme} \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$.

  De $v_0$ à $v_4$, il y a $5$ termes. Avec $0{,}8^5 = 0{,}32768$ :

  $$
  \begin{aligned}
  v_0 + v_1 + \cdots + v_4 &= 10\,000 \times \frac{1 - 0{,}8^5}{1 - 0{,}8} \\
  &= 10\,000 \times \frac{0{,}67232}{0{,}2} \\
  &= 10\,000 \times 3{,}3616 \\
  &= 33\,616.
  \end{aligned}
  $$

  *Vérification directe :* $10\,000 + 8\,000 + 6\,400 + 5\,120 + 4\,096 = 33\,616$.

  **À retenir.** Une évolution répétée en pourcentage donne toujours une suite géométrique, dont la raison est le coefficient multiplicateur. Pour une baisse de $20\,\%$, la raison est $0{,}8$, et surtout pas $0{,}2$.
---
