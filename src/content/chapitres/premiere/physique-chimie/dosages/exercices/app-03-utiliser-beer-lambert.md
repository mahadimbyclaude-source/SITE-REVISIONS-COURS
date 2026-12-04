---
titre: Utiliser la loi de Beer-Lambert
type: application
notion: Loi de Beer-Lambert
difficulte: Facile
ordre: 3

enonce: |
  Une solution de permanganate de potassium de concentration $C_1 = 4,0 \times 10^{-4}$ mol·L⁻¹ a une absorbance $A_1 = 0,32$ à $540$ nm, dans une cuve de $1,0$ cm d’épaisseur.

  1. Calculer le coefficient $k$ de la loi de Beer-Lambert, avec son unité.
  2. Quelle est l’absorbance d’une solution de concentration $1,0 \times 10^{-4}$ mol·L⁻¹, dans la même cuve et à la même longueur d’onde ?
  3. Une autre solution de permanganate a une absorbance de $0,56$. Quelle est sa concentration ?
  4. On mesure à nouveau la première solution dans une cuve de $2,0$ cm d’épaisseur. Quelle absorbance attend-on ? Le coefficient $k$ est-il le même ?

indices:
  - |
    $A = k \times C$, donc $k = \dfrac{A}{C}$. L’absorbance n’a pas d’unité : $k$ s’exprime en L·mol⁻¹.
  - |
    L’absorbance est aussi proportionnelle à l’épaisseur de solution traversée.

correction: |
  > **1. Démarche.** On isole $k$ dans $A = k \times C$.

  $$
  k = \frac{A_1}{C_1} = \frac{0,32}{4,0 \times 10^{-4}} = 8,0 \times 10^{2}\ \text{L·mol}^{-1}.
  $$

  > **2. Démarche.** On applique la loi avec le même $k$ ; on peut aussi remarquer que la concentration est divisée par $4$.

  $$
  A = 8,0 \times 10^{2} \times 1,0 \times 10^{-4} = 0,080.
  $$

  La concentration est quatre fois plus petite, l’absorbance aussi : $\dfrac{0,32}{4} = 0,080$.

  > **3. Démarche.** On isole $C$ : $C = \dfrac{A}{k}$.

  $$
  C = \frac{0,56}{8,0 \times 10^{2}} = 7,0 \times 10^{-4}\ \text{mol·L}^{-1}.
  $$

  > **4. Démarche.** On se rappelle que l’absorbance est proportionnelle à l’épaisseur traversée : deux fois plus de solution sur le trajet de la lumière.

  L’absorbance double : $A = 2 \times 0,32 = 0,64$. Le coefficient $k$ n’est **pas** le même : il dépend de l’épaisseur de la cuve et vaut maintenant $1,6 \times 10^{3}$ L·mol⁻¹. C’est pourquoi toutes les mesures d’un dosage se font avec la même cuve.

  **À retenir.** Avec la loi de Beer-Lambert, une seule mesure de référence suffit à déterminer $k$ ; on peut ensuite passer de $A$ à $C$ et inversement, à condition de garder la même longueur d’onde et la même cuve.
---
