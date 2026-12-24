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
  > **1. Démarche.** On utilise le corollaire du théorème des valeurs intermédiaires sur $\interff{1}{2}$, puis on reconnaît la solution.

  **Étape 1 : hypothèses.** $f$ est un polynôme, donc continue et dérivable. Sur $\interff{1}{2}$, $f'(x) = 2x > 0$ : $f$ est strictement croissante. De plus :

  $$
  \begin{aligned}
  f(1) &= 1 - 3 = -2 < 0 \\
  f(2) &= 4 - 3 = 1 > 0
  \end{aligned}
  $$

  **Étape 2 : la solution.** $0$ est compris entre $f(1)$ et $f(2)$ : il y a une unique solution dans $\interff{1}{2}$. Or $f(\sqrt{3}) = \left(\sqrt{3}\right)^2 - 3 = 0$, et $1 \leq \sqrt{3} \leq 2$ car $1 \leq 3 \leq 4$.

  **Conclusion.** L’unique solution de $f(x) = 0$ dans $\interff{1}{2}$ est $\sqrt{3}$.

  > **2. Démarche.** À chaque étape, on calcule le milieu $m$ de l’intervalle et le signe de $f(m)$. On garde la moitié où $f$ change de signe.

  - **Étape 1 :** $m = \dfrac{1 + 2}{2} = 1{,}5$ et $f(1{,}5) = 2{,}25 - 3 = -0{,}75 < 0$. La solution est à droite de $m$.
  - **Étape 2 :** $m = \dfrac{1{,}5 + 2}{2} = 1{,}75$ et $f(1{,}75) = 3{,}0625 - 3 = 0{,}0625 > 0$. La solution est à gauche de $m$.
  - **Étape 3 :** $m = \dfrac{1{,}5 + 1{,}75}{2} = 1{,}625$ et $f(1{,}625) = 2{,}640625 - 3 = -0{,}359375 < 0$. La solution est à droite de $m$.

  | Étape | Intervalle de départ | Milieu $m$ | $f(m)$ | Nouvel intervalle |
  | --- | --- | --- | --- | --- |
  | 1 | $\interff{1}{2}$ | $1{,}5$ | $-0{,}75 < 0$ | $\interff{1{,}5}{2}$ |
  | 2 | $\interff{1{,}5}{2}$ | $1{,}75$ | $0{,}0625 > 0$ | $\interff{1{,}5}{1{,}75}$ |
  | 3 | $\interff{1{,}5}{1{,}75}$ | $1{,}625$ | $-0{,}359375 < 0$ | $\interff{1{,}625}{1{,}75}$ |

  **Conclusion.** Après trois étapes, $1{,}625 \leq \sqrt{3} \leq 1{,}75$.

  > **3. Démarche.** L’amplitude est divisée par $2$ à chaque étape : c’est une suite géométrique de raison $\dfrac{1}{2}$. On cherche ensuite le premier rang où elle passe sous $10^{-3}$.

  **Étape 1 : amplitude.** Au départ, elle vaut $2 - 1 = 1$. Après $n$ étapes, elle vaut $\dfrac{1}{2^n}$.

  **Étape 2 : inéquation.** Les nombres sont positifs, donc

  $$
  \frac{1}{2^n} \leq \frac{1}{1\,000} \iff 2^n \geq 1\,000.
  $$

  Or $2^9 = 512 < 1\,000$ et $2^{10} = 1\,024 \geq 1\,000$.

  **Conclusion.** Il faut $10$ étapes.

  > **4. Démarche.** On traduit le test du programme en français : que sait-on de $m$ quand $m^2 - 3 < 0$ ?

  **Étape 1 : le test.** `m**2 - 3 < 0` signifie $f(m) < 0 = f(\sqrt{3})$. Comme $f$ est strictement croissante, on a $m < \sqrt{3}$. La solution est donc dans $\interff{m}{b}$ : la nouvelle borne de gauche est $m$, d’où `a = m`. Dans le cas contraire, la solution est dans $\interff{a}{m}$, d’où `b = m`.

  **Étape 2 : le résultat.** La boucle s’arrête quand l’amplitude est inférieure ou égale à $0{,}001$, c’est-à-dire après $10$ étapes (question 3).

  **Conclusion.** `dichotomie(1, 2, 0.001)` renvoie deux nombres $a$ et $b$ tels que $a \leq \sqrt{3} \leq b$ et $b - a = \dfrac{1}{1\,024}$ : c’est un encadrement de $\sqrt{3}$ d’amplitude inférieure à $10^{-3}$.

  **À retenir.** La dichotomie gagne un facteur $2$ par étape : $10$ étapes divisent l’amplitude par plus de $1\,000$. Pour savoir quelle moitié garder, on regarde toujours où la fonction change de signe.
---
