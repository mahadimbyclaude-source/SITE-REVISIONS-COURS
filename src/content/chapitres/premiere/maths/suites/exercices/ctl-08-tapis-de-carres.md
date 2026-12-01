---
titre: Un tapis troué de carrés
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - suites
  - Puissances (Seconde)
ordre: 8

enonce: |
  On part d’un carré plein de côté $1$ m : c’est l’étape $0$. Pour passer d’une étape à la suivante, on partage **chaque** carré plein en $9$ carrés égaux (une grille de $3 \times 3$), et on retire le carré central. À l’étape $1$, il reste donc $8$ carrés pleins autour d’un trou.

  Pour tout $n \in \N$, on note à l’étape $n$ :

  - $c_n$ le nombre de carrés pleins ;
  - $\ell_n$ la longueur du côté d’un carré plein (en m) ;
  - $A_n$ l’aire totale des carrés pleins (en m²).

  1. Donner $c_0$, $\ell_0$, $A_0$, puis $c_1$, $\ell_1$ et $A_1$.
  2. Montrer que les suites $(c_n)$ et $(\ell_n)$ sont géométriques. Exprimer $c_n$ et $\ell_n$ en fonction de $n$.
  3. En déduire que $A_n = \left(\dfrac{8}{9}\right)^n$ pour tout $n \in \N$.
  4. Étudier le sens de variation de $(A_n)$. Conjecturer le comportement de $c_n$ et de $A_n$ quand $n$ devient très grand. Qu’a-t-on de surprenant ?
  5. À l’aide de la calculatrice, déterminer la première étape à laquelle l’aire des carrés pleins est inférieure à $10\,\%$ de l’aire de départ.
  6. Expliquer pourquoi, en passant de l’étape $k$ à l’étape $k + 1$, on retire exactement $8^k$ carrés. En déduire que le nombre total de carrés retirés à l’issue de l’étape $n$ (pour $n \geq 1$) vaut $T_n = \dfrac{8^n - 1}{7}$, puis calculer $T_4$.
  7. Montrer que l’aire retirée en passant de l’étape $k$ à l’étape $k + 1$ vaut $\dfrac{1}{9}\left(\dfrac{8}{9}\right)^k$. Retrouver ainsi, par une somme, que l’aire totale retirée à l’issue de l’étape $n$ vaut $1 - A_n$.

indices:
  - |
    Suis ce qui arrive à **un seul** carré plein : il donne $8$ carrés pleins, dont le côté est divisé par $3$. L’aire totale vaut (nombre de carrés) $\times$ (aire d’un carré), soit $A_n = c_n \times \ell_n^2$.
  - |
    Pour la question 5, la suite $(A_n)$ est décroissante : cherche à la calculatrice le premier $n$ tel que $\left(\dfrac{8}{9}\right)^n < 0,1$.
  - |
    Pour les questions 6 et 7, on retire un carré central dans chacun des $c_k$ carrés pleins, et ce carré central a pour côté $\dfrac{\ell_k}{3}$. Additionne pour $k$ allant de $0$ à $n - 1$ : il y a $n$ termes.

correction: |
  > **1. Démarche.** On décrit les deux premières étapes concrètement, à partir de l’énoncé, avant de chercher une formule générale.

  À l’étape $0$ : $c_0 = 1$, $\ell_0 = 1$ et $A_0 = 1$.

  À l’étape $1$ : le carré est partagé en $9$ carrés de côté $\dfrac{1}{3}$, et on en retire $1$. Donc $c_1 = 8$, $\ell_1 = \dfrac{1}{3}$ et $A_1 = 8 \times \left(\dfrac{1}{3}\right)^2 = \dfrac{8}{9}$.

  > **2. Démarche.** Pour un motif qui se répète, on regarde ce que devient **un seul** carré plein en passant à l’étape suivante. Ensuite, on applique ce constat à tous les carrés.

  Chaque carré plein de l’étape $n$ est remplacé par $8$ carrés pleins à l’étape $n + 1$, donc $c_{n+1} = 8\,c_n$. La suite $(c_n)$ est géométrique de raison $8$ et de premier terme $c_0 = 1$ : $c_n = 8^n$.

  Le côté des nouveaux carrés est le tiers de celui des anciens, donc $\ell_{n+1} = \dfrac{1}{3}\,\ell_n$. La suite $(\ell_n)$ est géométrique de raison $\dfrac{1}{3}$ et de premier terme $\ell_0 = 1$ : $\ell_n = \left(\dfrac{1}{3}\right)^n$.

  > **3. Démarche.** Tous les carrés pleins ont la même taille, donc l’aire totale est le produit du nombre de carrés par l’aire d’un carré. On termine avec les règles de calcul sur les puissances.

  Pour tout $n \in \N$ :

  $$
  A_n = c_n \times \ell_n^2 = 8^n \times \left(\frac{1}{3}\right)^{2n} = 8^n \times \left(\frac{1}{9}\right)^n = \left(\frac{8}{9}\right)^n.
  $$

  > **4. Démarche.** $(A_n)$ est une suite géométrique : on utilise le tableau du cours (raison et signe du premier terme). Pour conjecturer, on calcule quelques termes de rang élevé.

  La suite $(A_n)$ est géométrique de raison $\dfrac{8}{9}$, avec $0 < \dfrac{8}{9} < 1$, et de premier terme $A_0 = 1 > 0$ : elle est **décroissante**.

  Quand $n$ devient très grand, $c_n = 8^n$ devient aussi grand que l’on veut (par exemple $c_{10} = 1\,073\,741\,824$) : on conjecture $\lim\limits_{n \to +\infty} c_n = +\infty$. En revanche, $A_{50} \approx 0,003$ et $A_{100} \approx 0,000\,008$ : on conjecture $\lim\limits_{n \to +\infty} A_n = 0$.

  Le résultat est surprenant : il y a de plus en plus de carrés pleins, et pourtant leur aire totale se rapproche de $0$.

  > **5. Démarche.** « Inférieure à $10\,\%$ de l’aire de départ » se traduit par $A_n < 0,1 \times A_0$, soit $A_n < 0,1$. La suite étant décroissante, il suffit de trouver le premier rang où elle passe sous $0,1$ : elle y reste ensuite.

  À la calculatrice : $A_{19} = \left(\dfrac{8}{9}\right)^{19} \approx 0,107 \geq 0,1$ et $A_{20} = \left(\dfrac{8}{9}\right)^{20} \approx 0,095 < 0,1$.

  C’est à l’étape $20$ que l’aire devient inférieure à $10\,\%$ de l’aire de départ.

  > **6. Démarche.** On compte les trous créés à chaque étape, puis on les additionne. La somme obtenue est une somme de puissances de $8$ : on reconnaît la somme des termes d’une suite géométrique.

  En passant de l’étape $k$ à l’étape $k + 1$, on retire un carré central dans **chacun** des $c_k$ carrés pleins : on retire donc $c_k = 8^k$ carrés.

  À l’issue de l’étape $n$, on a effectué les passages $0 \to 1$, $1 \to 2$, …, $(n - 1) \to n$, c’est-à-dire $n$ passages. Le nombre total de carrés retirés est donc :

  $$
  T_n = 1 + 8 + 8^2 + \cdots + 8^{n-1} = \frac{1 - 8^n}{1 - 8} = \frac{8^n - 1}{7}.
  $$

  On a appliqué la formule $1 + q + \cdots + q^{m} = \dfrac{1 - q^{m+1}}{1 - q}$ avec $q = 8$ et $m = n - 1$. Vérification : $T_1 = 1$ et $T_2 = 9$ (un grand trou, puis $8$ petits).

  Enfin $T_4 = \dfrac{8^4 - 1}{7} = \dfrac{4095}{7} = 585$.

  > **7. Démarche.** On calcule l’aire d’un trou créé au passage $k \to k + 1$, on multiplie par le nombre de trous, puis on additionne sur tous les passages. On doit retrouver ce qui manque à l’aire de départ, c’est-à-dire $1 - A_n$ : c’est une vérification de cohérence.

  Au passage $k \to k + 1$, on retire $8^k$ carrés de côté $\dfrac{\ell_k}{3} = \left(\dfrac{1}{3}\right)^{k+1}$, donc d’aire $\left(\dfrac{1}{9}\right)^{k+1}$ chacun. L’aire retirée vaut :

  $$
  8^k \times \left(\frac{1}{9}\right)^{k+1} = \frac{1}{9} \times \frac{8^k}{9^k} = \frac{1}{9}\left(\frac{8}{9}\right)^k.
  $$

  L’aire totale retirée à l’issue de l’étape $n$ est la somme de ces aires pour $k$ allant de $0$ à $n - 1$. C’est une somme de $n$ termes d’une suite géométrique de raison $\dfrac{8}{9}$ :

  $$
  \frac{1}{9}\left(1 + \frac{8}{9} + \cdots + \left(\frac{8}{9}\right)^{n-1}\right) = \frac{1}{9} \times \frac{1 - \left(\frac{8}{9}\right)^n}{1 - \frac{8}{9}} = \frac{1}{9} \times 9\left(1 - \left(\frac{8}{9}\right)^n\right) = 1 - A_n.
  $$

  On retrouve bien que l’aire retirée est l’aire de départ ($1$ m²) moins l’aire restante $A_n$.

  **À retenir.** Dans un motif géométrique qui se répète, on suit ce qui arrive à un seul élément : « chaque carré en donne $8$ » et « le côté est divisé par $3$ » donnent des suites géométriques. Les totaux sur plusieurs étapes se calculent avec la somme des termes d’une suite géométrique, en comptant bien le nombre de termes.
---
