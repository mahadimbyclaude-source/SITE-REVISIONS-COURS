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

  $I = \Big[\ln x\Big]_1^2 = \ln 2 - \ln 1 = \ln 2$.

  > **2.a. Démarche.** On compare l’aire de chaque bande sous la courbe à celle de deux rectangles, grâce à la monotonie de $f$, puis on additionne.

  Sur $\interff{x_k}{x_{k+1}}$, $f$ est décroissante, donc $f(x_{k+1}) \leq f(x) \leq f(x_k)$. La bande sous la courbe entre $x_k$ et $x_{k+1}$ contient le rectangle de hauteur $f(x_{k+1})$ et elle est contenue dans le rectangle de hauteur $f(x_k)$, tous deux de largeur $h$ :

  $$
  h\,f(x_{k+1}) \leq \int_{x_k}^{x_{k+1}} \frac{1}{x}\,\mathrm{d}x \leq h\,f(x_k).
  $$

  En additionnant pour $k = 0, 1, 2, 3$ (relation de Chasles), on obtient $s_4 \leq I \leq S_4$.

  > **2.b. Démarche.** On calcule les deux sommes avec les fractions exactes, puis on les compare à $\ln 2$.

  $$
  S_4 = \frac{1}{4}\left(1 + \frac{4}{5} + \frac{2}{3} + \frac{4}{7}\right) = \frac{1}{4} \times \frac{1\,276}{420} = \frac{319}{420} \approx 0,7595
  $$

  $$
  s_4 = \frac{1}{4}\left(\frac{4}{5} + \frac{2}{3} + \frac{4}{7} + \frac{1}{2}\right) = \frac{1}{4} \times \frac{1\,066}{420} = \frac{533}{840} \approx 0,6345
  $$

  Donc $0,6345 \leq \ln 2 \leq 0,7596$ (on arrondit le minorant par défaut et le majorant par excès). La calculatrice donne $\ln 2 \approx 0,6931$ : c’est cohérent.

  > **3. Démarche.** On écrit les deux sommes l’une sous l’autre : elles ont tous leurs termes en commun sauf le premier de $S_n$ et le dernier de $s_n$.

  $$
  S_n - s_n = h\big(f(x_0) + \dots + f(x_{n-1})\big) - h\big(f(x_1) + \dots + f(x_n)\big) = h\big(f(x_0) - f(x_n)\big)
  $$

  $$
  = \frac{1}{n}\left(1 - \frac{1}{2}\right) = \frac{1}{2n}.
  $$

  On veut $\dfrac{1}{2n} < 10^{-3}$, soit $n > 500$ : il faut au moins $501$ intervalles.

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

  `encadrement(501)` renvoie environ `(0.69265, 0.69365)`, qui encadre bien $\ln 2 \approx 0,69315$.

  **À retenir.** Pour une fonction monotone, les sommes de rectangles « à gauche » et « à droite » encadrent l’intégrale, et leur écart vaut $h\,\big|f(b) - f(a)\big|$. On en déduit le nombre de rectangles nécessaires pour une précision donnée.
---
