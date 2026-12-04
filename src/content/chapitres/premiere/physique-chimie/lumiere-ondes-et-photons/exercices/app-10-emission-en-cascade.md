---
titre: Émission en cascade
type: application
notion: Niveaux d’énergie
difficulte: Moyen
ordre: 10

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  Niveaux d’énergie de l’atome d’hydrogène : $E_1 = -13,6$ eV, $E_2 = -3,40$ eV, $E_3 = -1,51$ eV, $E_4 = -0,85$ eV.

  Un atome d’hydrogène a été excité jusqu’au niveau $n = 4$. Il revient à l’état fondamental, directement ou en plusieurs étapes, en émettant un photon à chaque transition.

  1. Faire la liste de toutes les transitions possibles entre ces quatre niveaux lors de la désexcitation. Combien de raies différentes un gaz d’hydrogène excité au niveau $4$ peut-il émettre ?
  2. Calculer la longueur d’onde des radiations émises lors des transitions $4 \to 2$, $3 \to 2$ et $4 \to 3$. Préciser leur domaine.
  3. Montrer, sans calculer chaque longueur d’onde, que toutes les transitions qui aboutissent au niveau $1$ donnent des radiations ultraviolettes.
  4. Les longueurs d’onde mesurées des deux raies visibles valent $486$ nm et $656$ nm. Commenter.

indices:
  - |
    Une transition relie deux niveaux quelconques, du plus haut vers le plus bas.
  - |
    La transition la moins énergétique vers le niveau $1$ est $2 \to 1$ ; un photon de plus de $3,1$ eV est ultraviolet.

correction: |
  > **1. Démarche.** On énumère tous les couples (niveau de départ, niveau d’arrivée plus bas).

  $4 \to 3$, $4 \to 2$, $4 \to 1$, $3 \to 2$, $3 \to 1$ et $2 \to 1$ : six transitions, donc six raies différentes.

  > **2. Démarche.** $\Delta E$ en eV → J, puis $\lambda = \dfrac{h\,c}{\Delta E}$, avec $h\,c \approx 1,989 \times 10^{-25}$ J·m.

  $$
  E_4 - E_2 = 2,55\ \text{eV} = 4,08 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{4,08 \times 10^{-19}} \approx 488\ \text{nm}
  $$

  $$
  E_3 - E_2 = 1,89\ \text{eV} = 3,024 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{3,024 \times 10^{-19}} \approx 658\ \text{nm}
  $$

  $$
  E_4 - E_3 = 0,66\ \text{eV} = 1,056 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{1,056 \times 10^{-19}} \approx 1,88 \times 10^{-6}\ \text{m}
  $$

  Les deux premières raies sont visibles (bleu-vert et rouge) ; la troisième ($1,88$ µm) est dans l’infrarouge.

  > **3. Démarche.** On calcule le plus petit écart vers le niveau $1$ et on le compare à $3,1$ eV.

  La plus petite énergie émise vers le niveau $1$ est $E_2 - E_1 = 10,2$ eV ; les autres sont encore plus grandes. Toutes dépassent largement $3,1$ eV : ces photons sont ultraviolets (pour $10,2$ eV, $\lambda \approx 122$ nm).

  > **4. Démarche.** On compare valeurs calculées et mesurées.

  Les valeurs calculées ($488$ nm et $658$ nm) sont très proches des valeurs mesurées : l’écart, inférieur à $0,5$ %, vient des arrondis sur les énergies des niveaux et sur les constantes. Le modèle des niveaux d’énergie rend bien compte du spectre de l’hydrogène.

  **À retenir.** Un atome excité peut se désexciter en une ou plusieurs étapes : chaque transition donne une raie. Le nombre de raies et leurs longueurs d’onde se déduisent du diagramme de niveaux d’énergie.
---
