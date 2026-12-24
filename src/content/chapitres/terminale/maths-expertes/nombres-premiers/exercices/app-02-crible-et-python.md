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

  **Étape 1 : nombres premiers utiles.** $11^2 = 121 > 100$ : il suffit de barrer les multiples de $2$, $3$, $5$ et $7$.

  **Étape 2 : crible.** On garde les impairs de $51$ à $99$, puis on barre :

  - les multiples de $3$ : $51$, $57$, $63$, $69$, $75$, $81$, $87$, $93$, $99$ ;
  - les multiples de $5$ qui restent : $55$, $65$, $85$, $95$ ;
  - les multiples de $7$ qui restent : $77$, $91$.

  **Conclusion.** Il y a $10$ nombres premiers entre $50$ et $100$ : $53$, $59$, $61$, $67$, $71$, $73$, $79$, $83$, $89$ et $97$.

  > **2. Démarche.** On fait tourner la boucle à la main : elle augmente $d$ tant que $d$ ne divise pas $n$.

  **Étape 1 : rôle de la boucle.** `d` part de $2$ et augmente de $1$ tant que `d` ne divise pas `n`. La fonction renvoie donc la première valeur de `d` qui divise `n`.

  **Étape 2 : les trois appels.**

  - $91$ n’est divisible ni par $2$, ni par $3$, ni par $4$, ni par $5$, ni par $6$, mais $91 = 7 \times 13$ : `mystere(91)` renvoie `7`.
  - $97$ est premier : aucun entier entre $2$ et $96$ ne le divise, et `mystere(97)` renvoie `97`.
  - $221 = 13 \times 17$ n’a pas de diviseur entre $2$ et $12$ : `mystere(221)` renvoie `13`.

  **Conclusion.** Pour $n \geq 2$, la fonction renvoie le **plus petit diviseur de $n$ supérieur ou égal à $2$**. D’après le cours, c’est un nombre premier.

  > **3. Démarche.** On cherche une valeur de $d$ pour laquelle la condition de la boucle devient fausse.

  **Étape 1 : arrêt de la boucle.** Quand `d` atteint `n`, le reste `n % d` est $0$. La boucle s’arrête donc au plus tard pour $d = n$.

  **Étape 2 : test de primalité.** $n$ est premier si et seulement si son plus petit diviseur supérieur ou égal à $2$ est $n$ lui-même.

  **Conclusion.** Pour savoir si $n$ est premier, on teste si `mystere(n) == n`.

  **À retenir.** Le plus petit diviseur d’un entier $n \geq 2$ supérieur à $1$ est toujours premier. Le crible d’Ératosthène jusqu’à $N$ n’utilise que les nombres premiers $p$ tels que $p^2 \leq N$.
---
