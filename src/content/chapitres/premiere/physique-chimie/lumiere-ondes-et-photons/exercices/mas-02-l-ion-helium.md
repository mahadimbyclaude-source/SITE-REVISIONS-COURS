---
titre: L’ion hélium, faux jumeau de l’hydrogène
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - lumiere-ondes-et-photons
ordre: 2
enonce: |
  En 1896, l’astronome Pickering observa dans le spectre d’une étoile des raies qui ressemblaient à celles de l’hydrogène… mais avec des raies supplémentaires, intercalées entre elles. On sait aujourd’hui qu’elles sont émises par l’ion hélium $\mathrm{He^+}$, qui n’a qu’un électron, comme l’atome d’hydrogène.

  Pour une entité à un seul électron dont le noyau porte $Z$ charges élémentaires, les niveaux d’énergie valent
  $$
  E_n = -\frac{13,6\,Z^2}{n^2}\ \text{eV}, \qquad n = 1, 2, 3, \ldots
  $$

  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J. Pour l’hydrogène, $Z = 1$ ; pour l’ion $\mathrm{He^+}$, $Z = 2$.

  **Partie A. Les niveaux**

  1. Calculer les quatre premiers niveaux d’énergie de l’hydrogène et de l’ion $\mathrm{He^+}$. Représenter les deux diagrammes côte à côte.
  2. Quelle énergie faut-il fournir pour arracher l’électron de l’ion $\mathrm{He^+}$ dans son état fondamental ? Comparer à l’hydrogène.

  **Partie B. Des raies qui coïncident**

  3. Calculer la longueur d’onde de la raie émise par l’hydrogène lors de la transition du niveau $3$ au niveau $2$.
  4. Calculer la longueur d’onde de la raie émise par l’ion $\mathrm{He^+}$ lors de la transition du niveau $6$ au niveau $4$. Que remarque-t-on ?
  5. Montrer que, de façon générale, la transition $2p \to 2q$ de l’ion $\mathrm{He^+}$ (avec $p > q$ entiers) a exactement la même énergie que la transition $p \to q$ de l’hydrogène.
  6. Expliquer alors l’observation de Pickering : d’où viennent les raies « supplémentaires » ? Calculer la longueur d’onde de la transition $5 \to 4$ de $\mathrm{He^+}$ et dire si elle est visible.

  **Partie C. Distinguer les deux**

  7. Dans un spectre d’absorption, un gaz froid absorbe surtout à partir de son état fondamental. Calculer la plus grande longueur d’onde absorbée à partir du niveau $1$ par l’hydrogène, puis par l’ion $\mathrm{He^+}$. Dans quels domaines se situent-elles ? Permettent-elles de distinguer les deux entités ?
indices:
  - |
    Piste générale : pour $\mathrm{He^+}$, $E_n = -\dfrac{54,4}{n^2}$ eV. L’énergie du photon émis vaut $\Delta E = E_\text{haut} - E_\text{bas}$, et $\lambda = \dfrac{h\,c}{\Delta E}$ (avec $\Delta E$ en joules). Ioniser, c’est amener l’électron au niveau d’énergie $0$.
  - |
    Plus précis : $\dfrac{54,4}{(2n)^2} = \dfrac{13,6}{n^2}$ : le niveau $2n$ de $\mathrm{He^+}$ a la même énergie que le niveau $n$ de l’hydrogène. Transition $3 \to 2$ de H et $6 \to 4$ de $\mathrm{He^+}$ : $\Delta E \approx 1,89$ eV, $\lambda \approx 658$ nm.
correction: |
  > **1. Démarche.** On applique la formule avec $Z = 1$, puis $Z = 2$ ($Z^2 = 4$).

  | $n$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- |
  | Hydrogène (eV) | $-13,6$ | $-3,40$ | $-1,51$ | $-0,85$ |
  | $\mathrm{He^+}$ (eV) | $-54,4$ | $-13,6$ | $-6,04$ | $-3,40$ |

  Les niveaux de $\mathrm{He^+}$ sont quatre fois plus « profonds ». On remarque déjà que $E_2(\mathrm{He^+}) = E_1(\mathrm{H})$ et $E_4(\mathrm{He^+}) = E_2(\mathrm{H})$.

  > **2. Démarche.** Ioniser l’ion, c’est faire passer l’électron du niveau $E_1$ au niveau $0$.

  Il faut fournir $0 - (-54,4) = 54,4$ eV, quatre fois plus que pour l’hydrogène ($13,6$ eV). Le noyau d’hélium, deux fois plus chargé, retient beaucoup plus fortement son électron.

  > **3. Démarche.** $\Delta E = E_3 - E_2$, conversion en joules, puis $\lambda = \dfrac{h\,c}{\Delta E}$.

  $\Delta E = -1,51 - (-3,40) \approx 1,89$ eV $\approx 3,02 \times 10^{-19}$ J, donc

  $$
  \lambda = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{3,02 \times 10^{-19}} \approx 6,58 \times 10^{-7}\ \text{m} = 658\ \text{nm}.
  $$

  C’est la raie rouge de l’hydrogène.

  > **4. Démarche.** Même calcul avec les niveaux de $\mathrm{He^+}$.

  $E_6(\mathrm{He^+}) = -\dfrac{54,4}{36} \approx -1,51$ eV et $E_4 = -3,40$ eV : $\Delta E \approx 1,89$ eV, donc $\lambda \approx 658$ nm. C’est **exactement** la même raie que celle de l’hydrogène.

  > **5. Démarche.** On calcule le niveau $2n$ de $\mathrm{He^+}$ et on le compare au niveau $n$ de l’hydrogène.

  $$
  E_{2n}(\mathrm{He^+}) = -\frac{13,6 \times 4}{(2n)^2} = -\frac{13,6 \times 4}{4\,n^2} = -\frac{13,6}{n^2} = E_n(\mathrm{H}).
  $$

  Donc $E_{2p}(\mathrm{He^+}) - E_{2q}(\mathrm{He^+}) = E_p(\mathrm{H}) - E_q(\mathrm{H})$ : les deux transitions émettent des photons de même énergie, donc de même longueur d’onde.

  > **6. Démarche.** Les transitions de $\mathrm{He^+}$ entre niveaux pairs « copient » celles de l’hydrogène ; les autres (vers ou depuis un niveau impair) n’ont pas d’équivalent.

  Les transitions de $\mathrm{He^+}$ entre deux niveaux pairs donnent les mêmes raies que l’hydrogène, d’où la ressemblance. Mais $\mathrm{He^+}$ a aussi des niveaux impairs ($n = 3, 5, 7\ldots$), qui n’ont pas d’équivalent dans l’hydrogène : les transitions qui les font intervenir donnent des raies intercalées. Par exemple, pour $5 \to 4$ :

  $\Delta E = 54,4 \times \left(\dfrac{1}{16} - \dfrac{1}{25}\right) \approx 1,22$ eV $\approx 1,96 \times 10^{-19}$ J, donc $\lambda \approx \dfrac{1,989 \times 10^{-25}}{1,96 \times 10^{-19}} \approx 1,02 \times 10^{-6}$ m, soit environ $1\,020$ nm. Cette raie est dans l’infrarouge proche, invisible à l’œil (d’autres raies de la série, comme $7 \to 4$ vers $543$ nm, tombent dans le visible).

  > **7. Démarche.** La plus grande longueur d’onde correspond à la plus petite énergie absorbée, c’est-à-dire à la transition $1 \to 2$.

  - Hydrogène : $\Delta E = -3,40 - (-13,6) = 10,2$ eV, $\lambda \approx 122$ nm.
  - $\mathrm{He^+}$ : $\Delta E = -13,6 - (-54,4) = 40,8$ eV, $\lambda \approx 30,5$ nm.

  Les deux sont dans l’ultraviolet lointain, à des longueurs d’onde très différentes : on peut distinguer les deux entités par leurs raies d’absorption, mais seulement avec des instruments placés au-dessus de l’atmosphère, qui absorbe ces UV.

  **À retenir.** Les niveaux d’énergie d’un atome sont quantifiés ; chaque raie correspond à une transition, avec $\Delta E = h\,\nu = \dfrac{h\,c}{\lambda}$. Deux entités différentes peuvent avoir quelques raies communes ; c’est l’ensemble du spectre, véritable « empreinte », qui permet de les identifier.
---
