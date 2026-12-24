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
  > **1. Démarche.** On applique la formule avec $\sigma = 4{,}8$ et $\sqrt{400} = 20$.

  **Étape 1 : demi-largeur de l’intervalle.**

  $$
  \begin{aligned}
  \frac{2\sigma}{\sqrt{n}} &= \frac{2 \times 4{,}8}{\sqrt{400}} \\
  &= \frac{9{,}6}{20} \\
  &= 0{,}48.
  \end{aligned}
  $$

  **Étape 2 : bornes.** L’intervalle est centré en $\mu = 0{,}4$ :

  - borne inférieure : $0{,}4 - 0{,}48 = -0{,}08$ ;
  - borne supérieure : $0{,}4 + 0{,}48 = 0{,}88$.

  **Conclusion.** L’intervalle est $[-0{,}08\,;\,0{,}88]$.

  > **2. Démarche.** On calcule la proportion des échantillons dont la moyenne est dans l’intervalle et on la compare à $95\,\%$.

  $$
  \frac{952}{1\,000} = 0{,}952 = 95{,}2\,\%.
  $$

  **Conclusion.** La moyenne est dans l’intervalle pour $95{,}2\,\%$ des échantillons. Ce résultat est conforme au cours, qui annonce environ $95\,\%$.

  > **3. Démarche.** On regarde si $1{,}1$ est dans l’intervalle obtenu à la question 1.

  L’intervalle de la question 1 est $[-0{,}08\,;\,0{,}88]$, et $1{,}1 > 0{,}88$ : cette moyenne est **en dehors** de l’intervalle.

  Ce n’est pas impossible, mais c’est rare : cela n’arrive que pour environ $5\,\%$ des échantillons, en comptant les moyennes trop grandes et les moyennes trop petites.

  **Conclusion.** Un seul échantillon de ce type ne prouve rien. En revanche, si cela se produisait souvent, on pourrait douter que la simulation corresponde bien à la loi annoncée.

  > **4. Démarche.** On écrit l’inéquation et on isole $\sqrt{n}$, puis $n$.

  **Étape 1 : résolution.** On multiplie les deux membres par $\sqrt{n}$, qui est strictement positif, puis on divise par $0{,}1$, qui est positif aussi : le sens de l’inégalité ne change pas.

  $$
  \begin{aligned}
  \frac{2 \times 4{,}8}{\sqrt{n}} \leq 0{,}1 &\iff 9{,}6 \leq 0{,}1\sqrt{n} \\
  &\iff \sqrt{n} \geq 96.
  \end{aligned}
  $$

  **Étape 2 : passage au carré.** Les deux membres sont positifs et la fonction carré est croissante sur $\interfo{0}{+\infty}$ :

  $$
  \sqrt{n} \geq 96 \iff n \geq 96^2 = 9\,216.
  $$

  **Conclusion.** Il faut des échantillons d’au moins $9\,216$ valeurs.

  *Remarque :* pour diviser l’écart $0{,}48$ par environ $5$, il a fallu multiplier la taille de l’échantillon par environ $23$. La précision progresse lentement avec $n$.

  **À retenir.** Pour environ $95\,\%$ des échantillons de taille $n$, la moyenne $m$ est à moins de $\dfrac{2\sigma}{\sqrt{n}}$ de l’espérance. Cet écart diminue quand $n$ augmente, mais lentement, comme $\dfrac{1}{\sqrt{n}}$.
---
