---
titre: Approcher ln 2 avec des rectangles
type: application
notion: Intégrale et aire
difficulte: Moyen
ordre: 12

enonce: |
  On pose $I = \displaystyle\int_1^2 \frac{1}{x}\,\mathrm{d}x$.

  1. Calculer la valeur exacte de $I$.
  2. On partage $\interff{1}{2}$ en $4$ intervalles de même largeur $h = 0,25$, aux points $x_0 = 1$, $x_1 = 1,25$, $x_2 = 1,5$, $x_3 = 1,75$ et $x_4 = 2$.
     1. La fonction $f : x \mapsto \dfrac{1}{x}$ est décroissante sur $\interff{1}{2}$. Expliquer pourquoi
        $$
        s_4 = h\big(f(x_1) + f(x_2) + f(x_3) + f(x_4)\big) \leq I \leq S_4 = h\big(f(x_0) + f(x_1) + f(x_2) + f(x_3)\big).
        $$
     2. Calculer $s_4$ et $S_4$ (valeurs exactes sous forme de fractions, puis valeurs approchées à $10^{-4}$ près). En déduire un encadrement de $\ln 2$.
  3. Avec $n$ intervalles de largeur $h = \dfrac{1}{n}$, on définit de même $s_n$ et $S_n$. Montrer que $S_n - s_n = \dfrac{1}{2n}$. Combien d’intervalles faut-il pour que l’encadrement ait une amplitude inférieure à $10^{-3}$ ?
  4. Compléter la fonction Python suivante pour qu’elle renvoie le couple $(s_n, S_n)$.
     ```python
     def encadrement(n):
         h = 1 / n
         s = 0
         S = 0
         for k in range(n):
             S = S + ...
             s = s + ...
         return s, S
     ```

indices:
  - |
    Sur $\interff{x_k}{x_{k+1}}$, $f$ décroît : $f(x_{k+1}) \leq f(x) \leq f(x_k)$. La bande sous la courbe est donc entre deux rectangles de largeur $h$. Quand on additionne ces encadrements, on obtient $s_4 \leq I \leq S_4$.
  - |
    $f(1,25) = \dfrac{4}{5}$, $f(1,5) = \dfrac{2}{3}$, $f(1,75) = \dfrac{4}{7}$. Dans $S_n - s_n$, presque tous les termes se simplifient : il reste $h\big(f(x_0) - f(x_n)\big)$. Dans la boucle, $x_k = 1 + kh$.

correction: |
  > **1. Démarche.** On calcule l’intégrale avec une primitive de $\dfrac{1}{x}$.

  Une primitive de $\dfrac{1}{x}$ sur $\interff{1}{2}$ est $\ln x$ :

  $$
  \begin{aligned}
  I &= \Big[\ln x\Big]_1^2 \\
  &= \ln 2 - \ln 1 \\
  &= \ln 2.
  \end{aligned}
  $$

  **Conclusion.** $I = \ln 2$ : encadrer $I$ revient à encadrer $\ln 2$.

  > **2.a. Démarche.** On compare l’aire de chaque bande sous la courbe à celle de deux rectangles, grâce à la monotonie de $f$, puis on additionne.

  **Étape 1 : sur une bande.** Sur $\interff{x_k}{x_{k+1}}$, $f$ est décroissante, donc $f(x_{k+1}) \leq f(x) \leq f(x_k)$. On intègre cet encadrement sur un intervalle de largeur $h$ :

  $$
  h\,f(x_{k+1}) \leq \int_{x_k}^{x_{k+1}} \frac{1}{x}\,\mathrm{d}x \leq h\,f(x_k).
  $$

  La bande sous la courbe contient le petit rectangle, et elle est contenue dans le grand.

  **Étape 2 : addition.** On additionne ces encadrements pour $k = 0$, $1$, $2$ et $3$. Au milieu, la relation de Chasles redonne $I$.

  **Conclusion.** À gauche, on obtient $h\big(f(x_1) + f(x_2) + f(x_3) + f(x_4)\big) = s_4$. À droite, on obtient $h\big(f(x_0) + f(x_1) + f(x_2) + f(x_3)\big) = S_4$. Donc $s_4 \leq I \leq S_4$.

  > **2.b. Démarche.** On calcule les deux sommes avec les fractions exactes, puis on les compare à $\ln 2$.

  **Étape 1 : valeurs de $f$.**

  | $x_k$ | $1$ | $1{,}25$ | $1{,}5$ | $1{,}75$ | $2$ |
  | --- | --- | --- | --- | --- | --- |
  | $f(x_k)$ | $1$ | $\dfrac{4}{5}$ | $\dfrac{2}{3}$ | $\dfrac{4}{7}$ | $\dfrac{1}{2}$ |

  **Étape 2 : somme $S_4$.** Le dénominateur commun est $105$ :

  $$
  \begin{aligned}
  S_4 &= \frac{1}{4}\left(1 + \frac{4}{5} + \frac{2}{3} + \frac{4}{7}\right) \\
  &= \frac{1}{4} \times \frac{105 + 84 + 70 + 60}{105} \\
  &= \frac{319}{420} \approx 0{,}7595.
  \end{aligned}
  $$

  **Étape 3 : somme $s_4$.** Le dénominateur commun est $210$ :

  $$
  \begin{aligned}
  s_4 &= \frac{1}{4}\left(\frac{4}{5} + \frac{2}{3} + \frac{4}{7} + \frac{1}{2}\right) \\
  &= \frac{1}{4} \times \frac{168 + 140 + 120 + 105}{210} \\
  &= \frac{533}{840} \approx 0{,}6345.
  \end{aligned}
  $$

  **Conclusion.** $0{,}6345 \leq \ln 2 \leq 0{,}7596$ (on arrondit le minorant par défaut et le majorant par excès).

  *Vérification :* la calculatrice donne $\ln 2 \approx 0{,}6931$, qui est bien dans l’intervalle.

  > **3. Démarche.** On écrit les deux sommes l’une sous l’autre : elles ont tous leurs termes en commun sauf le premier de $S_n$ et le dernier de $s_n$.

  **Étape 1 : différence.** Les termes $f(x_1), \dots, f(x_{n-1})$ sont dans les deux sommes : ils se simplifient. Il reste le premier terme de $S_n$ et le dernier de $s_n$ :

  $$
  \begin{aligned}
  S_n - s_n &= h\big(f(x_0) - f(x_n)\big) \\
  &= \frac{1}{n}\big(f(1) - f(2)\big) \\
  &= \frac{1}{n}\left(1 - \frac{1}{2}\right) \\
  &= \frac{1}{2n}.
  \end{aligned}
  $$

  **Étape 2 : nombre d’intervalles.**

  $$
  \begin{aligned}
  \frac{1}{2n} < 10^{-3} &\iff 2n > 1\,000 \\
  &\iff n > 500.
  \end{aligned}
  $$

  **Conclusion.** $S_n - s_n = \dfrac{1}{2n}$, et il faut au moins $501$ intervalles.

  > **4. Démarche.** À l’étape $k$, le rectangle de gauche a pour hauteur $f(x_k)$ et celui de droite $f(x_{k+1})$, avec $x_k = 1 + kh$. Chacun a pour aire $h$ fois sa hauteur.

  ```python
  def encadrement(n):
      h = 1 / n
      s = 0
      S = 0
      for k in range(n):
          S = S + h / (1 + k * h)          # rectangle de hauteur f(x_k)
          s = s + h / (1 + (k + 1) * h)    # rectangle de hauteur f(x_(k+1))
      return s, S
  ```

  `encadrement(501)` renvoie environ `(0.69265, 0.69365)`, qui encadre bien $\ln 2 \approx 0{,}69315$.

  **À retenir.** Pour une fonction monotone, les sommes de rectangles « à gauche » et « à droite » encadrent l’intégrale, et leur écart vaut $h\,\big|f(b) - f(a)\big|$. On en déduit le nombre de rectangles nécessaires pour une précision donnée.
---
