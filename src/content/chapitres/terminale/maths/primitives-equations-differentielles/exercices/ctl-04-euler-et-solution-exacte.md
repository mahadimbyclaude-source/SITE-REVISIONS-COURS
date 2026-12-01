---
titre: Méthode d’Euler et solution exacte
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - primitives-equations-differentielles
  - suites
  - logarithme
ordre: 4

enonce: |
  On considère l’équation différentielle $(E) : y' = -2y + 2$, avec la condition $y(0) = 0$.

  **Partie A. Solution exacte.**

  1. Résoudre $(E)$ et montrer que la solution vérifiant $y(0) = 0$ est $f(x) = 1 - \mathrm{e}^{-2x}$. Donner une valeur approchée de $f(1)$.

  **Partie B. Méthode d’Euler.** Soit $n \geq 3$ un entier et $h = \dfrac{1}{n}$. On pose $y_0 = 0$ et, pour tout entier $k$, $y_{k+1} = y_k + h\,(-2y_k + 2)$. Le nombre $y_n$ est une valeur approchée de $f(1)$.

  2. Montrer que $y_{k+1} = (1 - 2h)\,y_k + 2h$.
  3. On pose $v_k = y_k - 1$. Montrer que $(v_k)$ est géométrique, puis que $y_k = 1 - (1 - 2h)^k$. En déduire que $y_n = 1 - \left(1 - \dfrac{2}{n}\right)^n$.
  4. Calculer $y_{10}$ et l’erreur commise par rapport à $f(1)$.
  5. Montrer que $n\ln\left(1 - \dfrac{2}{n}\right)$ tend vers $-2$ quand $n$ tend vers $+\infty$. En déduire que $\lim\limits_{n \to +\infty} y_n = f(1)$.
  6. Écrire une fonction Python `euler(n)` qui renvoie $y_n$ en appliquant la relation de récurrence. On admet que le plus petit $n$ pour lequel l’erreur est inférieure à $10^{-3}$ est $272$ : commenter.

indices:
  - |
    Partie A : c’est une équation $y' = ay + b$, de solution constante $-\dfrac{b}{a} = 1$. Question 3 : exprime $v_{k+1}$ en fonction de $v_k$ en remplaçant $y_{k+1}$.
  - |
    Question 5 : pose $X = -\dfrac{2}{n}$, qui tend vers $0$, et écris $n\ln\left(1 - \dfrac{2}{n}\right) = -2 \times \dfrac{\ln(1 + X)}{X}$. Utilise $\lim\limits_{X \to 0} \dfrac{\ln(1 + X)}{X} = 1$.
  - |
    Pour conclure la question 5, écris $\left(1 - \dfrac{2}{n}\right)^n = \mathrm{e}^{n\ln\left(1 - \frac{2}{n}\right)}$ et utilise la continuité de l’exponentielle.

correction: |
  **Partie A.**

  > **1. Démarche.** On reconnaît une équation $y' = ay + b$ : on écrit ses solutions, puis la condition initiale donne la constante.

  Avec $a = -2$ et $b = 2$, la solution constante est $-\dfrac{b}{a} = 1$, et les solutions sont $x \mapsto C\mathrm{e}^{-2x} + 1$. La condition $y(0) = C + 1 = 0$ donne $C = -1$ : $f(x) = 1 - \mathrm{e}^{-2x}$. Ainsi $f(1) = 1 - \mathrm{e}^{-2} \approx 0,8647$.

  **Partie B.**

  > **2. Démarche.** On développe la relation de la méthode d’Euler et on regroupe les termes en $y_k$.

  $y_{k+1} = y_k - 2h\,y_k + 2h = (1 - 2h)\,y_k + 2h$.

  > **3. Démarche.** C’est une suite arithmético-géométrique. On utilise la suite auxiliaire proposée, $v_k = y_k - 1$ (où $1$ est la solution constante), et on montre qu’elle est géométrique.

  $$
  \begin{aligned}
  v_{k+1} &= y_{k+1} - 1 = (1 - 2h)\,y_k + 2h - 1 \\
  &= (1 - 2h)\,y_k - (1 - 2h) = (1 - 2h)(y_k - 1) = (1 - 2h)\,v_k.
  \end{aligned}
  $$

  La suite $(v_k)$ est géométrique de raison $1 - 2h$ et de premier terme $v_0 = -1$. Donc $v_k = -(1 - 2h)^k$ et $y_k = 1 - (1 - 2h)^k$. Avec $h = \dfrac{1}{n}$ et $k = n$ : $y_n = 1 - \left(1 - \dfrac{2}{n}\right)^n$.

  > **4. Démarche.** On applique la formule avec $n = 10$, puis on compare à la valeur exacte.

  $y_{10} = 1 - 0,8^{10} \approx 1 - 0,1074 = 0,8926$. L’erreur vaut $y_{10} - f(1) \approx 0,028$ : la méthode d’Euler surestime ici la valeur exacte.

  > **5. Démarche.** La limite de $\left(1 - \dfrac{2}{n}\right)^n$ est une forme « $1^\infty$ ». On passe par l’exponentielle et le logarithme, ce qui ramène le calcul à la limite de référence $\dfrac{\ln(1 + X)}{X} \to 1$.

  Pour $n \geq 3$, $1 - \dfrac{2}{n} > 0$. Avec $X = -\dfrac{2}{n}$, qui tend vers $0$ :

  $$
  n\ln\left(1 - \frac{2}{n}\right) = -2 \times \frac{\ln(1 + X)}{X} \longrightarrow -2 \times 1 = -2.
  $$

  Or $\left(1 - \dfrac{2}{n}\right)^n = \mathrm{e}^{n\ln\left(1 - \frac{2}{n}\right)}$. Par continuité de l’exponentielle en $-2$, cette quantité tend vers $\mathrm{e}^{-2}$. Donc $\lim\limits_{n \to +\infty} y_n = 1 - \mathrm{e}^{-2} = f(1)$ : la méthode d’Euler converge vers la valeur exacte quand le pas tend vers $0$.

  > **6. Démarche.** On traduit la récurrence par une boucle `for` de $n$ tours, avec le pas $h = \dfrac{1}{n}$.

  ```python
  def euler(n):
      h = 1 / n
      y = 0
      for k in range(n):
          y = y + h * (-2 * y + 2)
      return y
  ```

  Il faut $272$ pas pour obtenir une erreur inférieure à $10^{-3}$ : l’erreur diminue à peu près comme $\dfrac{1}{n}$ (ici environ $\dfrac{0,27}{n}$), ce qui oblige à diviser le pas par $10$ pour gagner une décimale.

  **À retenir.** Pour une équation $y' = ay + b$, la méthode d’Euler donne une suite arithmético-géométrique, que l’on étudie avec une suite auxiliaire. La limite $\left(1 + \dfrac{a}{n}\right)^n \to \mathrm{e}^a$ s’obtient en passant au logarithme.
---
