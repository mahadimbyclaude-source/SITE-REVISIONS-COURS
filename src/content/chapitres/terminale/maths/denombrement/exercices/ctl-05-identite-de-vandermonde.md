---
titre: Filles, garçons et chemins
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - denombrement
ordre: 5

enonce: |
  Dans tout l’exercice, on convient que $\dbinom{a}{b} = 0$ lorsque $b > a$.

  **Partie A. Former un comité**

  Un club compte $m$ filles et $n$ garçons. On veut former un comité de $p$ personnes, avec $p \leq m + n$.

  1. Combien de comités peut-on former au total ?
  2. Soit $k$ un entier entre $0$ et $p$. Combien de comités comportent exactement $k$ filles ?
  3. En déduire l’**identité de Vandermonde** :
     $$
     \sum_{k=0}^{p} \binom{m}{k}\binom{n}{p - k} = \binom{m + n}{p}.
     $$
  4. Vérifier cette identité pour $m = 3$, $n = 4$ et $p = 3$.
  5. En utilisant la symétrie des coefficients binomiaux, en déduire que, pour tout entier $n \geq 1$,
     $$
     \sum_{k=0}^{n} \binom{n}{k}^2 = \binom{2n}{n}.
     $$
     Vérifier pour $n = 4$.

  **Partie B. Une autre preuve avec des chemins**

  On considère les chemins d’un quadrillage allant du point $O(0\,;\,0)$ au point $B(n\,;\,n)$ par des pas d’une unité vers la droite ou vers le haut.

  6. Combien y a-t-il de tels chemins ?
  7. Justifier que tout chemin passe par exactement un point de la forme $C_k(k\,;\,n - k)$, avec $0 \leq k \leq n$.
  8. Combien de chemins passent par $C_k$ ? Retrouver ainsi le résultat de la question 5.
  9. Pour $n = 4$, on choisit un chemin au hasard. Quelle est la probabilité qu’il passe par le point $(2\,;\,2)$ ?

indices:
  - |
    Question 2 : choisis les $k$ filles parmi $m$, **puis** les $p - k$ garçons parmi $n$. Question 3 : les comités se répartissent selon leur nombre de filles, en cas disjoints. Question 5 : prends $m = n$ et $p = n$, puis utilise $\dbinom{n}{n - k} = \dbinom{n}{k}$.
  - |
    Question 7 : la somme des coordonnées augmente de $1$ à chaque pas, de $0$ à $2n$ ; elle vaut donc $n$ pour un seul point du chemin. Question 8 : de $O$ à $C_k$, il faut $k$ pas vers la droite parmi $n$ pas ; de $C_k$ à $B$, il faut $n - k$ pas vers la droite parmi $n$ pas.

correction: |
  > **1. Démarche.** Un comité est un ensemble de $p$ personnes parmi $m + n$.

  $\dbinom{m + n}{p}$ comités.

  > **2. Démarche.** Deux choix successifs indépendants : les filles, puis les garçons.

  $\dbinom{m}{k}\dbinom{n}{p - k}$ comités (ce nombre est nul s’il n’y a pas assez de filles ou de garçons, conformément à la convention).

  > **3. Démarche.** Principe additif : chaque comité a un nombre de filles bien déterminé, entre $0$ et $p$, donc les cas « $k$ filles » sont disjoints et couvrent tous les comités.

  En additionnant les nombres de la question 2 pour $k$ allant de $0$ à $p$, on obtient le nombre total de la question 1 : c’est l’identité de Vandermonde.

  > **4. Démarche.** On calcule chaque terme.

  $\dbinom{3}{0}\dbinom{4}{3} + \dbinom{3}{1}\dbinom{4}{2} + \dbinom{3}{2}\dbinom{4}{1} + \dbinom{3}{3}\dbinom{4}{0} = 4 + 18 + 12 + 1 = 35$, et $\dbinom{7}{3} = 35$.

  > **5. Démarche.** On applique l’identité avec $m = n$ et $p = n$, puis on transforme chaque facteur avec la symétrie.

  $\displaystyle\sum_{k=0}^{n} \binom{n}{k}\binom{n}{n - k} = \binom{2n}{n}$, et $\dbinom{n}{n - k} = \dbinom{n}{k}$, d’où le résultat.

  Pour $n = 4$ : $1^2 + 4^2 + 6^2 + 4^2 + 1^2 = 1 + 16 + 36 + 16 + 1 = 70$, et $\dbinom{8}{4} = 70$.

  > **6. Démarche.** Un chemin est un mot de $2n$ pas dont $n$ vers le haut : on choisit les positions de ces pas.

  $\dbinom{2n}{n}$ chemins.

  > **7. Démarche.** On suit la somme des coordonnées du point courant le long du chemin.

  À chaque pas, l’une des coordonnées augmente de $1$ : la somme $x + y$ augmente de $1$. Elle passe donc par toutes les valeurs entières de $0$ (en $O$) à $2n$ (en $B$), chacune une seule fois. Le chemin passe ainsi par exactement un point tel que $x + y = n$, c’est-à-dire un point $C_k(k\,;\,n - k)$, avec $0 \leq k \leq n$.

  > **8. Démarche.** Principe multiplicatif (avant et après $C_k$), puis principe additif sur $k$, grâce à la question 7.

  De $O$ à $C_k$ : $n$ pas dont $k$ vers la droite, soit $\dbinom{n}{k}$ chemins. De $C_k$ à $B$ : $n$ pas dont $n - k$ vers la droite, soit $\dbinom{n}{n - k} = \dbinom{n}{k}$ chemins. Donc $\dbinom{n}{k}^2$ chemins passent par $C_k$.

  D’après la question 7, les ensembles de chemins passant par $C_0$, …, $C_n$ sont disjoints et contiennent tous les chemins : $\displaystyle\sum_{k=0}^{n} \binom{n}{k}^2 = \binom{2n}{n}$.

  > **9. Démarche.** Le point $(2\,;\,2)$ est $C_2$ pour $n = 4$ : cas favorables sur cas possibles.

  $P = \dfrac{\dbinom{4}{2}^2}{\dbinom{8}{4}} = \dfrac{36}{70} = \dfrac{18}{35} \approx 0,51$.

  **À retenir.** Une identité entre coefficients binomiaux se démontre souvent en comptant un même ensemble de deux façons : globalement d’un côté, en le découpant en cas disjoints de l’autre. Un même résultat peut avoir plusieurs preuves combinatoires (comités, chemins).
---
