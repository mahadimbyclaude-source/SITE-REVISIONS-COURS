---
titre: Identifier un métal
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - oxydo-reduction
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 4

enonce: |
  Un échantillon de métal gris de masse $0,540$ g peut être du magnésium, de l’aluminium ou du zinc. On le plonge dans de l’acide chlorhydrique en excès ; il disparaît entièrement en produisant un gaz. On recueille $0,720$ L de gaz.

  Données :
  - $M(\mathrm{Mg}) = 24,3$ g·mol⁻¹ ; $M(\mathrm{Al}) = 27,0$ g·mol⁻¹ ; $M(\mathrm{Zn}) = 65,4$ g·mol⁻¹ ;
  - volume molaire des gaz : $V_\mathrm{m} = 24,0$ L·mol⁻¹ ;
  - les métaux sont oxydés en ions $\mathrm{Mg^{2+}}$, $\mathrm{Al^{3+}}$ et $\mathrm{Zn^{2+}}$.

  **Partie A. Les réactions possibles**

  1. Le gaz produit une légère détonation à l’approche d’une flamme. De quel gaz s’agit-il ? Écrire la demi-équation du couple correspondant.
  2. Écrire l’équation de la réaction de l’acide avec chacun des trois métaux.

  **Partie B. Identifier le métal**

  3. Calculer la quantité de gaz recueillie.
  4. Pour chaque hypothèse, calculer la quantité de métal qui aurait réagi, puis la masse molaire correspondante. Conclure.
  5. Quel volume minimal d’acide chlorhydrique, de concentration en ions $\mathrm{H^+}$ égale à $1,0$ mol·L⁻¹, fallait-il utiliser ?

indices:
  - |
    Le gaz est le dihydrogène : $2\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{H_2}$. Pour l’aluminium, $2\,\mathrm{Al}$ donnent $3\,\mathrm{H_2}$.
  - |
    Le métal est entièrement consommé : il est limitant. Pour le magnésium et le zinc, $n(\text{métal}) = n(\mathrm{H_2})$ ; pour l’aluminium, $n(\mathrm{Al}) = \dfrac{2}{3}\,n(\mathrm{H_2})$. Calcule alors $M = \dfrac{m}{n}$.

correction: |
  > **1. Démarche.** On reconnaît le test du dihydrogène et on écrit la demi-équation du couple $\couple{H^+}{H_2}$.

  La détonation caractérise le dihydrogène $\mathrm{H_2}$, formé par réduction des ions $\mathrm{H^+}$ de l’acide :

  $$
  2\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{H_2}
  $$

  > **2. Démarche.** Le métal est oxydé, les ions $\mathrm{H^+}$ sont réduits ; on égalise les électrons.

  $$
  \mathrm{Mg} + 2\,\mathrm{H^+} \to \mathrm{Mg^{2+}} + \mathrm{H_2}
  $$

  $$
  2\,\mathrm{Al} + 6\,\mathrm{H^+} \to 2\,\mathrm{Al^{3+}} + 3\,\mathrm{H_2}
  $$

  $$
  \mathrm{Zn} + 2\,\mathrm{H^+} \to \mathrm{Zn^{2+}} + \mathrm{H_2}
  $$

  > **3. Démarche.** $n = \dfrac{V}{V_\mathrm{m}}$.

  $$
  n(\mathrm{H_2}) = \frac{0,720}{24,0} = 3,00 \times 10^{-2}\ \text{mol}.
  $$

  > **4. Démarche.** Le métal est limitant (l’acide est en excès) : on relie $n(\text{métal})$ à $n(\mathrm{H_2})$ grâce aux coefficients, puis on calcule $M = \dfrac{m}{n}$ et on compare aux données.

  - **Magnésium** : $n(\mathrm{Mg}) = n(\mathrm{H_2}) = 3,00 \times 10^{-2}$ mol, donc $M = \dfrac{0,540}{3,00 \times 10^{-2}} = 18,0$ g·mol⁻¹, différent de $24,3$.
  - **Zinc** : même calcul, $M = 18,0$ g·mol⁻¹, très différent de $65,4$.
  - **Aluminium** : $n(\mathrm{Al}) = \dfrac{2}{3} \times 3,00 \times 10^{-2} = 2,00 \times 10^{-2}$ mol, donc $M = \dfrac{0,540}{2,00 \times 10^{-2}} = 27,0$ g·mol⁻¹.

  Seule l’hypothèse de l’aluminium est cohérente : le métal est de l’**aluminium**.

  > **5. Démarche.** On calcule la quantité d’ions $\mathrm{H^+}$ consommée ($6$ pour $2$ Al, soit $3$ par atome d’aluminium), puis $V = \dfrac{n}{C}$.

  $$
  n(\mathrm{H^+}) = 3 \times 2,00 \times 10^{-2} = 6,00 \times 10^{-2}\ \text{mol}
  \qquad
  V = \frac{6,00 \times 10^{-2}}{1,0} = 6,0 \times 10^{-2}\ \text{L} = 60\ \text{mL}.
  $$

  Il fallait au moins $60$ mL d’acide.

  **À retenir.** En faisant une hypothèse puis en vérifiant sa cohérence avec une donnée (ici la masse molaire), on peut identifier une espèce. Le nombre d’électrons cédés par le métal change les coefficients, donc la quantité de gaz formée.
---
