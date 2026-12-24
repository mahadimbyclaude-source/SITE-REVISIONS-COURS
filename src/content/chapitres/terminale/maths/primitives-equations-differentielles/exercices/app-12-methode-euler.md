---
titre: Approcher e avec la méthode d’Euler
type: application
notion: Méthode d’Euler
difficulte: Moyen
ordre: 12

enonce: |
  On considère la fonction exponentielle, unique solution de $y' = y$ telle que $y(0) = 1$. On veut approcher $\mathrm{e} = \exp(1)$ par la méthode d’Euler.

  On choisit un entier $n \geq 1$ et le pas $h = \dfrac{1}{n}$. On pose $x_0 = 0$, $y_0 = 1$, et pour tout entier $k$ : $x_{k+1} = x_k + h$ et $y_{k+1} = y_k + h \times y'_k$, où $y'_k$ est la valeur de la dérivée donnée par l’équation au point $(x_k\,;\,y_k)$.

  1. Justifier que $y_{k+1} = (1 + h)\,y_k$. En déduire que $y_n = \left(1 + \dfrac{1}{n}\right)^n$ et que $x_n = 1$.
  2. Calculer $y_n$ pour $n = 1$, $n = 2$ et $n = 10$ (arrondi à $10^{-4}$). Comparer avec $\mathrm{e} \approx 2,7183$.
  3. Compléter la fonction Python suivante pour qu’elle renvoie $y_n$.

     ```python
     def euler(n):
         h = 1 / n
         y = 1
         for k in range(n):
             y = ...
         return y
     ```

  4. On admet que `euler(100)` renvoie environ $2,7048$ et `euler(1000)` environ $2,7169$. Que constate-t-on ? Ces valeurs sont-elles plus grandes ou plus petites que $\mathrm{e}$ ?

indices:
  - |
    Pour $y' = y$, la dérivée au point $(x_k\,;\,y_k)$ vaut $y_k$. La suite $(y_k)$ est donc géométrique.
  - |
    Pour la question 4, rappelle-toi l’inégalité $\mathrm{e}^x \geq 1 + x$ : avec $x = \dfrac{1}{n}$, elle donne une comparaison entre $1 + \dfrac{1}{n}$ et $\mathrm{e}^{\frac{1}{n}}$.

correction: |
  > **1. Démarche.** On traduit la méthode d’Euler pour cette équation : la dérivée en un point est égale à l’ordonnée du point. On reconnaît une suite géométrique.

  **Étape 1 : relation de récurrence.** L’équation est $y' = y$, donc $y'_k = y_k$ :

  $$
  y_{k+1} = y_k + h \times y_k = (1 + h)\,y_k.
  $$

  **Étape 2 : expression de $y_n$.** La suite $(y_k)$ est géométrique de raison $1 + h$ et de premier terme $y_0 = 1$, donc $y_k = (1 + h)^k$. Avec $k = n$ et $h = \dfrac{1}{n}$ :

  $$
  y_n = \left(1 + \frac{1}{n}\right)^n.
  $$

  **Étape 3 : valeur de $x_n$.** La suite $(x_k)$ est arithmétique de raison $h$ et de premier terme $0$ : $x_n = 0 + n \times \dfrac{1}{n} = 1$.

  **Conclusion.** $y_n = \left(1 + \dfrac{1}{n}\right)^n$ est une valeur approchée de $\exp(x_n) = \exp(1) = \mathrm{e}$.

  > **2. Démarche.** On applique la formule obtenue.

  $$
  \begin{aligned}
  y_1 &= (1 + 1)^1 = 2 \\
  y_2 &= \left(1 + \frac{1}{2}\right)^2 = 1{,}5^2 = 2{,}25 \\
  y_{10} &= \left(1 + \frac{1}{10}\right)^{10} = 1{,}1^{10} \approx 2{,}5937
  \end{aligned}
  $$

  (Le deuxième indice désigne ici la valeur choisie pour $n$.)

  **Conclusion.** Ces valeurs se rapprochent de $\mathrm{e} \approx 2{,}7183$, mais lentement.

  > **3. Démarche.** À chaque tour de boucle, on applique la relation de récurrence de la question 1.

  ```python
  def euler(n):
      h = 1 / n
      y = 1
      for k in range(n):
          y = (1 + h) * y
      return y
  ```

  > **4. Démarche.** On observe les valeurs, puis on compare $1 + \dfrac{1}{n}$ à $\mathrm{e}^{\frac{1}{n}}$ grâce à l’inégalité de convexité $\mathrm{e}^x \geq 1 + x$.

  **Étape 1 : constat.** Plus $n$ est grand, donc plus le pas est petit, plus l’approximation est précise : $2{,}7048$ puis $2{,}7169$, pour $\mathrm{e} \approx 2{,}7183$.

  **Étape 2 : plus petites que $\mathrm{e}$ ?** On sait que $\mathrm{e}^x \geq 1 + x$ pour tout réel $x$. Avec $x = \dfrac{1}{n}$ :

  $$
  0 < 1 + \frac{1}{n} \leq \mathrm{e}^{\frac{1}{n}}.
  $$

  On élève à la puissance $n$, ce qui conserve l’ordre entre nombres positifs :

  $$
  y_n = \left(1 + \frac{1}{n}\right)^n \leq \left(\mathrm{e}^{\frac{1}{n}}\right)^n = \mathrm{e}.
  $$

  **Conclusion.** Toutes ces valeurs sont plus petites que $\mathrm{e}$. Géométriquement, la méthode avance le long de tangentes, qui restent sous la courbe d’une fonction convexe.

  **À retenir.** La méthode d’Euler remplace la courbe par une succession de petits segments de tangente. Pour $y' = y$, elle donne la suite géométrique $\left(1 + \dfrac{1}{n}\right)^k$, et l’approximation de $\mathrm{e}$ s’améliore quand le pas diminue.
---
