---
titre: Approcher racine de 3 par dichotomie
type: application
notion: Dichotomie
difficulte: Moyen
ordre: 10

enonce: |
  Soit $f$ la fonction définie sur $\interff{1}{2}$ par $f(x) = x^2 - 3$.

  1. Montrer que l’équation $f(x) = 0$ admet une unique solution dans $\interff{1}{2}$. Quelle est cette solution ?
  2. Appliquer trois étapes de la méthode de dichotomie, en partant de $\interff{1}{2}$. Présenter les résultats dans un tableau et donner l’encadrement obtenu.
  3. Quelle est l’amplitude de l’intervalle après $n$ étapes ? Combien d’étapes faut-il pour obtenir un encadrement d’amplitude inférieure ou égale à $10^{-3}$ ?
  4. On considère la fonction Python suivante.

  ```python
  def dichotomie(a, b, p):
      while b - a > p:
          m = (a + b) / 2
          if m**2 - 3 < 0:
              a = m
          else:
              b = m
      return a, b
  ```

  Expliquer pourquoi on remplace `a` par `m` quand `m**2 - 3 < 0`. Que renvoie l’appel `dichotomie(1, 2, 0.001)` ?

indices:
  - |
    Question 2 : à chaque étape, calcule le milieu $m$ et le signe de $f(m)$. Comme $f$ est croissante, si $f(m) < 0$, la solution est à droite de $m$.
  - |
    Question 3 : l’amplitude vaut $\dfrac{1}{2^n}$ ; cherche le plus petit entier $n$ tel que $2^n \geq 1000$.

correction: |
  **1.** $f$ est dérivable et $f'(x) = 2x > 0$ sur $\interff{1}{2}$ : $f$ est continue et strictement croissante sur $\interff{1}{2}$. De plus $f(1) = -2 < 0$ et $f(2) = 1 > 0$. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ a une unique solution dans $\interff{1}{2}$. C’est $\sqrt{3}$, car $\sqrt{3}^2 = 3$ et $1 \leq \sqrt{3} \leq 2$.

  **2.**

  | Étape | Intervalle de départ | Milieu $m$ | $f(m)$ | Nouvel intervalle |
  | --- | --- | --- | --- | --- |
  | 1 | $\interff{1}{2}$ | $1,5$ | $-0,75 < 0$ | $\interff{1,5}{2}$ |
  | 2 | $\interff{1,5}{2}$ | $1,75$ | $0,0625 > 0$ | $\interff{1,5}{1,75}$ |
  | 3 | $\interff{1,5}{1,75}$ | $1,625$ | $-0,359375 < 0$ | $\interff{1,625}{1,75}$ |

  Après trois étapes : $1,625 \leq \sqrt{3} \leq 1,75$.

  **3.** L’amplitude, égale à $1$ au départ, est divisée par $2$ à chaque étape : après $n$ étapes, elle vaut $\dfrac{1}{2^n}$. On veut $\dfrac{1}{2^n} \leq 10^{-3}$, c’est-à-dire $2^n \geq 1000$. Or $2^9 = 512$ et $2^{10} = 1024$ : il faut $10$ étapes.

  **4.** La fonction $f$ est croissante et $f(\sqrt{3}) = 0$. Si $m^2 - 3 < 0$, alors $f(m) < f(\sqrt{3})$, donc $m < \sqrt{3}$ : la solution est dans $\interff{m}{b}$, et on remplace $a$ par $m$. Sinon, elle est dans $\interff{a}{m}$, et on remplace $b$ par $m$.

  L’appel `dichotomie(1, 2, 0.001)` fait $10$ étapes (question 3) et renvoie deux nombres $a$ et $b$ tels que $a \leq \sqrt{3} \leq b$ et $b - a = \dfrac{1}{1024} \leq 10^{-3}$.
---
