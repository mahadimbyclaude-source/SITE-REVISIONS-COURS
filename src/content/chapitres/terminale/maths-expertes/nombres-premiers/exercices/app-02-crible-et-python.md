---
titre: Crible d’Ératosthène et programme Python
type: application
notion: Crible d’Ératosthène
difficulte: Facile
ordre: 2

enonce: |
  On considère la fonction Python suivante.

  ```python
  def mystere(n):
      d = 2
      while n % d != 0:
          d = d + 1
      return d
  ```

  1. À l’aide du crible d’Ératosthène, donner la liste des nombres premiers compris entre $50$ et $100$. Par quels nombres premiers suffit-il de cribler ?
  2. Que renvoient `mystere(91)`, `mystere(97)` et `mystere(221)` ? Que renvoie cette fonction en général, pour un entier $n \geq 2$ ?
  3. Expliquer pourquoi la boucle s’arrête toujours, puis comment utiliser `mystere` pour savoir si $n$ est premier.

indices:
  - |
    Comme $10^2 = 100$, il suffit de barrer les multiples de $2$, $3$, $5$ et $7$.
  - |
    La fonction cherche le premier entier $d \geq 2$ qui divise $n$. D’après le cours, ce plus petit diviseur est premier.

correction: |
  > **1. Démarche.** On barre les multiples de $2$, $3$, $5$, $7$ ; on s’arrête à $7$ car $11^2 = 121 > 100$.

  Parmi les impairs de $51$ à $99$, on barre les multiples de $3$ ($51, 57, 63, 69, 75, 81, 87, 93, 99$), de $5$ ($55, 65, 85, 95$) et de $7$ ($77, 91$). Il reste :

  $$
  53, 59, 61, 67, 71, 73, 79, 83, 89, 97.
  $$

  Il y a $10$ nombres premiers entre $50$ et $100$.

  > **2. Démarche.** On fait tourner la boucle à la main : elle augmente $d$ tant que $d$ ne divise pas $n$.

  - $91$ n’est divisible ni par $2$, ni par $3$, ni par $4$, ni par $5$, ni par $6$, mais $91 = 7 \times 13$ : `mystere(91)` renvoie `7`.
  - $97$ est premier : aucun $d$ entre $2$ et $96$ ne le divise, et la fonction renvoie `97`.
  - $221 = 13 \times 17$ n’a pas de diviseur entre $2$ et $12$ : `mystere(221)` renvoie `13`.

  En général, la fonction renvoie le **plus petit diviseur de $n$ supérieur ou égal à $2$**, qui est un nombre premier d’après le cours.

  > **3. Démarche.** On cherche une valeur de $d$ pour laquelle la condition de la boucle devient fausse.

  Quand $d$ atteint $n$, on a `n % d == 0`, donc la boucle s’arrête au plus tard pour $d = n$. Et $n$ est premier si et seulement si son plus petit diviseur supérieur à $1$ est $n$ lui-même, c’est-à-dire si `mystere(n) == n`.

  Conclusion : entre $50$ et $100$, les nombres premiers sont $53, 59, 61, 67, 71, 73, 79, 83, 89, 97$ ; `mystere` renvoie le plus petit diviseur premier de $n$, et $n$ est premier exactement quand `mystere(n)` vaut $n$.

  **À retenir.** Le plus petit diviseur d’un entier $n \geq 2$ supérieur à $1$ est toujours premier. Le crible d’Ératosthène jusqu’à $N$ n’utilise que les nombres premiers $p$ tels que $p^2 \leq N$.
---
