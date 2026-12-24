---
titre: Combien d’écarts-types ?
type: application
notion: Inégalité de Bienaymé-Tchebychev
difficulte: Facile
ordre: 9

enonce: |
  Soit $X$ une variable aléatoire d’espérance $\mu$ et d’écart-type $\sigma > 0$.

  1. En appliquant l’inégalité de Bienaymé-Tchebychev avec $\delta = k\sigma$ ($k > 0$), montrer que
     $$
     P\big(|X - \mu| \geq k\sigma\big) \leq \frac{1}{k^2}.
     $$
  2. Que donne cette inégalité pour $k = 1$ ? pour $k = 2$ ? pour $k = 3$ ? pour $k = 10$ ?
  3. Traduire le résultat pour $k = 3$ par une minoration de $P(\mu - 3\sigma < X < \mu + 3\sigma)$.
  4. Un fabricant de vis annonce une longueur moyenne de $40$ mm, avec un écart-type de $0,2$ mm. Une vis est refusée si sa longueur diffère de $40$ mm d’au moins $1$ mm. Majorer la proportion de vis refusées.

indices:
  - |
    $V(X) = \sigma^2$, donc $\dfrac{V(X)}{(k\sigma)^2} = \dfrac{\sigma^2}{k^2\sigma^2}$. Pour la question 3, utilise le complémentaire.
  - |
    Question 4 : $1$ mm, c’est combien d’écarts-types ?

correction: |
  > **1. Démarche.** On remplace $\delta$ par $k\sigma$ et $V(X)$ par $\sigma^2$ dans l’inégalité.

  On remplace $\delta$ par $k\sigma$, qui est strictement positif, et $V(X)$ par $\sigma^2$ :

  $$
  \begin{aligned}
  P\big(|X - \mu| \geq k\sigma\big) &\leq \frac{\sigma^2}{(k\sigma)^2} \\
  &\leq \frac{\sigma^2}{k^2\sigma^2} \\
  &\leq \frac{1}{k^2}.
  \end{aligned}
  $$

  > **2. Démarche.** On remplace $k$ par les valeurs proposées.

  | $k$ | Majorant $\dfrac{1}{k^2}$ | Interprétation |
  | --- | --- | --- |
  | $1$ | $1$ | l’inégalité n’apporte rien |
  | $2$ | $\dfrac{1}{4} = 0{,}25$ | au plus $25$ % de chances de s’écarter d’au moins $2\sigma$ |
  | $3$ | $\dfrac{1}{9} \approx 0{,}111$ | au plus $11{,}2$ % de chances de s’écarter d’au moins $3\sigma$ |
  | $10$ | $\dfrac{1}{100} = 0{,}01$ | au plus $1$ % de chances de s’écarter d’au moins $10\sigma$ |

  > **3. Démarche.** L’intervalle ouvert $\interoo{\mu - 3\sigma}{\mu + 3\sigma}$ correspond à l’événement $|X - \mu| < 3\sigma$, contraire de $|X - \mu| \geq 3\sigma$.

  **Étape 1 : événement contraire.** $\mu - 3\sigma < X < \mu + 3\sigma$ signifie $|X - \mu| < 3\sigma$. C’est le contraire de $|X - \mu| \geq 3\sigma$.

  **Étape 2 : minoration.**

  $$
  \begin{aligned}
  P(\mu - 3\sigma < X < \mu + 3\sigma) &\geq 1 - \frac{1}{9} \\
  &\geq \frac{8}{9}.
  \end{aligned}
  $$

  **Conclusion.** Quelle que soit la loi de $X$, cette probabilité est au moins $\dfrac{8}{9} \approx 0{,}889$.

  > **4. Démarche.** On exprime l’écart toléré en nombre d’écarts-types.

  **Étape 1 : écart en nombre d’écarts-types.** $\dfrac{1}{0{,}2} = 5$, donc $1$ mm $= 5\sigma$.

  **Étape 2 : inégalité avec $k = 5$.** On note $L$ la longueur d’une vis (en mm) :

  $$
  P\big(|L - 40| \geq 1\big) \leq \frac{1}{5^2} = 0{,}04.
  $$

  **Conclusion.** Au plus $4$ % des vis sont refusées.

  **À retenir.** Quelle que soit la loi, la probabilité qu’une variable s’écarte de son espérance d’au moins $k$ écarts-types est au plus $\dfrac{1}{k^2}$. Mesurer un écart en nombre d’écarts-types est une façon naturelle de juger s’il est « grand ».
---
