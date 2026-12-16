---
titre: Caractériser une batterie
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - energie-electrique
ordre: 3
enonce: |
  On veut caractériser une petite batterie, modélisée par une source réelle de tension de force électromotrice $E$ et de résistance interne $r$. On ne dispose que d’un voltmètre, d’un ampèremètre et de deux conducteurs ohmiques.

  **Partie A. Deux mesures suffisent**

  On branche successivement deux conducteurs ohmiques aux bornes de la batterie et l’on mesure :

  | Mesure | Tension $U$ (V) | Intensité $I$ (A) |
  | --- | --- | --- |
  | 1 | $4,4$ | $0,20$ |
  | 2 | $4,1$ | $0,50$ |

  1. Faire le schéma du montage, en plaçant correctement le voltmètre et l’ampèremètre.
  2. En utilisant la relation $U = E - r\,I$ pour les deux mesures, déterminer $r$ puis $E$.
  3. Pourquoi ne peut-on pas mesurer directement $E$ avec le voltmètre seul ? En fait, on le peut presque : expliquer pourquoi, en rappelant que le voltmètre est traversé par un courant extrêmement faible.
  4. Calculer l’intensité de court-circuit, si l’on reliait directement les deux bornes de la batterie par un fil de résistance négligeable. Pourquoi est-ce dangereux ?

  **Partie B. L’énergie stockée**

  La batterie porte l’indication « $10\,000$ mAh ». C’est la charge électrique qu’elle peut débiter : par exemple $10\,000$ mA pendant $1$ h, ou $1\,000$ mA pendant $10$ h.

  5. Convertir cette charge en coulombs, en utilisant $Q = I \times \Delta t$.
  6. Lors de la mesure 2, quelle puissance la batterie fournit-elle au circuit ? Quelle puissance est perdue par effet Joule à l’intérieur ? Calculer le rendement.
  7. En supposant que la batterie débite toujours $0,50$ A sous $4,1$ V jusqu’à épuisement, calculer la durée de fonctionnement et l’énergie fournie au circuit, en joules puis en wattheures.
  8. Un téléphone a une batterie de $11,5$ Wh. La charge du téléphone a un rendement de $85$ % (pertes dans les circuits de charge). Combien de charges complètes du téléphone la batterie externe permet-elle, dans les conditions de la question 7 ?
indices:
  - |
    Piste générale : on écrit $4,4 = E - 0,20\,r$ et $4,1 = E - 0,50\,r$ ; en soustrayant, $E$ disparaît. Un mAh vaut $10^{-3}$ A pendant $3\,600$ s. Énergie : $\mathcal{E} = \mathcal{P} \times \Delta t$, et $1$ Wh $= 3\,600$ J.
  - |
    Plus précis : $r = \dfrac{4,4 - 4,1}{0,50 - 0,20} = 1,0$ Ω et $E = 4,6$ V. $Q = 3,6 \times 10^{4}$ C. Durée à $0,50$ A : $20$ h ; puissance fournie : $4,1 \times 0,50 \approx 2,05$ W.
correction: |
  > **1. Démarche.** L’ampèremètre se branche en série (il mesure le courant qui le traverse), le voltmètre en dérivation (il mesure une tension entre deux points).

  La batterie, l’ampèremètre et le conducteur ohmique forment une seule boucle (montage en série). Le voltmètre est branché en dérivation aux bornes de la batterie (ou du conducteur ohmique, c’est la même tension si l’on néglige la résistance de l’ampèremètre).

  > **2. Démarche.** Deux équations, deux inconnues : on soustrait pour éliminer $E$.

  $$
  \begin{cases} 4,4 = E - 0,20\,r \\ 4,1 = E - 0,50\,r \end{cases}
  $$

  En soustrayant : $0,3 = 0,30\,r$, donc $r = 1,0$ Ω. Puis $E = 4,4 + 0,20 \times 1,0 = 4,6$ V.

  > **3. Démarche.** On regarde ce que vaut $U$ quand $I$ est presque nul.

  Le voltmètre mesure $U = E - r\,I$ ; pour lire $E$, il faudrait $I = 0$ exactement, ce qui n’est jamais le cas dès qu’un appareil est branché. Mais un voltmètre a une résistance très grande : le courant qui le traverse est extrêmement faible, et $r\,I$ est négligeable. Branché seul aux bornes de la batterie, le voltmètre indique pratiquement $E$ : c’est la « tension à vide ».

  > **4. Démarche.** En court-circuit, $U = 0$ ; donc $0 = E - r\,I_\text{cc}$.

  $I_\text{cc} = \dfrac{E}{r} = \dfrac{4,6}{1,0} = 4,6$ A. Toute la puissance convertie, $E \times I_\text{cc} \approx 21$ W, est alors dissipée par effet Joule dans la batterie, qui chauffe fortement : risque de détérioration, voire d’incendie.

  > **5. Démarche.** $Q = I \times \Delta t$, avec $I$ en ampères et $\Delta t$ en secondes.

  $10\,000$ mAh $= 10$ A $\times 3\,600$ s $= 3,6 \times 10^{4}$ C.

  > **6. Démarche.** Puissance fournie $U\,I$ ; puissance perdue $r\,I^2$ ; puissance convertie $E\,I$ ; rendement $= \dfrac{U\,I}{E\,I}$.

  Puissance fournie : $\mathcal{P} = 4,1 \times 0,50 \approx 2,05$ W ; puissance perdue : $\mathcal{P}_\text{J} = 1,0 \times 0,50^2 = 0,25$ W ; puissance convertie : $4,6 \times 0,50 = 2,3$ W (on vérifie : $2,05 + 0,25 = 2,3$). Rendement : $\eta = \dfrac{2,05}{2,3} \approx 0,89$, soit $89$ %.

  > **7. Démarche.** $\Delta t = \dfrac{Q}{I}$, puis $\mathcal{E} = \mathcal{P} \times \Delta t$.

  $\Delta t = \dfrac{3,6 \times 10^{4}}{0,50} = 7,2 \times 10^{4}$ s $= 20$ h. Énergie fournie : $\mathcal{E} = 2,05 \times 7,2 \times 10^{4} \approx 1,5 \times 10^{5}$ J, soit $\dfrac{1,48 \times 10^{5}}{3\,600} \approx 41$ Wh.

  > **8. Démarche.** Énergie utile reçue par la batterie du téléphone : $85$ % de l’énergie fournie ; on divise par l’énergie d’une charge.

  $0,85 \times 41 \approx 35$ Wh, soit $\dfrac{35}{11,5} \approx 3,0$ charges complètes. En pratique, on en obtient plutôt deux, car la tension réelle de la batterie diminue au cours de la décharge et une partie de l’énergie est perdue dans la conversion de tension.

  **À retenir.** Deux mesures de $(U\,;\,I)$ suffisent à déterminer $E$ et $r$ grâce à $U = E - r\,I$. L’énergie stockée dans une batterie se déduit de sa charge (en mAh) et de sa tension ; une partie est toujours perdue par effet Joule, dans la batterie elle-même comme dans les circuits.
---
