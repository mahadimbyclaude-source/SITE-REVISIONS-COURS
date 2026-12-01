---
titre: Combien de carrés sur un échiquier
type: controle
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - suites
  - Calcul littéral (Seconde)
ordre: 10

enonce: |
  Pour tout entier $n \geq 1$, on note $S_n = 1^2 + 2^2 + \cdots + n^2$ la somme des carrés des $n$ premiers entiers non nuls.

  **Partie A. Une formule pour $S_n$.**

  1. Calculer $S_1$, $S_2$, $S_3$ et $S_4$.
  2. Développer $(k + 1)^3$, et en déduire que, pour tout réel $k$, $(k + 1)^3 - k^3 = 3k^2 + 3k + 1$.
  3. En écrivant cette égalité pour $k = 1$, $2$, …, $n$, puis en additionnant membre à membre, montrer que :

     $$
     (n + 1)^3 - 1 = 3S_n + \frac{3n(n + 1)}{2} + n.
     $$

  4. Vérifier que $(n + 1)^3 - 1 - n = n(n + 1)(n + 2)$, puis en déduire que $S_n = \dfrac{n(n + 1)(2n + 1)}{6}$. Contrôler avec $n = 4$.
  5. Étudier le sens de variation de la suite $(S_n)$.

  **Partie B. Les carrés d’un échiquier.**

  Un échiquier est un quadrillage de $8 \times 8$ cases. On cherche le nombre total de carrés de toutes tailles dont les côtés suivent les lignes du quadrillage : carrés de $1 \times 1$ case, de $2 \times 2$ cases, …, jusqu’à l’échiquier entier.

  6. Combien y a-t-il de carrés de $8 \times 8$ cases ? de $7 \times 7$ cases ? Montrer que, pour tout entier $k$ entre $1$ et $8$, il y a $(9 - k)^2$ carrés de $k \times k$ cases.
  7. En déduire le nombre total de carrés sur un échiquier.
  8. On considère maintenant un quadrillage de $n \times n$ cases. Combien contient-il de carrés au total ? Quelle est la plus petite valeur de $n$ pour laquelle ce nombre dépasse $1000$ ?

indices:
  - |
    Question 3 : à gauche, les termes $2^3$, $3^3$, …, $n^3$ apparaissent une fois avec le signe $+$ et une fois avec le signe $-$. À droite, regroupe les $k^2$, les $k$ et les $1$ : la somme $1 + 2 + \cdots + n$ vaut $\dfrac{n(n + 1)}{2}$.
  - |
    Question 4 : isole $3S_n$, puis factorise le membre de droite par $n(n + 1)$.
  - |
    Question 6 : un carré de $k \times k$ cases est repéré par la position de sa case en haut à gauche. Combien de colonnes possibles pour cette case, pour que le carré ne dépasse pas de l’échiquier ? Et combien de lignes ?

correction: |
  **Partie A.**

  > **1. Démarche.** On calcule les premières sommes à la main : elles serviront à vérifier la formule à la fin.

  $S_1 = 1$, $S_2 = 1 + 4 = 5$, $S_3 = 5 + 9 = 14$ et $S_4 = 14 + 16 = 30$.

  > **2. Démarche.** On développe $(k + 1)^3 = (k + 1)^2(k + 1)$ en deux étapes, avec l’identité remarquable $(k + 1)^2 = k^2 + 2k + 1$.

  $$
  (k + 1)^3 = \left(k^2 + 2k + 1\right)(k + 1) = k^3 + k^2 + 2k^2 + 2k + k + 1 = k^3 + 3k^2 + 3k + 1.
  $$

  En retranchant $k^3$ : $(k + 1)^3 - k^3 = 3k^2 + 3k + 1$.

  > **3. Démarche.** L’égalité de la question 2 fait apparaître $k^2$, donc $S_n$ quand on additionne. À gauche, on a des **différences** de cubes consécutifs : en additionnant, presque tous les termes vont se simplifier.

  On écrit l’égalité pour $k = 1$, $2$, …, $n$ :

  $$
  \begin{aligned}
  2^3 - 1^3 &= 3 \times 1^2 + 3 \times 1 + 1 \\
  3^3 - 2^3 &= 3 \times 2^2 + 3 \times 2 + 1 \\
  &\;\;\vdots \\
  (n + 1)^3 - n^3 &= 3 \times n^2 + 3 \times n + 1
  \end{aligned}
  $$

  - À gauche, en additionnant, $2^3$, $3^3$, …, $n^3$ apparaissent chacun une fois avec $+$ et une fois avec $-$ : ils s’éliminent. Il reste $(n + 1)^3 - 1^3 = (n + 1)^3 - 1$.
  - À droite, on regroupe les termes de même nature : $3\left(1^2 + \cdots + n^2\right) + 3(1 + \cdots + n) + (1 + \cdots + 1)$, où le dernier groupe contient $n$ fois le nombre $1$. Cela donne $3S_n + 3 \times \dfrac{n(n + 1)}{2} + n$.

  On obtient bien $(n + 1)^3 - 1 = 3S_n + \dfrac{3n(n + 1)}{2} + n$.

  > **4. Démarche.** On isole $3S_n$. Pour simplifier sans tout développer, on cherche un facteur commun : ici $n(n + 1)$ apparaît dans les deux morceaux.

  D’une part, $(n + 1)^3 - 1 - n = n^3 + 3n^2 + 3n + 1 - 1 - n = n^3 + 3n^2 + 2n$. D’autre part, $n(n + 1)(n + 2) = n\left(n^2 + 3n + 2\right) = n^3 + 3n^2 + 2n$. Les deux expressions sont égales.

  D’après la question 3 :

  $$
  3S_n = (n + 1)^3 - 1 - n - \frac{3n(n + 1)}{2} = n(n + 1)(n + 2) - \frac{3}{2}\,n(n + 1).
  $$

  On factorise par $n(n + 1)$ :

  $$
  3S_n = n(n + 1)\left(n + 2 - \frac{3}{2}\right) = n(n + 1) \times \frac{2n + 1}{2}.
  $$

  En divisant par $3$ :

  $$
  S_n = \frac{n(n + 1)(2n + 1)}{6}.
  $$

  Contrôle : pour $n = 4$, $\dfrac{4 \times 5 \times 9}{6} = 30$, ce qui correspond bien à $S_4$.

  > **5. Démarche.** Passer de $S_n$ à $S_{n+1}$, c’est ajouter un terme : la différence $S_{n+1} - S_n$ est très simple.

  Pour tout $n \geq 1$, $S_{n+1} - S_n = (n + 1)^2 > 0$. La suite $(S_n)$ est **strictement croissante**.

  **Partie B.**

  > **6. Démarche.** Pour compter des carrés d’une taille donnée, on les repère par la position d’une case particulière (celle en haut à gauche). On compte les positions possibles en colonne, puis en ligne, et on multiplie.

  Il y a un seul carré de $8 \times 8$ cases : l’échiquier lui-même. Un carré de $7 \times 7$ cases peut commencer dans la colonne $1$ ou $2$, et dans la ligne $1$ ou $2$ : il y en a $2 \times 2 = 4$.

  En général, un carré de $k \times k$ cases dont la case en haut à gauche est dans la colonne $c$ occupe les colonnes $c$ à $c + k - 1$. Il ne dépasse pas si $c + k - 1 \leq 8$, soit $c \leq 9 - k$ : il y a $9 - k$ colonnes possibles. De même, il y a $9 - k$ lignes possibles. Chaque choix d’une colonne et d’une ligne donne un carré différent, donc il y a $(9 - k)^2$ carrés de $k \times k$ cases.

  > **7. Démarche.** On additionne les nombres trouvés pour chaque taille, et on reconnaît une somme de carrés : on peut utiliser la formule de la partie A.

  Pour $k = 1$, $2$, …, $8$, les nombres de carrés sont $8^2$, $7^2$, …, $1^2$. Le total est :

  $$
  8^2 + 7^2 + \cdots + 1^2 = S_8 = \frac{8 \times 9 \times 17}{6} = 204.
  $$

  Un échiquier contient $204$ carrés.

  > **8. Démarche.** Le raisonnement de la question 6 marche pour n’importe quelle taille de quadrillage : on remplace $8$ par $n$. Pour le seuil, on utilise que $(S_n)$ est croissante.

  Dans un quadrillage de $n \times n$ cases, il y a $(n + 1 - k)^2$ carrés de $k \times k$ cases, pour $k$ allant de $1$ à $n$. Le total vaut $n^2 + (n - 1)^2 + \cdots + 1^2 = S_n = \dfrac{n(n + 1)(2n + 1)}{6}$.

  On cherche le plus petit $n$ tel que $S_n > 1000$. On calcule $S_{13} = \dfrac{13 \times 14 \times 27}{6} = 819 \leq 1000$ et $S_{14} = \dfrac{14 \times 15 \times 29}{6} = 1015 > 1000$. Comme $(S_n)$ est croissante, la plus petite valeur est $n = 14$.

  **À retenir.** Pour calculer une somme dont on ne connaît pas la formule, on peut utiliser des différences qui se simplifient en cascade. Pour un problème de dénombrement, on compte cas par cas (ici, taille par taille), puis on additionne : une somme de termes apparaît naturellement.
---
