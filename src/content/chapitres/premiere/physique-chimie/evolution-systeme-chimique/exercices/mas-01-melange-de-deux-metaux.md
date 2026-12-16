---
titre: Un mélange de deux métaux
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
  - Systèmes d’équations (Seconde)
ordre: 1
enonce: |
  Un flacon contient $1,00$ g d’une poudre formée de magnésium $\mathrm{Mg}$ et de zinc $\mathrm{Zn}$, en proportions inconnues. On verse la poudre dans un excès d’acide chlorhydrique : les deux métaux réagissent totalement, selon les équations
  $$
  \mathrm{Mg} + 2\,\mathrm{H^+} \longrightarrow \mathrm{Mg^{2+}} + \mathrm{H_2} \qquad \text{et} \qquad \mathrm{Zn} + 2\,\mathrm{H^+} \longrightarrow \mathrm{Zn^{2+}} + \mathrm{H_2}.
  $$
  On recueille $0,800$ L de dihydrogène.

  Données : $M(\mathrm{Mg}) = 24,3$ g·mol⁻¹ ; $M(\mathrm{Zn}) = 65,4$ g·mol⁻¹ ; $V_\mathrm{m} = 24,0$ L·mol⁻¹.

  **Partie A. Encadrer avant de calculer**

  1. Quel volume de dihydrogène obtiendrait-on si la poudre était formée uniquement de magnésium ? uniquement de zinc ?
  2. Le volume mesuré est-il cohérent ? Sans calcul supplémentaire, la poudre contient-elle plutôt du magnésium ou plutôt du zinc ?

  **Partie B. La composition de la poudre**

  On note $x$ et $y$ les quantités de matière de magnésium et de zinc dans la poudre.

  3. À l’aide de tableaux d’avancement, montrer que la quantité de dihydrogène formé vaut $x + y$.
  4. Écrire un système de deux équations vérifié par $x$ et $y$, puis le résoudre.
  5. En déduire la masse de chaque métal et le pourcentage massique de magnésium dans la poudre.

  **Partie C. Et si l’acide n’était pas en excès ?**

  On dispose d’une solution d’acide chlorhydrique de concentration en ions $\mathrm{H^+}$ égale à $1,0$ mol·L⁻¹.

  6. Quel volume minimal de cette solution faut-il pour que toute la poudre réagisse ?
  7. On n’utilise que $50,0$ mL de solution. Quel volume de dihydrogène obtient-on ? Peut-on dire quelle masse de chaque métal reste à la fin ?
indices:
  - |
    Piste générale : pour chaque réaction, $1$ mol de métal donne $1$ mol de dihydrogène. Le volume de gaz s’obtient par $V = n \times V_\mathrm{m}$. Les deux inconnues $x$ et $y$ sont reliées par la masse totale et par la quantité totale de dihydrogène.
  - |
    Plus précis : le système est $24,3\,x + 65,4\,y = 1,00$ et $x + y = \dfrac{0,800}{24,0}$. On trouve $x \approx 2,87 \times 10^{-2}$ mol. Pour la partie C, chaque mole de métal consomme $2$ mol d’ions $\mathrm{H^+}$.
correction: |
  > **1. Démarche.** On calcule la quantité de matière de métal, qui est aussi celle de dihydrogène (coefficients $1$ et $1$), puis le volume.

  - Magnésium seul : $n = \dfrac{1,00}{24,3} \approx 4,12 \times 10^{-2}$ mol, donc $V = n \times V_\mathrm{m} \approx 0,988$ L.
  - Zinc seul : $n = \dfrac{1,00}{65,4} \approx 1,53 \times 10^{-2}$ mol, donc $V \approx 0,367$ L.

  > **2. Démarche.** Le volume obtenu doit être compris entre les deux valeurs extrêmes ; sa position indique la composition.

  $0,367 \text{ L} < 0,800 \text{ L} < 0,988$ L : le résultat est cohérent. La valeur mesurée est bien plus proche de celle du magnésium pur : la poudre contient surtout du magnésium (en masse).

  > **3. Démarche.** Un tableau d’avancement par réaction ; les métaux étant limitants (acide en excès), chaque avancement maximal est égal à la quantité initiale de métal.

  | Réaction 1 | $\mathrm{Mg}$ | $\mathrm{H^+}$ | $\mathrm{Mg^{2+}}$ | $\mathrm{H_2}$ |
  | --- | --- | --- | --- | --- |
  | État initial | $x$ | excès | $0$ | $0$ |
  | État final | $x - x_1 = 0$ | excès | $x_1$ | $x_1$ |

  Le magnésium est limitant : $x_1 = x$, et la réaction 1 forme $x$ mol de dihydrogène. De même, la réaction 2 forme $y$ mol de dihydrogène. Au total : $n(\mathrm{H_2}) = x + y$.

  > **4. Démarche.** Une équation pour la masse, une pour le gaz ; on résout par substitution.

  $$
  \begin{cases} 24,3\,x + 65,4\,y = 1,00 \\ x + y = \dfrac{0,800}{24,0} \approx 3,33 \times 10^{-2} \end{cases}
  $$

  On remplace $y = 3,333 \times 10^{-2} - x$ dans la première équation : $24,3\,x + 65,4 \times 3,333 \times 10^{-2} - 65,4\,x = 1,00$, soit $41,1\,x = 2,18 - 1,00 = 1,18$, d’où $x \approx 2,87 \times 10^{-2}$ mol et $y \approx 3,333 \times 10^{-2} - 2,871 \times 10^{-2} \approx 4,6 \times 10^{-3}$ mol.

  > **5. Démarche.** $m = n \times M$ pour chaque métal.

  $m(\mathrm{Mg}) \approx 2,871 \times 10^{-2} \times 24,3 \approx 0,698$ g et $m(\mathrm{Zn}) \approx 4,62 \times 10^{-3} \times 65,4 \approx 0,302$ g. La somme fait bien $1,00$ g. Le pourcentage massique de magnésium est d’environ $70$ %, ce qui confirme la question 2.

  > **6. Démarche.** Chaque métal consomme deux fois plus d’ions $\mathrm{H^+}$ qu’il n’en a de moles ; on en déduit le volume de solution avec $V = \dfrac{n}{C}$.

  $n(\mathrm{H^+})_\text{nécessaire} = 2x + 2y = 2 \times 3,333 \times 10^{-2} \approx 6,67 \times 10^{-2}$ mol, donc $V_\text{min} = \dfrac{6,67 \times 10^{-2}}{1,0} \approx 6,7 \times 10^{-2}$ L, soit environ $67$ mL.

  > **7. Démarche.** Les ions $\mathrm{H^+}$ deviennent limitants : chaque paire d’ions $\mathrm{H^+}$ consommée donne une molécule de dihydrogène, quel que soit le métal.

  $50,0$ mL apportent $5,00 \times 10^{-2}$ mol d’ions $\mathrm{H^+}$, moins que les $6,67 \times 10^{-2}$ mol nécessaires : l’acide est limitant. Dans les deux réactions, $2$ mol de $\mathrm{H^+}$ donnent $1$ mol de $\mathrm{H_2}$, donc $n(\mathrm{H_2}) = \dfrac{5,00 \times 10^{-2}}{2} = 2,50 \times 10^{-2}$ mol et $V = 2,50 \times 10^{-2} \times 24,0 = 0,600$ L.

  En revanche, on ne peut pas savoir quelle masse de chaque métal reste : cela dépend de la façon dont les ions $\mathrm{H^+}$ se sont partagés entre les deux métaux, que l’équation ne dit pas. On sait seulement qu’il reste $1,67 \times 10^{-2}$ mol de métal au total. (En pratique, le magnésium, plus réactif, réagit plus vite.)

  **À retenir.** Quand deux réactions se produisent en même temps, on écrit un tableau d’avancement pour chacune, puis on relie les inconnues par les données (masse totale, volume de gaz…) : on obtient un système d’équations. Encadrer le résultat par les cas extrêmes permet de le vérifier.
---
