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

  On choisit $p$ personnes parmi les $m + n$ membres du club, sans ordre.

  **Conclusion.** On peut former $\dbinom{m + n}{p}$ comités.

  > **2. Démarche.** Deux choix successifs indépendants : les filles, puis les garçons.

  **Étape 1 : les filles.** On en choisit $k$ parmi $m$ : $\dbinom{m}{k}$ possibilités.

  **Étape 2 : les garçons.** Il reste $p - k$ places, à choisir parmi $n$ garçons : $\dbinom{n}{p - k}$ possibilités.

  **Conclusion.** $\dbinom{m}{k}\dbinom{n}{p - k}$ comités comportent exactement $k$ filles. S’il n’y a pas assez de filles ou de garçons, ce nombre est nul : c’est le rôle de la convention.

  > **3. Démarche.** Principe additif : chaque comité a un nombre de filles bien déterminé, entre $0$ et $p$, donc les cas « $k$ filles » sont disjoints et couvrent tous les comités.

  **Étape 1 : cas disjoints.** Un comité a un nombre de filles bien déterminé, compris entre $0$ et $p$. Les cas « $k$ filles », pour $k$ allant de $0$ à $p$, sont donc disjoints et couvrent tous les comités.

  **Étape 2 : deux façons de compter.**

  - En additionnant les cas de la question 2, on trouve $\displaystyle\sum_{k=0}^{p} \binom{m}{k}\binom{n}{p - k}$ comités.
  - D’après la question 1, il y en a $\dbinom{m + n}{p}$.

  **Conclusion.** Les deux nombres sont égaux : c’est l’identité de Vandermonde.

  > **4. Démarche.** On calcule chaque terme.

  **Étape 1 : membre de gauche.** On calcule chaque terme :

  | $k$ | $0$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- | --- |
  | $\dbinom{3}{k}$ | $1$ | $3$ | $3$ | $1$ |
  | $\dbinom{4}{3 - k}$ | $4$ | $6$ | $4$ | $1$ |
  | produit | $4$ | $18$ | $12$ | $1$ |

  La somme vaut $4 + 18 + 12 + 1 = 35$.

  **Étape 2 : membre de droite.** $\dbinom{7}{3} = \dfrac{7 \times 6 \times 5}{6} = 35$.

  **Conclusion.** Les deux membres sont égaux : l’identité est vérifiée.

  > **5. Démarche.** On applique l’identité avec $m = n$ et $p = n$, puis on transforme chaque facteur avec la symétrie.

  **Étape 1 : identité avec $m = n$ et $p = n$.**

  $$
  \sum_{k=0}^{n} \binom{n}{k}\binom{n}{n - k} = \binom{2n}{n}.
  $$

  **Étape 2 : symétrie.** $\dbinom{n}{n - k} = \dbinom{n}{k}$, donc chaque produit vaut $\dbinom{n}{k}^2$.

  **Conclusion.** $\displaystyle\sum_{k=0}^{n} \binom{n}{k}^2 = \binom{2n}{n}$.

  *Vérification pour $n = 4$ :* $1^2 + 4^2 + 6^2 + 4^2 + 1^2 = 1 + 16 + 36 + 16 + 1 = 70$, et $\dbinom{8}{4} = 70$.

  > **6. Démarche.** Un chemin est un mot de $2n$ pas dont $n$ vers le haut : on choisit les positions de ces pas.

  Pour aller de $O$ à $B$, il faut $n$ pas vers la droite et $n$ pas vers le haut, soit $2n$ pas. On choisit les positions des $n$ pas vers le haut parmi les $2n$.

  **Conclusion.** Il y a $\dbinom{2n}{n}$ chemins.

  > **7. Démarche.** On suit la somme des coordonnées du point courant le long du chemin.

  **Étape 1 : effet d’un pas.** À chaque pas, une seule des deux coordonnées augmente de $1$. La somme $x + y$ augmente donc de $1$ exactement.

  **Étape 2 : valeurs prises.** Cette somme vaut $0$ en $O$ et $2n$ en $B$. Elle passe par toutes les valeurs entières entre $0$ et $2n$, chacune une seule fois. En particulier, elle vaut $n$ une seule fois.

  **Conclusion.** Chaque chemin passe par exactement un point tel que $x + y = n$, c’est-à-dire un point $C_k(k\,;\,n - k)$ avec $0 \leq k \leq n$.

  > **8. Démarche.** Principe multiplicatif (avant et après $C_k$), puis principe additif sur $k$, grâce à la question 7.

  **Étape 1 : de $O$ à $C_k$.** Il y a $n$ pas, dont $k$ vers la droite : $\dbinom{n}{k}$ chemins.

  **Étape 2 : de $C_k$ à $B$.** Il y a $n$ pas, dont $n - k$ vers la droite : $\dbinom{n}{n - k} = \dbinom{n}{k}$ chemins.

  **Étape 3 : produit.** $\dbinom{n}{k} \times \dbinom{n}{k} = \dbinom{n}{k}^2$ chemins passent par $C_k$.

  **Étape 4 : somme.** D’après la question 7, chaque chemin passe par un seul des points $C_0, C_1, \dots, C_n$. En additionnant, on compte chaque chemin une fois.

  **Conclusion.** $\displaystyle\sum_{k=0}^{n} \binom{n}{k}^2$ est le nombre total de chemins, c’est-à-dire $\dbinom{2n}{n}$. On retrouve le résultat de la question 5.

  > **9. Démarche.** Le point $(2\,;\,2)$ est $C_2$ pour $n = 4$ : cas favorables sur cas possibles.

  **Étape 1 : chemins favorables.** Pour $n = 4$, le point $(2\,;\,2)$ est $C_2$ : $\dbinom{4}{2}^2 = 6^2 = 36$ chemins y passent.

  **Étape 2 : chemins possibles.** $\dbinom{8}{4} = 70$.

  **Conclusion.** La probabilité est $\dfrac{36}{70} = \dfrac{18}{35} \approx 0{,}51$.

  **À retenir.** Une identité entre coefficients binomiaux se démontre souvent en comptant un même ensemble de deux façons : globalement d’un côté, en le découpant en cas disjoints de l’autre. Un même résultat peut avoir plusieurs preuves combinatoires (comités, chemins).
---
