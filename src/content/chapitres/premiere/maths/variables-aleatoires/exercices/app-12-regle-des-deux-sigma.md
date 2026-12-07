---
titre: Moyenne d’un échantillon et espérance
type: application
notion: Simulation et échantillonnage
difficulte: Moyen
ordre: 12

enonce: |
  On reprend la variable aléatoire $X$ qui vaut $10$ avec la probabilité $0,2$ et $-2$ avec la probabilité $0,8$. Son espérance est $\mu = 0,4$ et son écart-type est $\sigma = 4,8$.

  1. On considère des échantillons de taille $n = 400$. Calculer $\dfrac{2\sigma}{\sqrt{n}}$, puis l’intervalle $\left[\mu - \dfrac{2\sigma}{\sqrt{n}}\,;\,\mu + \dfrac{2\sigma}{\sqrt{n}}\right]$.
  2. On simule $1\,000$ échantillons de taille $400$ ; pour $952$ d’entre eux, la moyenne $m$ est dans cet intervalle. Ce résultat est-il conforme à ce qu’annonce le cours ?
  3. Un échantillon de taille $400$ a pour moyenne $m = 1,1$. Que peut-on en penser ?
  4. Quelle taille $n$ faut-il choisir pour que $\dfrac{2\sigma}{\sqrt{n}}$ soit inférieur ou égal à $0,1$ ?

indices:
  - |
    $\sqrt{400} = 20$. Le cours annonce qu’environ $95\,\%$ des échantillons ont une moyenne vérifiant $|m - \mu| \leq \dfrac{2\sigma}{\sqrt{n}}$.
  - |
    Question 4 : résous $\dfrac{9,6}{\sqrt{n}} \leq 0,1$, c’est-à-dire $\sqrt{n} \geq 96$, puis élève au carré (les deux membres sont positifs).

correction: |
  > **1. Démarche.** On applique la formule avec $\sigma = 4,8$ et $\sqrt{400} = 20$.

  $\dfrac{2\sigma}{\sqrt{n}} = \dfrac{2 \times 4,8}{20} = 0,48$. L’intervalle est $[0,4 - 0,48\,;\,0,4 + 0,48] = [-0,08\,;\,0,88]$.

  > **2. Démarche.** On calcule la proportion des échantillons dont la moyenne est dans l’intervalle et on la compare à $95\,\%$.

  La proportion est $\dfrac{952}{1\,000} = 0,952$, soit $95,2\,\%$ : c’est conforme au cours, qui annonce environ $95\,\%$.

  > **3. Démarche.** On regarde si $1,1$ est dans l’intervalle obtenu à la question 1.

  $1,1 > 0,88$ : cette moyenne est en dehors de l’intervalle. Ce n’est pas impossible, mais cela n’arrive que pour environ $5\,\%$ des échantillons (moyennes trop grandes ou trop petites). Si cela se produisait souvent, on pourrait douter que la simulation corresponde bien à la loi annoncée.

  > **4. Démarche.** On écrit l’inéquation et on isole $\sqrt{n}$, puis $n$.

  $$
  \frac{2 \times 4,8}{\sqrt{n}} \leq 0,1 \iff 9,6 \leq 0,1\sqrt{n} \iff \sqrt{n} \geq 96 \iff n \geq 96^2 = 9\,216.
  $$

  Il faut des échantillons d’au moins $9\,216$ valeurs. Pour diviser l’écart $0,48$ par environ $5$, il a fallu multiplier la taille par environ $23$ : la précision progresse lentement avec $n$.

  **À retenir.** Pour environ $95\,\%$ des échantillons de taille $n$, la moyenne $m$ est à moins de $\dfrac{2\sigma}{\sqrt{n}}$ de l’espérance. Cet écart diminue quand $n$ augmente, mais lentement, comme $\dfrac{1}{\sqrt{n}}$.
---
