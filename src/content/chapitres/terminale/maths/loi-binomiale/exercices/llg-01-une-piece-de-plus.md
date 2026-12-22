---
titre: Une pièce de plus
type: llg
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - loi-binomiale
  - denombrement
  - suites
ordre: 1
enonce: |
  Alice et Basile lancent des pièces équilibrées. Tous les lancers sont indépendants. Celui des deux qui obtient le plus de « pile » gagne.

  1. Alice et Basile lancent chacun $n$ pièces, avec $n \geq 1$. On note $p_n$ la probabilité qu’ils obtiennent le même nombre de « pile ». Montrer que

     $$
     p_n = \frac{1}{4^n}\binom{2n}{n}.
     $$
  2. En déduire, en fonction de $p_n$, la probabilité qu’Alice gagne.
  3. Alice lance maintenant $n + 1$ pièces et Basile seulement $n$. Quelle est la probabilité qu’Alice obtienne **strictement** plus de « pile » que Basile ? On attend un raisonnement sans calcul.
  4. Montrer que, pour tout $n \geq 1$, $\dfrac{p_{n+1}}{p_n} = \dfrac{2n + 1}{2n + 2}$, puis que

     $$
     \frac{1}{2\sqrt{n}} \leq p_n \leq \frac{1}{\sqrt{2n + 1}}.
     $$

     En déduire la limite de $(p_n)$. Que signifie ce résultat pour le jeu ?
  5. Montrer que la suite $\bigl(\sqrt{n}\,p_n\bigr)$ converge vers un réel de l’intervalle $\interff{\dfrac{1}{2}}{\dfrac{\sqrt{2}}{2}}$.
indices:
  - |
    Piste générale : avec une pièce équilibrée, « pile » et « face » jouent le même rôle. Pour 1, remplace les « pile » de Basile par ses « face ». Pour 3, compare aussi les nombres de « face » d’Alice et de Basile.
  - |
    Plus précis : pour 1, $X = Y$ équivaut à $X + (n - Y) = n$. Pour 3, montre qu’Alice a strictement plus de « pile » ou strictement plus de « face » que Basile, mais jamais les deux. Pour 5, étudie le quotient de deux termes consécutifs de $n\,p_n^2$.
correction: |
  > **1. Démarche.** On compte les « pile » d’Alice et les « face » de Basile. L’égalité des scores devient une condition sur un seul nombre, qui suit une loi binomiale sur $2n$ lancers.

  Soit $X$ et $Y$ les nombres de « pile » d’Alice et de Basile, et $Y' = n - Y$ le nombre de « face » de Basile. Alors $X = Y$ équivaut à $X + Y' = n$.

  Dans l’ensemble des $2n$ lancers, on appelle « succès » un « pile » pour Alice et un « face » pour Basile. Les $2n$ lancers sont indépendants et chacun a une probabilité de succès égale à $\dfrac{1}{2}$. Le nombre de succès $X + Y'$ suit donc la loi binomiale $\mathcal{B}\left(2n\,;\,\dfrac{1}{2}\right)$, et

  $$
  p_n = P(X + Y' = n) = \binom{2n}{n}\left(\frac{1}{2}\right)^n\left(\frac{1}{2}\right)^n = \frac{1}{4^n}\binom{2n}{n}.
  $$

  > **2. Démarche.** Les deux joueurs sont dans la même situation : ils ont la même probabilité de gagner.

  Par symétrie, $P(X > Y) = P(Y > X)$. De plus, $P(X > Y) + P(Y > X) + P(X = Y) = 1$. Donc

  $$
  P(X > Y) = \frac{1 - p_n}{2}.
  $$

  > **3. Démarche.** Alice a une pièce de plus. On compare à la fois les « pile » et les « face » : elle doit avoir l’avantage sur l’un des deux, et sur un seul.

  Soit $X$ le nombre de « pile » d’Alice sur $n + 1$ lancers, et $Y$ celui de Basile sur $n$ lancers. Alice a $n + 1 - X$ « face » et Basile $n - Y$. Alice a strictement plus de « face » que Basile si et seulement si

  $$
  n + 1 - X > n - Y \iff X < Y + 1 \iff X \leq Y,
  $$

  la dernière équivalence venant du fait que $X$ et $Y$ sont des entiers. L’événement « Alice a strictement plus de “face” » est donc exactement le contraire de « Alice a strictement plus de “pile” ».

  Or la pièce est équilibrée : échanger « pile » et « face » ne change pas les probabilités, et ces deux événements ont la même probabilité. Leur somme vaut $1$, donc

  $$
  P(X > Y) = \frac{1}{2}.
  $$

  Ce résultat ne dépend pas de $n$.

  > **4. Démarche.** On simplifie le quotient avec les factorielles, puis on démontre les deux inégalités par récurrence. Chaque hérédité se ramène à comparer deux nombres positifs en les élevant au carré.

  $$
  \frac{p_{n+1}}{p_n} = \frac{1}{4} \times \frac{(2n + 2)!}{\bigl((n + 1)!\bigr)^2} \times \frac{(n!)^2}{(2n)!} = \frac{(2n + 2)(2n + 1)}{4(n + 1)^2} = \frac{2n + 1}{2n + 2}.
  $$

  **Initialisation.** $p_1 = \dfrac{2}{4} = \dfrac{1}{2}$. On a bien $\dfrac{1}{2\sqrt{1}} = \dfrac{1}{2} \leq p_1$, et $p_1 = \dfrac{1}{\sqrt{4}} \leq \dfrac{1}{\sqrt{3}}$.

  **Hérédité.** Soit $n \geq 1$ tel que $\dfrac{1}{2\sqrt{n}} \leq p_n \leq \dfrac{1}{\sqrt{2n + 1}}$. En multipliant par $\dfrac{2n + 1}{2n + 2} > 0$ :

  $$
  \frac{2n + 1}{2n + 2} \times \frac{1}{2\sqrt{n}} \leq p_{n+1} \leq \frac{2n + 1}{2n + 2} \times \frac{1}{\sqrt{2n + 1}}.
  $$

  - **Minoration.** Il suffit que $\dfrac{2n + 1}{2n + 2} \times \dfrac{1}{2\sqrt{n}} \geq \dfrac{1}{2\sqrt{n + 1}}$, c’est-à-dire $(2n + 1)\sqrt{n + 1} \geq (2n + 2)\sqrt{n}$. En divisant par $\sqrt{n + 1}$, cela équivaut à $2n + 1 \geq 2\sqrt{n(n + 1)}$, puis, entre nombres positifs, à $4n^2 + 4n + 1 \geq 4n^2 + 4n$, ce qui est vrai.
  - **Majoration.** Il suffit que $\dfrac{\sqrt{2n + 1}}{2n + 2} \leq \dfrac{1}{\sqrt{2n + 3}}$, c’est-à-dire $\sqrt{(2n + 1)(2n + 3)} \leq 2n + 2$, puis $4n^2 + 8n + 3 \leq 4n^2 + 8n + 4$, ce qui est vrai.

  **Conclusion.** L’encadrement est vrai pour tout $n \geq 1$.

  Comme $\dfrac{1}{2\sqrt{n}}$ et $\dfrac{1}{\sqrt{2n + 1}}$ tendent vers $0$, $\lim\limits_{n \to +\infty} p_n = 0$ d’après le théorème des gendarmes. Avec beaucoup de pièces, l’égalité devient rare, et la probabilité qu’Alice gagne à la question 2 tend vers $\dfrac{1}{2}$. Mais $p_n$ diminue lentement : avec $50$ pièces chacun, $p_{50} \approx 0{,}08$ : environ $8$ % des parties sont encore nulles.

  > **5. Démarche.** On étudie le carré, pour éviter les racines : si $n\,p_n^2$ est croissante et majorée, elle converge.

  Soit $s_n = n\,p_n^2$ pour $n \geq 1$. Ces nombres sont strictement positifs et

  $$
  \frac{s_{n+1}}{s_n} = \frac{n + 1}{n} \times \frac{(2n + 1)^2}{4(n + 1)^2} = \frac{(2n + 1)^2}{4n(n + 1)} = \frac{4n^2 + 4n + 1}{4n^2 + 4n} > 1.
  $$

  La suite $(s_n)$ est croissante. D’après la question 4, $\dfrac{1}{4} \leq s_n \leq \dfrac{n}{2n + 1} < \dfrac{1}{2}$ : elle est majorée. Elle converge donc vers un réel $s$ tel que $\dfrac{1}{4} \leq s \leq \dfrac{1}{2}$.

  La fonction racine carrée est continue, donc $\sqrt{n}\,p_n = \sqrt{s_n}$ converge vers $\sqrt{s}$, avec $\dfrac{1}{2} \leq \sqrt{s} \leq \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.

  On peut démontrer, avec d’autres outils, que cette limite vaut $\dfrac{1}{\sqrt{\pi}} \approx 0{,}564$ : le nombre $\pi$ se cache dans les parties nulles.

  **À retenir.** Avant de calculer, on cherche une symétrie : elle donne ici des probabilités exactes sans aucune somme. Et pour étudier une suite définie par des factorielles, le quotient de deux termes consécutifs simplifie presque tout.
---
