---
titre: Le spectre de l’atome d’hydrogène
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - lumiere-ondes-et-photons
ordre: 1

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  Les niveaux d’énergie de l’atome d’hydrogène sont donnés par la relation

  $$
  E_n = -\frac{13,6}{n^2}\ \text{eV}
  $$

  où $n$ est un entier non nul.

  1. Calculer $E_1$, $E_2$, $E_3$, $E_4$, $E_5$ et $E_6$. Que deviennent les niveaux d’énergie quand $n$ devient très grand ? À quoi cela correspond-il ?
  2. La série de Balmer regroupe les raies émises lors des transitions d’un niveau $n \geq 3$ vers le niveau $2$. Calculer la longueur d’onde des raies correspondant à $n = 3$, $4$, $5$ et $6$.
  3. Les longueurs d’onde mesurées de ces raies valent $656$, $486$, $434$ et $410$ nm. Le modèle est-il validé ?
  4. Calculer la longueur d’onde de la raie émise lors de la transition $7 \to 2$. Est-elle visible ?
  5. Quand $n$ devient très grand, vers quelle longueur d’onde les raies de Balmer se rapprochent-elles ?
  6. La série de Lyman regroupe les transitions vers le niveau $1$. Montrer qu’aucune de ces raies n’est visible.
  7. Un photon peut ioniser un atome d’hydrogène dans son état fondamental si son énergie est au moins égale à l’énergie d’ionisation. Calculer la longueur d’onde maximale d’un tel photon.

indices:
  - |
    Pour une transition $n \to 2$ : $\Delta E = E_n - E_2$, puis $\lambda = \dfrac{h\,c}{\Delta E}$ avec $\Delta E$ en joules.
  - |
    Quand $n$ devient très grand, $E_n$ se rapproche de $0$.
  - |
    La plus petite énergie de la série de Lyman est celle de la transition $2 \to 1$.

correction: |
  > **Démarche générale.** Une formule donne tous les niveaux d’énergie ; chaque transition donne une raie de longueur d’onde $\lambda = \dfrac{h\,c}{E_\text{haut} - E_\text{bas}}$. On compare ensuite les longueurs d’onde calculées au spectre observé.

  > **1. Démarche.** On remplace $n$ par sa valeur dans la formule.

  $E_1 = -13,6$ eV ; $E_2 = -3,40$ eV ; $E_3 \approx -1,51$ eV ; $E_4 = -0,850$ eV ; $E_5 = -0,544$ eV ; $E_6 \approx -0,378$ eV.

  Quand $n$ devient très grand, $E_n$ se rapproche de $0$ : c’est l’énergie de l’atome ionisé, l’électron étant arraché.

  > **2. Démarche.** Pour chaque niveau de départ : $\Delta E = E_n - E_2$, conversion en joules, puis $\lambda = \dfrac{h\,c}{\Delta E}$, avec $h\,c \approx 1,989 \times 10^{-25}$ J·m.

  <div class="tableau-defilant">

  | Transition | $\Delta E$ (eV) | $\Delta E$ (J) | $\lambda$ (nm) |
  | --- | --- | --- | --- |
  | $3 \to 2$ | $1,89$ | $3,02 \times 10^{-19}$ | $658$ |
  | $4 \to 2$ | $2,55$ | $4,08 \times 10^{-19}$ | $488$ |
  | $5 \to 2$ | $2,86$ | $4,57 \times 10^{-19}$ | $435$ |
  | $6 \to 2$ | $3,02$ | $4,84 \times 10^{-19}$ | $411$ |

  </div>

  > **3. Démarche.** On compare valeurs calculées et mesurées.

  Les écarts sont de $1$ à $2$ nm, soit moins de $0,5$ % : ils s’expliquent par les arrondis sur les constantes. Le modèle des niveaux d’énergie est validé.

  > **4. Démarche.** Même méthode avec $E_7 = -\dfrac{13,6}{49} \approx -0,278$ eV.

  $$
  \Delta E = -0,278 - (-3,40) \approx 3,12\ \text{eV} \approx 4,99 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{4,99 \times 10^{-19}} \approx 399\ \text{nm}
  $$

  Cette raie, juste en dessous de $400$ nm, est à la limite du visible et de l’ultraviolet : elle est pratiquement invisible.

  > **5. Démarche.** Quand $n$ devient très grand, $\Delta E$ se rapproche de $0 - E_2 = 3,40$ eV.

  $$
  \lambda = \frac{1,989 \times 10^{-25}}{3,40 \times 1,60 \times 10^{-19}} \approx 3,66 \times 10^{-7}\ \text{m} = 366\ \text{nm}
  $$

  Les raies de Balmer se resserrent vers $366$ nm, dans l’ultraviolet.

  > **6. Démarche.** On calcule la plus petite énergie de la série et on la compare à $3,1$ eV, énergie d’un photon violet.

  La transition la moins énergétique est $2 \to 1$ : $\Delta E = -3,40 - (-13,6) = 10,2$ eV, soit $\lambda \approx 122$ nm. Toutes les autres raies de Lyman sont encore plus énergétiques : elles sont toutes ultraviolettes, donc invisibles.

  > **7. Démarche.** L’énergie d’ionisation depuis l’état fondamental vaut $0 - E_1 = 13,6$ eV ; un photon plus énergétique a une longueur d’onde plus courte.

  $$
  \lambda_\text{max} = \frac{1,989 \times 10^{-25}}{13,6 \times 1,60 \times 10^{-19}} \approx 9,14 \times 10^{-8}\ \text{m} = 91,4\ \text{nm}
  $$

  Tout photon de longueur d’onde inférieure à $91,4$ nm peut ioniser l’atome ; l’énergie en excès est alors emportée par l’électron arraché. C’est la seule situation où l’énergie du photon n’a pas besoin d’être exactement égale à un écart entre niveaux.

  **À retenir.** Le spectre de l’hydrogène s’explique entièrement par ses niveaux d’énergie : chaque raie correspond à une transition, avec $\lambda = \dfrac{h\,c}{E_\text{haut} - E_\text{bas}}$. Seules quelques transitions vers le niveau $2$ donnent des raies visibles.
---
