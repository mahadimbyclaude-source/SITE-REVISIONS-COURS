---
titre: Calculer une force électrostatique
type: application
notion: Loi de Coulomb
difficulte: Facile
ordre: 3

enonce: |
  Données : $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $e = 1,6 \times 10^{-19}$ C.

  1. Deux petites sphères portent les charges $q_\mathrm{A} = +2,0 \times 10^{-8}$ C et $q_\mathrm{B} = -5,0 \times 10^{-8}$ C. Leurs centres sont distants de $d = 3,0$ cm.
     - a. La force est-elle attractive ou répulsive ?
     - b. Calculer sa valeur.
     - c. Représenter les deux forces, sans souci d’échelle.
  2. Dans un cristal de chlorure de sodium, un ion $\mathrm{Na^+}$ et un ion $\mathrm{Cl^-}$ voisins sont distants de $d = 2,8 \times 10^{-10}$ m. Calculer la valeur de la force qu’ils exercent l’un sur l’autre.

indices:
  - |
    Charges de signes contraires : attraction ; charges de même signe : répulsion.
  - |
    Convertis $d$ en mètres avant de l’élever au carré : $3,0$ cm $= 3,0 \times 10^{-2}$ m.

correction: |
  > **1. a. Démarche.** On compare les signes des deux charges.

  $q_\mathrm{A} > 0$ et $q_\mathrm{B} < 0$ : les charges sont de signes contraires, la force est **attractive**.

  > **1. b. Démarche.** On applique la loi de Coulomb, avec la valeur absolue du produit des charges et la distance en mètres.

  $$
  F = k\,\frac{|q_\mathrm{A}\,q_\mathrm{B}|}{d^2} = 9,0 \times 10^{9} \times \frac{2,0 \times 10^{-8} \times 5,0 \times 10^{-8}}{(3,0 \times 10^{-2})^2} = 9,0 \times 10^{9} \times \frac{1,0 \times 10^{-15}}{9,0 \times 10^{-4}} = 1,0 \times 10^{-2}\ \text{N}
  $$

  > **1. c. Démarche.** Les deux forces ont la direction de la droite (AB), la même valeur, et des sens opposés ; ici, chacune est dirigée vers l’autre sphère.

  La force exercée par B sur A part de A et pointe vers B ; la force exercée par A sur B part de B et pointe vers A. Les deux flèches ont la même longueur.

  > **2. Démarche.** Les charges des ions valent $+e$ et $-e$ ; on applique la loi de Coulomb.

  $$
  F = k\,\frac{e^2}{d^2} = 9,0 \times 10^{9} \times \frac{(1,6 \times 10^{-19})^2}{(2,8 \times 10^{-10})^2} = 9,0 \times 10^{9} \times \frac{2,56 \times 10^{-38}}{7,84 \times 10^{-20}} \approx 2,9 \times 10^{-9}\ \text{N}
  $$

  Cette force attractive assure la cohésion du cristal ionique.

  **À retenir.** Dans la loi de Coulomb, la valeur absolue donne la valeur de la force ; les signes des charges donnent son sens (attraction ou répulsion). Les distances se mettent toujours en mètres.
---
