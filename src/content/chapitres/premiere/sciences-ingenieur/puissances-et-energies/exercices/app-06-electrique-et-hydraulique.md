---
titre: Puissances électrique et hydraulique
type: application
notion: Effort et flux
difficulte: Moyen
ordre: 6

enonce: |
  1. Le moteur d’un portail, alimenté sous $24$ V, absorbe un courant de $6,5$ A. Calculer sa puissance absorbée.
  2. Un radiateur de $2\,000$ W est branché sur le réseau ($230$ V). Calculer l’intensité du courant qui le traverse.
  3. Une pompe d’arrosage débite $30$ L/min sous une pression de $4$ bar. Calculer la puissance hydraulique qu’elle fournit à l’eau.
  4. Un vérin hydraulique est alimenté en huile sous une pression de $100$ bar, avec un débit de $6$ L/min. La section de son piston vaut $S = 20$ cm².
     1. Calculer la puissance hydraulique reçue par le vérin.
     2. La force exercée par le piston vaut $F = p \times S$ et sa vitesse $v = \dfrac{q_v}{S}$. Calculer $F$ et $v$.
     3. Calculer la puissance mécanique $F \times v$. Que peut-on en conclure ?

indices:
  - |
    $P = U \times I$ en électricité et $P = p \times q_v$ en hydraulique, avec $p$ en Pa ($1$ bar $= 10^{5}$ Pa) et $q_v$ en m³·s⁻¹.
  - |
    $30$ L/min $= \dfrac{30 \times 10^{-3}}{60}$ m³·s⁻¹ et $1$ cm² $= 10^{-4}$ m².

correction: |
  > **1. Démarche.** Domaine électrique : l’effort est la tension, le flux l’intensité.

  $P = U \times I = 24 \times 6,5 = 156$ W.

  > **2. Démarche.** On isole l’intensité dans $P = U \times I$.

  $I = \dfrac{P}{U} = \dfrac{2\,000}{230} \approx 8,7$ A.

  > **3. Démarche.** Domaine hydraulique : $P = p \times q_v$, après conversion de la pression en Pa et du débit en m³·s⁻¹.

  $p = 4 \times 10^{5}$ Pa et $q_v = \dfrac{30 \times 10^{-3}}{60} = 5 \times 10^{-4}$ m³·s⁻¹, donc $P = 4 \times 10^{5} \times 5 \times 10^{-4} = 200$ W.

  > **4.a. Démarche.** Même méthode qu’à la question 3.

  $p = 100 \times 10^{5} = 10^{7}$ Pa et $q_v = \dfrac{6 \times 10^{-3}}{60} = 10^{-4}$ m³·s⁻¹, donc $P = 10^{7} \times 10^{-4} = 1\,000$ W.

  > **4.b. Démarche.** On convertit la section en m², puis on applique les deux formules données.

  $S = 20 \times 10^{-4} = 2 \times 10^{-3}$ m². $F = p \times S = 10^{7} \times 2 \times 10^{-3} = 2 \times 10^{4}$ N et $v = \dfrac{q_v}{S} = \dfrac{10^{-4}}{2 \times 10^{-3}} = 0,05$ m·s⁻¹.

  > **4.c. Démarche.** On calcule la puissance mécanique en sortie du vérin et on la compare à la puissance hydraulique reçue.

  $F \times v = 2 \times 10^{4} \times 0,05 = 1\,000$ W : on retrouve la puissance hydraulique. Dans ce modèle sans pertes, le vérin convertit toute l’énergie hydraulique en énergie mécanique de translation ; il exerce une force énorme ($20\,000$ N, le poids de deux tonnes) à faible vitesse.

  **À retenir.** $P = U \times I$ en électricité, $P = p \times q_v$ en hydraulique. Bien convertir : bar en Pa, L/min en m³·s⁻¹, cm² en m². Un convertisseur change la nature de l’effort et du flux, mais la puissance se conserve s’il n’y a pas de pertes.
---
