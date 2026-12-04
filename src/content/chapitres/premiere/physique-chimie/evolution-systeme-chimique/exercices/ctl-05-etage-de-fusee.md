---
titre: Le carburant d’un étage de fusée
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 5

enonce: |
  Le moteur principal de certains lanceurs brûle du dihydrogène liquide dans du dioxygène liquide. On considère un étage qui emporte $25,0$ tonnes de dihydrogène et $150$ tonnes de dioxygène. La réaction est :

  $$
  2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}
  $$

  Données : $M(\mathrm{H}) = 1,0$ g·mol⁻¹ ; $M(\mathrm{O}) = 16,0$ g·mol⁻¹ ; $1$ t $= 10^6$ g.

  1. Calculer les quantités de matière de dihydrogène et de dioxygène emportées.
  2. Déterminer le réactif limitant et l’avancement maximal.
  3. Calculer la masse de dihydrogène qui reste quand tout le dioxygène est consommé, et la masse d’eau formée. Vérifier la conservation de la masse.
  4. Montrer que, pour un mélange stœchiométrique, la masse de dioxygène doit être $8$ fois plus grande que celle de dihydrogène.
  5. Quel est ce rapport des masses dans l’étage étudié ? Les ingénieurs choisissent-ils un mélange stœchiométrique ?
  6. Quelle masse de dioxygène aurait-il fallu emporter pour brûler entièrement les $25,0$ t de dihydrogène ?

indices:
  - |
    Convertis les tonnes en grammes avant de diviser par la masse molaire : $n(\mathrm{H_2}) = \dfrac{25,0 \times 10^6}{2,0}$.
  - |
    Pour la question 4, pars de $\dfrac{n(\mathrm{H_2})}{2} = n(\mathrm{O_2})$ et remplace chaque quantité par $\dfrac{m}{M}$.

correction: |
  > **1. Démarche.** On convertit les masses en grammes, puis on divise par les masses molaires $M(\mathrm{H_2}) = 2,0$ g·mol⁻¹ et $M(\mathrm{O_2}) = 32,0$ g·mol⁻¹.

  $$
  n(\mathrm{H_2}) = \frac{25,0 \times 10^6}{2,0} = 1,25 \times 10^7\ \text{mol}
  \qquad
  n(\mathrm{O_2}) = \frac{150 \times 10^6}{32,0} \approx 4,69 \times 10^6\ \text{mol}.
  $$

  > **2. Démarche.** On compare les rapports $\dfrac{n_\mathrm{i}}{a}$.

  $\dfrac{1,25 \times 10^7}{2} = 6,25 \times 10^6$ pour le dihydrogène et $4,69 \times 10^6$ pour le dioxygène. Le dioxygène est limitant et $x_{\max} \approx 4,69 \times 10^6$ mol.

  > **3. Démarche.** On écrit l’état final avec le tableau d’avancement, puis on revient aux masses.

  - Dihydrogène restant : $n = 1,25 \times 10^7 - 2 \times 4,6875 \times 10^6 = 3,125 \times 10^6$ mol, soit $m = 3,125 \times 10^6 \times 2,0 = 6,25 \times 10^6$ g $= 6,25$ t.
  - Eau formée : $n = 2x_{\max} = 9,375 \times 10^6$ mol, soit $m = 9,375 \times 10^6 \times 18,0 \approx 1,69 \times 10^8$ g $\approx 169$ t.

  Masse finale : $6,25 + 168,75 = 175$ t, égale à la masse initiale $25,0 + 150 = 175$ t.

  > **4. Démarche.** On écrit la condition de mélange stœchiométrique, puis on remplace les quantités par $\dfrac{m}{M}$ pour obtenir une relation entre les masses.

  $$
  n(\mathrm{O_2}) = \frac{n(\mathrm{H_2})}{2}
  \quad\text{donc}\quad
  \frac{m(\mathrm{O_2})}{32,0} = \frac{m(\mathrm{H_2})}{2 \times 2,0}
  \quad\text{donc}\quad
  m(\mathrm{O_2}) = \frac{32,0}{4,0}\,m(\mathrm{H_2}) = 8\,m(\mathrm{H_2}).
  $$

  > **5. Démarche.** On calcule le rapport des masses emportées et on le compare à $8$.

  $\dfrac{150}{25,0} = 6 < 8$ : il y a proportionnellement moins de dioxygène que dans un mélange stœchiométrique. Les ingénieurs choisissent volontairement un excès de dihydrogène (le dihydrogène restant est éjecté avec la vapeur d’eau).

  > **6. Démarche.** On utilise le rapport stœchiométrique des masses trouvé à la question 4.

  $m(\mathrm{O_2}) = 8 \times 25,0 = 200$ t.

  **À retenir.** La condition de mélange stœchiométrique porte sur les quantités de matière ; en remplaçant $n$ par $\dfrac{m}{M}$, on obtient le rapport des masses à respecter, qui n’est pas celui des coefficients.
---
