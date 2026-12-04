---
titre: Suivre une réaction grâce au gaz dégagé
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 4

enonce: |
  On introduit $0,0972$ g de magnésium dans $20,0$ mL d’acide chlorhydrique contenant des ions $\mathrm{H^+}$ à $0,500$ mol·L⁻¹. Le dihydrogène formé est recueilli dans une éprouvette graduée retournée sur une cuve à eau, et on relève son volume au cours du temps :

  <div class="tableau-defilant">

  | $t$ (s) | $0$ | $30$ | $60$ | $90$ | $120$ | $180$ | $240$ | $300$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $V(\mathrm{H_2})$ (mL) | $0$ | $35$ | $58$ | $74$ | $84$ | $93$ | $96$ | $96$ |

  </div>

  Données : $\mathrm{Mg} + 2\,\mathrm{H^+} \to \mathrm{Mg^{2+}} + \mathrm{H_2}$ ; $M(\mathrm{Mg}) = 24,3$ g·mol⁻¹ ; $V_\mathrm{m} = 24,0$ L·mol⁻¹.

  1. Calculer les quantités initiales de magnésium et d’ions $\mathrm{H^+}$.
  2. Déterminer l’avancement maximal et le réactif limitant, puis le volume de dihydrogène attendu si la transformation est totale.
  3. La transformation est-elle totale ? Justifier à l’aide du tableau de mesures.
  4. Calculer l’avancement à la date $t = 60$ s, puis la composition du système à cette date.
  5. On recommence avec une masse de magnésium deux fois plus grande, $0,194$ g, et le même volume d’acide. Un élève prévoit qu’on recueillera $192$ mL de gaz. Qu’en pensez-vous ?

indices:
  - |
    À chaque date, la quantité de dihydrogène formée est égale à l’avancement : $x = \dfrac{V(\mathrm{H_2})}{V_\mathrm{m}}$, avec le volume en litres.
  - |
    Pour la question 5, recommence la recherche du réactif limitant avec la nouvelle quantité de magnésium : ce n’est peut-être plus le même.

correction: |
  > **1. Démarche.** On utilise $n = \dfrac{m}{M}$ pour le métal et $n = C \times V$ pour les ions.

  $$
  n_\mathrm{i}(\mathrm{Mg}) = \frac{0,0972}{24,3} = 4,00 \times 10^{-3}\ \text{mol}
  \qquad
  n_\mathrm{i}(\mathrm{H^+}) = 0,500 \times 0,0200 = 1,00 \times 10^{-2}\ \text{mol}.
  $$

  > **2. Démarche.** On compare les rapports $\dfrac{n_\mathrm{i}}{a}$, puis on convertit la quantité de dihydrogène attendue en volume.

  $4,00 \times 10^{-3}$ pour le magnésium et $\dfrac{1,00 \times 10^{-2}}{2} = 5,00 \times 10^{-3}$ pour les ions : le magnésium est limitant et $x_{\max} = 4,00 \times 10^{-3}$ mol.

  $$
  V_\text{attendu} = x_{\max} \times V_\mathrm{m} = 4,00 \times 10^{-3} \times 24,0 = 0,0960\ \text{L} = 96,0\ \text{mL}.
  $$

  > **3. Démarche.** On compare le volume final mesuré, quand il n’évolue plus, au volume attendu pour une transformation totale.

  À partir de $240$ s, le volume n’évolue plus et vaut $96$ mL, comme prévu : $x_\mathrm{f} = x_{\max}$, la transformation est totale.

  > **4. Démarche.** Le volume de gaz mesuré à une date donne l’avancement à cette date ; le tableau d’avancement donne ensuite toutes les quantités.

  $$
  x = \frac{0,058}{24,0} \approx 2,4 \times 10^{-3}\ \text{mol}.
  $$

  - $n(\mathrm{Mg}) = 4,00 \times 10^{-3} - 2,4 \times 10^{-3} \approx 1,6 \times 10^{-3}$ mol ;
  - $n(\mathrm{H^+}) = 1,00 \times 10^{-2} - 2 \times 2,4 \times 10^{-3} \approx 5,2 \times 10^{-3}$ mol ;
  - $n(\mathrm{Mg^{2+}}) = n(\mathrm{H_2}) \approx 2,4 \times 10^{-3}$ mol.

  > **5. Démarche.** On ne peut pas dire que « deux fois plus de réactif donne deux fois plus de produit » sans vérifier que ce réactif reste limitant.

  $n_\mathrm{i}(\mathrm{Mg}) = \dfrac{0,194}{24,3} \approx 8,0 \times 10^{-3}$ mol. Rapports : $8,0 \times 10^{-3}$ pour le magnésium, $5,00 \times 10^{-3}$ pour les ions. Ce sont maintenant les ions $\mathrm{H^+}$ qui sont limitants, et $x_{\max} = 5,00 \times 10^{-3}$ mol :

  $$
  V = 5,00 \times 10^{-3} \times 24,0 = 0,120\ \text{L} = 120\ \text{mL}.
  $$

  L’élève se trompe : on recueillera $120$ mL, et il restera du magnésium.

  **À retenir.** Un volume de gaz mesuré permet de suivre l’avancement au cours du temps. Doubler la quantité d’un réactif ne double le produit que si ce réactif reste limitant.
---
