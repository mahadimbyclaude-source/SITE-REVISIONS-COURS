---
titre: Le baromètre de Torricelli
type: application
notion: Statique des fluides
difficulte: Moyen
ordre: 12

enonce: |
  En 1643, Torricelli remplit de mercure un long tube de verre, le bouche, puis le retourne dans une cuve de mercure avant de le déboucher. Le mercure descend dans le tube et s’arrête à une hauteur $h \approx 76$ cm au-dessus de la surface libre de la cuve. Au-dessus du mercure, dans le tube, règne un vide presque parfait, de pression pratiquement nulle.

  Données : $\rho_\text{mercure} = 13\,600$ kg·m⁻³ ; $\rho_\text{eau} = 1\,000$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹ ; $P_\text{atm} = 1,013 \times 10^{5}$ Pa.

  1. On note A un point de la surface libre de la cuve, B le point du tube situé à la même altitude, et C le sommet de la colonne de mercure. Que valent $P_\mathrm{A}$ et $P_\mathrm{C}$ ?
  2. Pourquoi $P_\mathrm{B} = P_\mathrm{A}$ ? Appliquer la loi de la statique entre B et C, et en déduire la hauteur $h$ de mercure. Comparer à la mesure de Torricelli.
  3. Quelle hauteur d’eau obtiendrait-on avec un baromètre à eau ?
  4. Les fontainiers de Florence constataient qu’une pompe aspirante ne pouvait pas faire monter l’eau de plus de $10$ m environ. Expliquer.

indices:
  - |
    C est en contact avec le vide ; A est en contact avec l’air.
  - |
    $P_\mathrm{B} - P_\mathrm{C} = \rho\,g\,h$, d’où $h = \dfrac{P_\text{atm}}{\rho\,g}$.

correction: |
  > **1. Démarche.** On regarde avec quoi chaque point est en contact.

  A est à la surface libre, au contact de l’air : $P_\mathrm{A} = P_\text{atm}$. C est sous le vide : $P_\mathrm{C} \approx 0$.

  > **2. Démarche.** A et B sont dans le même liquide au repos, à la même altitude ; on applique ensuite la loi de la statique entre B (en bas) et C (en haut).

  A et B sont dans le mercure, à la même altitude : $P_\mathrm{B} = P_\mathrm{A} = P_\text{atm}$. Entre B et C, distants verticalement de $h$ :

  $$
  P_\mathrm{B} - P_\mathrm{C} = \rho\,g\,h
  \quad\Longrightarrow\quad
  h = \frac{P_\text{atm}}{\rho_\text{mercure}\,g} = \frac{1,013 \times 10^{5}}{13\,600 \times 9,81} \approx 0,76\ \text{m}
  $$

  On retrouve les $76$ cm de Torricelli : c’est la pression de l’air qui soutient la colonne de mercure.

  > **3. Démarche.** Même calcul avec la masse volumique de l’eau.

  $$
  h = \frac{1,013 \times 10^{5}}{1\,000 \times 9,81} \approx 10,3\ \text{m}
  $$

  > **4. Démarche.** Une pompe aspirante crée un vide au-dessus de l’eau ; c’est la pression atmosphérique qui pousse l’eau vers le haut.

  Même avec un vide parfait au-dessus de l’eau, la pression atmosphérique ne peut soutenir qu’une colonne d’eau d’environ $10,3$ m. Une pompe aspirante ne peut donc pas élever l’eau plus haut : au-delà, il faut une pompe qui pousse l’eau (pompe refoulante).

  **À retenir.** La pression atmosphérique équilibre une colonne de liquide de hauteur $h = \dfrac{P_\text{atm}}{\rho\,g}$ : $76$ cm de mercure ou environ $10$ m d’eau.
---
