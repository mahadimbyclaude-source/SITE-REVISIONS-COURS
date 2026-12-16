---
titre: Dans un tube fluorescent
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - lumiere-ondes-et-photons
  - couleurs-et-vision
  - energie-electrique
ordre: 3
enonce: |
  Un tube fluorescent contient un peu de vapeur de mercure. Des électrons, accélérés par la tension appliquée au tube, heurtent les atomes de mercure et les excitent ; en se désexcitant, les atomes émettent des photons, surtout dans l’ultraviolet. La paroi intérieure du tube est recouverte d’une poudre qui absorbe ces UV et réémet de la lumière visible.

  Diagramme simplifié des niveaux d’énergie du mercure : $E_1 = -10,44$ eV (état fondamental), $E_2 = -5,55$ eV, $E_3 = -2,71$ eV ; l’atome est ionisé au niveau $0$.

  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J. On admet qu’un électron qui heurte un atome peut lui céder une **partie** seulement de son énergie cinétique, alors qu’un photon n’est absorbé que si son énergie est **exactement** égale à celle d’une transition.

  **Partie A. Le mercure**

  1. Calculer les longueurs d’onde des trois photons que peut émettre un atome de mercure en se désexcitant, entre ces niveaux. Lesquels sont visibles ?
  2. Les électrons qui heurtent les atomes de mercure, à l’état fondamental, ont une énergie cinétique de $5,0$ eV. Sur quel(s) niveau(x) peuvent-ils porter un atome ? Que devient l’énergie restante ?
  3. Un photon de $5,0$ eV peut-il être absorbé par un atome de mercure à l’état fondamental ? Comparer avec la question 2.
  4. Quelle énergie minimale faut-il fournir pour ioniser un atome de mercure à l’état fondamental ?

  **Partie B. La poudre fluorescente**

  5. La poudre absorbe les photons UV de la question 1 et réémet notamment de la lumière verte de longueur d’onde $545$ nm. Calculer l’énergie d’un photon vert. Quelle fraction de l’énergie du photon UV se retrouve dans le photon vert ? Que devient le reste ?
  6. Le verre du tube arrête les UV qui n’ont pas été absorbés par la poudre. Pourquoi est-ce important ?

  **Partie C. Le rendement**

  7. Le tube reçoit une puissance électrique de $18$ W, dont $60$ % est convertie en photons UV de la transition $E_2 \to E_1$. Calculer le nombre de ces photons émis par seconde.
  8. En supposant que chaque photon UV donne un photon de $545$ nm, calculer la puissance lumineuse visible et le rendement du tube. Comparer à celui d’une lampe à incandescence, de l’ordre de $5$ %.
  9. Le spectre de la lumière d’un tube fluorescent est formé de raies et de bandes, et non d’un spectre continu. Expliquer pourquoi un objet peut paraître d’une couleur différente sous un tube fluorescent et à la lumière du jour.
indices:
  - |
    Piste générale : l’énergie d’un photon émis est l’écart entre deux niveaux, $\Delta E = E_\text{haut} - E_\text{bas}$, et $\lambda = \dfrac{h\,c}{\Delta E}$ (avec $\Delta E$ en joules). Un électron de $5,0$ eV peut céder $4,89$ eV et garder le reste ; un photon de $5,0$ eV ne correspond à aucune transition.
  - |
    Plus précis : $E_2 - E_1 = 4,89$ eV, $E_3 - E_2 = 2,84$ eV, $E_3 - E_1 = 7,73$ eV. Photon vert : $\dfrac{h\,c}{545 \times 10^{-9}} \approx 3,65 \times 10^{-19}$ J. Nombre de photons UV par seconde : $\dfrac{0,60 \times 18}{4,89 \times 1,60 \times 10^{-19}}$.
correction: |
  > **1. Démarche.** On calcule les trois écarts d’énergie, on les convertit en joules, puis $\lambda = \dfrac{h\,c}{\Delta E}$, avec $h\,c \approx 1,989 \times 10^{-25}$ J·m.

  | Transition | $E_2 \to E_1$ | $E_3 \to E_2$ | $E_3 \to E_1$ |
  | --- | --- | --- | --- |
  | $\Delta E$ (eV) | $4,89$ | $2,84$ | $7,73$ |
  | $\Delta E$ (J) | $7,82 \times 10^{-19}$ | $4,54 \times 10^{-19}$ | $1,24 \times 10^{-18}$ |
  | $\lambda$ (nm) | $254$ | $438$ | $161$ |

  Seule la raie de $438$ nm (bleu-violet) est visible ; les deux autres sont dans l’ultraviolet.

  > **2. Démarche.** L’électron peut céder une partie de son énergie : il suffit que l’écart à franchir soit inférieur ou égal à $5,0$ eV.

  Pour aller de $E_1$ à $E_2$, il faut $4,89$ eV $\leq 5,0$ eV : c’est possible. Pour aller à $E_3$, il faut $7,73$ eV : impossible. L’électron porte donc l’atome au niveau $E_2$, et repart avec l’énergie restante, $5,0 - 4,89 \approx 0,1$ eV, sous forme d’énergie cinétique.

  > **3. Démarche.** Un photon est absorbé seulement si son énergie est exactement égale à un écart entre niveaux.

  $5,0$ eV ne correspond à aucune transition à partir de $E_1$ ($4,89$ eV ou $7,73$ eV), ni à l’ionisation ($10,44$ eV) : le photon n’est pas absorbé. Contrairement à l’électron, le photon ne peut pas céder une partie de son énergie : c’est tout ou rien.

  > **4. Démarche.** Ioniser, c’est amener l’atome du niveau $E_1$ au niveau $0$.

  Il faut fournir $0 - (-10,44) = 10,44$ eV.

  > **5. Démarche.** $E = \dfrac{h\,c}{\lambda}$, puis rapport des énergies des deux photons.

  $$
  E_\text{vert} = \frac{1,989 \times 10^{-25}}{545 \times 10^{-9}} \approx 3,65 \times 10^{-19}\ \text{J} \approx 2,28\ \text{eV}.
  $$

  $\dfrac{2,28}{4,89} \approx 0,47$ : seulement $47$ % de l’énergie du photon UV se retrouve dans le photon vert. Le reste est converti en énergie thermique dans la poudre, qui chauffe légèrement.

  > **6. Démarche.** On compare l’énergie des photons UV à celle des photons visibles.

  Les photons de $254$ nm ont une énergie de $4,89$ eV, nettement plus grande que celle des photons visibles ($1,6$ à $3,1$ eV). Ils sont assez énergétiques pour rompre des liaisons chimiques dans les molécules de la peau et de l’œil (et dans l’ADN) : ces UV sont dangereux, il ne faut pas qu’ils sortent du tube.

  > **7. Démarche.** Puissance convertie en UV, divisée par l’énergie d’un photon UV.

  $$
  N = \frac{0,60 \times 18}{7,82 \times 10^{-19}} \approx 1,4 \times 10^{19}\ \text{photons par seconde}.
  $$

  > **8. Démarche.** Puissance visible $=$ nombre de photons par seconde $\times$ énergie d’un photon vert ; rendement $=$ puissance utile $/$ puissance reçue.

  $\mathcal{P}_\text{visible} = 1,38 \times 10^{19} \times 3,65 \times 10^{-19} \approx 5,0$ W, et $\eta = \dfrac{5,0}{18} \approx 28$ %. C’est environ $5$ à $6$ fois mieux qu’une lampe à incandescence, qui convertit l’essentiel de son énergie en rayonnement infrarouge et en chaleur.

  > **9. Démarche.** La couleur d’un objet dépend des radiations qu’il diffuse **parmi celles qu’il reçoit**.

  Un objet diffuse une partie des radiations qu’il reçoit. À la lumière du jour, le spectre est continu : l’objet reçoit toutes les radiations et diffuse celles qui correspondent à sa couleur. Sous un tube fluorescent, certaines radiations sont absentes ou faibles : si l’objet diffuse surtout des radiations peu présentes dans le spectre du tube, il paraît plus sombre ou d’une teinte différente. C’est pourquoi on compare les couleurs d’un vêtement à la lumière du jour.

  **À retenir.** Un atome n’émet et n’absorbe des photons que d’énergies bien précises, égales aux écarts entre ses niveaux : $\Delta E = \dfrac{h\,c}{\lambda}$. Un électron, lui, peut céder une partie seulement de son énergie. Dans une lampe fluorescente, la poudre transforme des photons UV en photons visibles moins énergétiques, et la différence est perdue en chaleur.
---
