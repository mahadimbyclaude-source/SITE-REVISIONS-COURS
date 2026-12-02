---
titre: Appliquer l’inégalité de Bienaymé-Tchebychev
type: application
notion: Inégalité de Bienaymé-Tchebychev
difficulte: Facile
ordre: 6

enonce: |
  Une variable aléatoire $X$ a pour espérance $50$ et pour variance $16$. On ne connaît pas sa loi.

  1. Majorer la probabilité $P\big(|X - 50| \geq 10\big)$.
  2. En déduire une minoration de $P(40 < X < 60)$.
  3. Majorer la probabilité que $X$ s’écarte de son espérance d’au moins deux écarts-types.
  4. Déterminer un réel $\delta > 0$ tel que l’on soit sûr que $P\big(|X - 50| \geq \delta\big) \leq 0,05$.
  5. La taille (en cm) des adultes d’une population a pour espérance $175$ et pour écart-type $7$. Montrer qu’au moins $75$ % de la population mesure strictement entre $161$ cm et $189$ cm.

indices:
  - |
    $P\big(|X - \mu| \geq \delta\big) \leq \dfrac{V(X)}{\delta^2}$. L’événement $\{40 < X < 60\}$ est le contraire de $\{|X - 50| \geq 10\}$.
  - |
    L’écart-type vaut $\sqrt{16} = 4$. Pour la question 4, il suffit que $\dfrac{16}{\delta^2} \leq 0,05$. Pour la question 5, $161$ et $189$ sont à deux écarts-types de $175$.

correction: |
  > **1. Démarche.** Application directe de l’inégalité avec $\mu = 50$, $V = 16$ et $\delta = 10$.

  $P\big(|X - 50| \geq 10\big) \leq \dfrac{16}{10^2} = 0,16$.

  > **2. Démarche.** On passe au complémentaire : $40 < X < 60$ équivaut à $|X - 50| < 10$.

  $P(40 < X < 60) = 1 - P\big(|X - 50| \geq 10\big) \geq 1 - 0,16 = 0,84$.

  > **3. Démarche.** $\sigma = \sqrt{16} = 4$, donc deux écarts-types font $\delta = 8$.

  $P\big(|X - 50| \geq 8\big) \leq \dfrac{16}{64} = \dfrac{1}{4}$. C’est le cas $k = 2$ de la règle $P\big(|X - \mu| \geq k\sigma\big) \leq \dfrac{1}{k^2}$.

  > **4. Démarche.** On choisit $\delta$ pour que le majorant soit inférieur ou égal à $0,05$.

  $\dfrac{16}{\delta^2} \leq 0,05 \iff \delta^2 \geq 320 \iff \delta \geq \sqrt{320} \approx 17,9$. Avec $\delta = 18$, on est sûr que $P\big(|X - 50| \geq 18\big) \leq 0,05$.

  > **5. Démarche.** On reconnaît un intervalle centré sur l’espérance, de demi-largeur deux écarts-types, puis on passe au complémentaire.

  $161 = 175 - 2 \times 7$ et $189 = 175 + 2 \times 7$. Si $T$ est la taille d’un adulte choisi au hasard, $P\big(|T - 175| \geq 14\big) \leq \dfrac{49}{196} = \dfrac{1}{4}$, donc $P(161 < T < 189) \geq \dfrac{3}{4}$ : au moins $75$ % de la population.

  **À retenir.** L’inégalité de Bienaymé-Tchebychev majore la probabilité de s’écarter d’au moins $\delta$ de l’espérance par $\dfrac{V}{\delta^2}$, sans connaître la loi. Par complémentaire, elle minore la probabilité d’être dans un intervalle centré sur l’espérance.
---
