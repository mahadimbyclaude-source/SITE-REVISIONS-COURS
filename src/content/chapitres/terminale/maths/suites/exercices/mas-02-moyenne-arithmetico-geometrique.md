---
titre: La moyenne arithmético-géométrique
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - suites
ordre: 2
enonce: |
  On définit deux suites $(a_n)$ et $(b_n)$ par $a_0 = 2$, $b_0 = 1$ et, pour tout entier naturel $n$ :

  $$
  a_{n+1} = \frac{a_n + b_n}{2} \qquad \text{et} \qquad b_{n+1} = \sqrt{a_n b_n}.
  $$

  À chaque étape, on remplace les deux nombres par leur moyenne arithmétique et par leur moyenne géométrique.

  **Partie A. Deux suites qui se resserrent**

  1. Calculer $a_1$, $b_1$, $a_2$ et $b_2$ (valeurs exactes, puis valeurs approchées à $10^{-4}$ près).
  2. Montrer que, pour tous réels $x > 0$ et $y > 0$ :
     $$
     \frac{x + y}{2} - \sqrt{xy} = \frac{\left(\sqrt{x} - \sqrt{y}\right)^2}{2}.
     $$
     En déduire que $\dfrac{x + y}{2} \geq \sqrt{xy}$.
  3. Montrer par récurrence que, pour tout entier naturel $n$, $1 \leq b_n \leq a_n \leq 2$.
  4. En déduire que la suite $(a_n)$ est décroissante et que la suite $(b_n)$ est croissante, puis que ces deux suites convergent. On note $\ell$ la limite de $(a_n)$ et $\ell'$ celle de $(b_n)$.
  5. Montrer que $\ell = \ell'$. Cette limite commune, notée $M$, s’appelle la **moyenne arithmético-géométrique** de $2$ et $1$. Montrer que $b_n \leq M \leq a_n$ pour tout entier naturel $n$.

  **Partie B. Une convergence très rapide**

  Pour tout entier naturel $n$, on pose $d_n = a_n - b_n$.

  6. Montrer que, pour tout entier naturel $n$ :
     $$
     d_{n+1} = \frac{d_n^2}{2\left(\sqrt{a_n} + \sqrt{b_n}\right)^2}.
     $$
  7. En déduire que $d_{n+1} \leq \dfrac{d_n^2}{8}$ pour tout entier naturel $n$.
  8. Montrer par récurrence que, pour tout entier naturel $n$, $d_n \leq 8 \times \left(\dfrac{1}{8}\right)^{2^n}$.
  9. En déduire un encadrement de $M$ d’amplitude inférieure à $10^{-6}$, puis une valeur approchée de $M$. Comparer avec la méthode de dichotomie, qui divise l’amplitude par $2$ à chaque étape.
indices:
  - |
    Piste générale : pour l’hérédité de 3, compare $\sqrt{a_n b_n}$ à $\sqrt{b_n \times b_n}$, et $\dfrac{a_n + b_n}{2}$ à $\dfrac{a_n + a_n}{2}$ ; l’inégalité $b_{n+1} \leq a_{n+1}$ vient de la question 2. Pour 5, passe à la limite dans la relation qui définit $a_{n+1}$.
  - |
    Plus précis : pour 6, applique la question 2 avec $x = a_n$ et $y = b_n$, puis multiplie et divise $\sqrt{a_n} - \sqrt{b_n}$ par sa quantité conjuguée. Pour 7, utilise $a_n \geq 1$ et $b_n \geq 1$.
correction: |
  > **1. Démarche.** Calcul direct avec les formules de récurrence.

  $a_1 = \dfrac{2 + 1}{2} = \dfrac{3}{2}$ et $b_1 = \sqrt{2}$. Puis $a_2 = \dfrac{1}{2}\left(\dfrac{3}{2} + \sqrt{2}\right) = \dfrac{3 + 2\sqrt{2}}{4} \approx 1{,}4571$ et $b_2 = \sqrt{\dfrac{3\sqrt{2}}{2}} \approx 1{,}4565$.

  > **2. Démarche.** On développe le carré, en utilisant $\left(\sqrt{x}\right)^2 = x$.

  $$
  \begin{aligned}
  \frac{\left(\sqrt{x} - \sqrt{y}\right)^2}{2} &= \frac{x - 2\sqrt{x}\sqrt{y} + y}{2} \\
  &= \frac{x + y}{2} - \sqrt{xy}.
  \end{aligned}
  $$

  Un carré est positif ou nul, donc $\dfrac{x + y}{2} - \sqrt{xy} \geq 0$.

  > **3. Démarche.** Récurrence : on encadre chacune des deux moyennes à l’aide de $b_n \leq a_n$.

  Pour $n \in \N$, on note $P(n)$ la propriété : $1 \leq b_n \leq a_n \leq 2$.

  **Initialisation.** $b_0 = 1$ et $a_0 = 2$, donc $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $1 \leq b_n \leq a_n \leq 2$.

  - Minoration de $b_{n+1}$ : comme $a_n \geq b_n > 0$, on a $a_n b_n \geq b_n^2$. La racine carrée est croissante, donc

    $$
    b_{n+1} = \sqrt{a_n b_n} \geq \sqrt{b_n^2} = b_n \geq 1.
    $$

  - Majoration de $a_{n+1}$ : comme $b_n \leq a_n$,

    $$
    a_{n+1} = \frac{a_n + b_n}{2} \leq \frac{a_n + a_n}{2} = a_n \leq 2.
    $$

  - Comparaison : d’après la question 2 avec $x = a_n$ et $y = b_n$, strictement positifs, $b_{n+1} \leq a_{n+1}$.

  Ainsi $1 \leq b_{n+1} \leq a_{n+1} \leq 2$ : $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $1 \leq b_n \leq a_n \leq 2$.

  > **4. Démarche.** Les calculs de l’hérédité donnent aussi les sens de variation ; on conclut avec le théorème de convergence monotone.

  On a vu, pour tout $n$, que $b_{n+1} \geq b_n$ et $a_{n+1} \leq a_n$ : $(b_n)$ est croissante et $(a_n)$ est décroissante.

  $(a_n)$ est décroissante et minorée par $1$ : elle converge vers un réel $\ell$. $(b_n)$ est croissante et majorée par $2$ : elle converge vers un réel $\ell'$.

  > **5. Démarche.** On passe à la limite dans $a_{n+1} = \dfrac{a_n + b_n}{2}$, puis on utilise le sens de variation de chaque suite.

  **Étape 1 : les deux limites sont égales.** La suite $(a_{n+1})$ a les mêmes termes que $(a_n)$, décalés d’un rang : elle tend aussi vers $\ell$. Par opérations sur les limites, $\dfrac{a_n + b_n}{2}$ tend vers $\dfrac{\ell + \ell'}{2}$. Par unicité de la limite :

  $$
  \begin{aligned}
  \ell = \frac{\ell + \ell'}{2} &\iff 2\ell = \ell + \ell' \\
  &\iff \ell = \ell'.
  \end{aligned}
  $$

  **Étape 2 : encadrement.** $(b_n)$ est croissante et converge vers $M$, donc $b_n \leq M$ pour tout $n$ (propriété du cours). De même, $(a_n)$ est décroissante et converge vers $M$, donc $a_n \geq M$ pour tout $n$.

  > **6. Démarche.** La question 2 donne $d_{n+1}$ en fonction de $\sqrt{a_n} - \sqrt{b_n}$, que l’on exprime avec $d_n$ grâce à la quantité conjuguée.

  **Étape 1 : écrire $d_{n+1}$ avec un carré.** D’après la question 2, $d_{n+1} = a_{n+1} - b_{n+1} = \dfrac{\left(\sqrt{a_n} - \sqrt{b_n}\right)^2}{2}$. Or, comme $\sqrt{a_n} + \sqrt{b_n} > 0$ :

  $$
  \begin{aligned}
  \sqrt{a_n} - \sqrt{b_n} &= \frac{\left(\sqrt{a_n} - \sqrt{b_n}\right)\left(\sqrt{a_n} + \sqrt{b_n}\right)}{\sqrt{a_n} + \sqrt{b_n}} \\
  &= \frac{a_n - b_n}{\sqrt{a_n} + \sqrt{b_n}} \\
  &= \frac{d_n}{\sqrt{a_n} + \sqrt{b_n}}.
  \end{aligned}
  $$

  **Conclusion.** En élevant au carré et en divisant par $2$, on obtient la formule demandée.

  > **7. Démarche.** On minore le dénominateur avec $a_n \geq 1$ et $b_n \geq 1$.

  D’après la question 3, $\sqrt{a_n} \geq 1$ et $\sqrt{b_n} \geq 1$, donc $\left(\sqrt{a_n} + \sqrt{b_n}\right)^2 \geq 2^2 = 4$, et $2\left(\sqrt{a_n} + \sqrt{b_n}\right)^2 \geq 8$. Comme $d_n^2 \geq 0$ :

  $$
  d_{n+1} \leq \frac{d_n^2}{8}.
  $$

  > **8. Démarche.** Récurrence : en élevant au carré, l’exposant $2^n$ devient $2^{n+1}$.

  **Initialisation.** $d_0 = 2 - 1 = 1$ et $8 \times \left(\dfrac{1}{8}\right)^{2^0} = 8 \times \dfrac{1}{8} = 1$ : l’inégalité est vraie pour $n = 0$.

  **Hérédité.** Soit $n \in \N$ tel que $0 \leq d_n \leq 8 \times \left(\dfrac{1}{8}\right)^{2^n}$ (on sait que $d_n \geq 0$ d’après la question 3). La fonction carré est croissante sur $\interfo{0}{+\infty}$, donc, avec la question 7 :

  $$
  \begin{aligned}
  d_{n+1} &\leq \frac{d_n^2}{8} \\
  &\leq \frac{64}{8} \times \left(\left(\frac{1}{8}\right)^{2^n}\right)^2 \\
  &= 8 \times \left(\frac{1}{8}\right)^{2 \times 2^n} \\
  &= 8 \times \left(\frac{1}{8}\right)^{2^{n+1}}.
  \end{aligned}
  $$

  **Conclusion.** L’inégalité est vraie pour tout entier naturel $n$.

  > **9. Démarche.** Chaque couple $(b_n \,;\, a_n)$ encadre $M$ ; on choisit $n$ pour que la majoration de $d_n$ soit inférieure à $10^{-6}$.

  **Étape 1 : choisir le rang.** Pour $n = 3$, la majoration de la question 8 donne

  $$
  \begin{aligned}
  d_3 &\leq 8 \times \left(\frac{1}{8}\right)^{8} \\
  &= \frac{1}{8^7} \approx 4{,}8 \times 10^{-7} < 10^{-6}.
  \end{aligned}
  $$

  **Étape 2 : encadrer $M$.** D’après la question 5, $b_3 \leq M \leq a_3$. À la calculatrice :

  $$
  1{,}45679101 \leq b_3 \leq M \leq a_3 \leq 1{,}45679105.
  $$

  **Conclusion.** $M \approx 1{,}456791$ à $10^{-6}$ près.

  **Étape 3 : comparaison avec la dichotomie.** À l’étape suivante, $d_4 \leq \dfrac{1}{8^{15}} \approx 2{,}8 \times 10^{-14}$ : le nombre de décimales exactes double environ à chaque étape. Avec la dichotomie, l’amplitude est seulement divisée par $2$. Pour passer d’une amplitude $1$ à une amplitude inférieure à $10^{-6}$, il faudrait une vingtaine d’étapes, car $2^{20} \approx 10^6$.

  **À retenir.** Deux suites, l’une croissante et l’autre décroissante, telles que $b_n \leq a_n$ et $a_n - b_n \to 0$, convergent vers la même limite, coincée entre elles à chaque rang : chaque couple $(b_n \,;\, a_n)$ donne un encadrement de la limite. L’inégalité $\dfrac{x + y}{2} \geq \sqrt{xy}$ se démontre en reconnaissant un carré. Quand l’écart vérifie $d_{n+1} \leq k\,d_n^2$, la convergence est extrêmement rapide.
---
