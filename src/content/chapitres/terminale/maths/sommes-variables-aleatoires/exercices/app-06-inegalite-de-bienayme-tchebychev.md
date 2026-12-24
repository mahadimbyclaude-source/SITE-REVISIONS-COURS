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

  L’inégalité s’écrit $P\big(|X - \mu| \geq \delta\big) \leq \dfrac{V(X)}{\delta^2}$. Avec $\mu = 50$, $V(X) = 16$ et $\delta = 10$ :

  $$
  P\big(|X - 50| \geq 10\big) \leq \frac{16}{10^2} = 0{,}16.
  $$

  > **2. Démarche.** On passe au complémentaire : $40 < X < 60$ équivaut à $|X - 50| < 10$.

  **Étape 1 : événement contraire.** $40 < X < 60$ signifie $-10 < X - 50 < 10$, c’est-à-dire $|X - 50| < 10$. C’est le contraire de $|X - 50| \geq 10$.

  **Étape 2 : minoration.**

  $$
  \begin{aligned}
  P(40 < X < 60) &= 1 - P\big(|X - 50| \geq 10\big) \\
  &\geq 1 - 0{,}16 \\
  &\geq 0{,}84.
  \end{aligned}
  $$

  **Conclusion.** $X$ est strictement entre $40$ et $60$ avec une probabilité d’au moins $0{,}84$.

  > **3. Démarche.** $\sigma = \sqrt{16} = 4$, donc deux écarts-types font $\delta = 8$.

  **Étape 1 : écart.** $\sigma = \sqrt{16} = 4$, donc deux écarts-types font $\delta = 8$.

  **Étape 2 : inégalité.**

  $$
  P\big(|X - 50| \geq 8\big) \leq \frac{16}{8^2} = \frac{16}{64} = \frac{1}{4}.
  $$

  **Conclusion.** Cette probabilité est au plus $0{,}25$. C’est le cas $k = 2$ de la règle $P\big(|X - \mu| \geq k\sigma\big) \leq \dfrac{1}{k^2}$.

  > **4. Démarche.** On choisit $\delta$ pour que le majorant soit inférieur ou égal à $0{,}05$.

  **Étape 1 : condition suffisante.** $P\big(|X - 50| \geq \delta\big) \leq \dfrac{16}{\delta^2}$. Il suffit que ce majorant ne dépasse pas $0{,}05$ :

  $$
  \begin{aligned}
  \frac{16}{\delta^2} \leq 0{,}05 &\iff \delta^2 \geq \frac{16}{0{,}05} \\
  &\iff \delta^2 \geq 320 \\
  &\iff \delta \geq \sqrt{320}.
  \end{aligned}
  $$

  Or $\sqrt{320} \approx 17{,}9$.

  **Conclusion.** Avec $\delta = 18$, on est sûr que $P\big(|X - 50| \geq 18\big) \leq 0{,}05$.

  > **5. Démarche.** On reconnaît un intervalle centré sur l’espérance, de demi-largeur deux écarts-types, puis on passe au complémentaire.

  **Étape 1 : intervalle centré.** $161 = 175 - 14$ et $189 = 175 + 14$, avec $14 = 2 \times 7$. On note $T$ la taille d’un adulte choisi au hasard : $161 < T < 189 \iff |T - 175| < 14$.

  **Étape 2 : inégalité.** $V(T) = 7^2 = 49$ :

  $$
  \begin{aligned}
  P\big(|T - 175| \geq 14\big) \leq \frac{49}{14^2} &= \frac{49}{196} \\
  &= \frac{1}{4}.
  \end{aligned}
  $$

  **Étape 3 : complémentaire.** $P(161 < T < 189) \geq 1 - \dfrac{1}{4} = \dfrac{3}{4}$.

  **Conclusion.** Au moins $75$ % de la population mesure strictement entre $161$ cm et $189$ cm.

  **À retenir.** L’inégalité de Bienaymé-Tchebychev majore la probabilité de s’écarter d’au moins $\delta$ de l’espérance par $\dfrac{V}{\delta^2}$, sans connaître la loi. Par complémentaire, elle minore la probabilité d’être dans un intervalle centré sur l’espérance.
---
