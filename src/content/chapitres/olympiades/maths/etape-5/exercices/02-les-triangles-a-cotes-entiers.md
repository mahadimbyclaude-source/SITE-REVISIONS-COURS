---
titre: Les triangles à côtés entiers
type: olympiade
theme: Dénombrement
difficulte: Difficile
duree_estimee: 45
ordre: 2
enonce: |
  On rappelle que trois longueurs sont les côtés d’un triangle (non aplati) quand la plus grande est **strictement** inférieure à la somme des deux autres.

  Soit $n$ un entier strictement positif. On note $T_n$ le nombre de triangles dont les côtés sont des entiers et dont le plus grand côté mesure $n$. On décrit un tel triangle par ses côtés $a \leq b \leq n$.

  1. Faire la liste des triangles pour $n = 4$, puis pour $n = 5$. Donner $T_4$ et $T_5$.
  2. On fixe $n$ et $b$, avec $b \leq n$. Quelles sont les valeurs possibles de $a$ ? Montrer qu’il y en a $2b - n$ si $2b > n$, et aucune sinon.
  3. On suppose que $n$ est pair, $n = 2m$. Montrer que $T_n = m(m + 1)$.
  4. On suppose que $n$ est impair, $n = 2m + 1$. Montrer que $T_n = (m + 1)^2$.
  5. Calculer $T_{2027}$. Existe-t-il un entier $n$ tel que $T_n = 100$ ? tel que $T_n = 1\,000$ ?
indices:
  - |
    Piste générale : comme $n$ est le plus grand côté, la seule condition à vérifier est $a + b > n$. Pour $b$ fixé, écris un encadrement de $a$.
  - |
    Plus précis : on veut $n - b + 1 \leq a \leq b$. De $u$ à $v$, il y a $v - u + 1$ entiers. Pour les questions 3 et 4, additionne les $2b - n$ : ce sont des entiers pairs dans un cas, impairs dans l’autre.
correction: |
  > **1. Démarche.** On fixe $b$, du plus grand au plus petit, et on cherche les valeurs de $a$ avec $a \leq b$ et $a + b > n$.

  Pour $n = 4$ :

  - $b = 4$ : $a = 1$, $2$, $3$ ou $4$ ;
  - $b = 3$ : $a = 2$ ou $3$.

  Pour $n = 5$ :

  - $b = 5$ : $a = 1$, $2$, $3$, $4$ ou $5$ ;
  - $b = 4$ : $a = 2$, $3$ ou $4$ ;
  - $b = 3$ : $a = 3$.

  **Conclusion.** $T_4 = 4 + 2 = 6$ et $T_5 = 5 + 3 + 1 = 9$.

  > **2. Démarche.** On traduit les conditions sur $a$ par un encadrement, puis on compte les entiers.

  **Étape 1 : l’encadrement.** Il faut $a \leq b$ et $a + b > n$, c’est-à-dire $a \geq n - b + 1$. Comme $b \leq n$, on a bien $n - b + 1 \geq 1$. Donc

  $$
  n - b + 1 \leq a \leq b.
  $$

  **Étape 2 : compter.** Le nombre d’entiers est

  $$
  b - (n - b + 1) + 1 = 2b - n.
  $$

  Si $2b \leq n$, alors $n - b + 1 > b$ : il n’y a aucun entier.

  **Conclusion.** Il y a $2b - n$ valeurs de $a$ si $2b > n$, et aucune sinon.

  > **3. Démarche.** On additionne les nombres $2b - n$ pour toutes les valeurs utiles de $b$.

  **Étape 1 : les valeurs de $b$.** Avec $n = 2m$, la condition $2b > 2m$ donne $b \geq m + 1$. Donc $b$ va de $m + 1$ à $2m$.

  **Étape 2 : la somme.** Les nombres $2b - 2m$ valent alors $2$, $4$, …, $2m$ :

  $$
  \begin{aligned}
  T_n &= 2 + 4 + \cdots + 2m \\
  &= 2(1 + 2 + \cdots + m) \\
  &= 2 \times \frac{m(m + 1)}{2} \\
  &= m(m + 1)
  \end{aligned}
  $$

  **Conclusion.** Si $n = 2m$, alors $T_n = m(m + 1)$. On vérifie : $T_4 = 2 \times 3 = 6$.

  > **4. Démarche.** Même méthode, mais on additionne cette fois des nombres impairs.

  **Étape 1 : les valeurs de $b$.** Avec $n = 2m + 1$, la condition $2b > 2m + 1$ donne $b \geq m + 1$. Donc $b$ va de $m + 1$ à $2m + 1$.

  **Étape 2 : la somme.** Les nombres $2b - (2m + 1)$ valent $1$, $3$, …, $2m + 1$. C’est la somme des $m + 1$ premiers nombres impairs, qui vaut $(m + 1)^2$.

  **Conclusion.** Si $n = 2m + 1$, alors $T_n = (m + 1)^2$. On vérifie : $T_5 = 3^2 = 9$.

  > **5. Démarche.** On applique la bonne formule selon la parité de $n$. Pour les deux dernières questions, on teste les deux formules.

  **Étape 1 : $T_{2027}$.** $2\,027 = 2 \times 1\,013 + 1$, donc $m = 1\,013$ et

  $$
  \begin{aligned}
  T_{2027} &= 1\,014^2 \\
  &= 1\,028\,196.
  \end{aligned}
  $$

  **Étape 2 : la valeur $100$.** $100 = 10^2$ : avec $m + 1 = 10$, on a $m = 9$ et $n = 19$.

  **Étape 3 : la valeur $1\,000$.** On a $31^2 = 961$ et $32^2 = 1\,024$ : ce n’est pas un carré. On a aussi $31 \times 32 = 992$ et $32 \times 33 = 1\,056$ : ce n’est pas un produit de deux entiers consécutifs.

  **Conclusion.** $T_{2027} = 1\,028\,196$. On a $T_{19} = 100$, mais aucun entier $n$ ne donne $1\,000$ triangles.

  **À retenir.** Pour compter des objets qui dépendent de deux nombres, on en **fixe un**, on compte l’autre, puis on additionne. Et de $u$ à $v$, il y a $v - u + 1$ entiers : l’oubli du $+ 1$ est l’erreur la plus fréquente.
---
