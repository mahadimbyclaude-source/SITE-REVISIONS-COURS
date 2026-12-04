---
titre: Pourquoi la matière est-elle neutre ?
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - interactions-et-champs
ordre: 5

enonce: |
  L’interaction électrostatique est bien plus intense que l’interaction gravitationnelle. Pourtant, c’est la gravitation qui nous retient au sol et qui fait tourner la Lune autour de la Terre. Cet exercice cherche à comprendre pourquoi.

  Données : $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $e = 1,6 \times 10^{-19}$ C ; $g = 9,81$ N·kg⁻¹ ; $M_\mathrm{T} = 5,97 \times 10^{24}$ kg ; $M_\mathrm{L} = 7,35 \times 10^{22}$ kg. Un corps humain de $60$ kg contient environ $2,0 \times 10^{28}$ électrons ; la Terre en contient environ $1,8 \times 10^{51}$.

  **Partie A. Deux personnes neutres**

  1. Deux personnes de $60$ kg se tiennent à $1,0$ m l’une de l’autre. Calculer la force gravitationnelle qu’elles exercent l’une sur l’autre.
  2. Si leurs corps sont électriquement neutres, quelle est la force électrostatique entre elles ?

  **Partie B. Un très léger déséquilibre**

  On imagine que, dans chaque personne, un électron sur un milliard ($10^{9}$) n’est pas compensé par un proton.

  3. Calculer la charge que porterait alors chaque personne.
  4. Calculer la force électrostatique entre ces deux personnes à $1,0$ m. Comparer au poids d’une personne. Conclure.

  **Partie C. À l’échelle des astres**

  5. Calculer la force gravitationnelle exercée par la Terre sur la Lune, distantes de $3,84 \times 10^{8}$ m.
  6. On imagine que la Terre et la Lune portent la même charge $Q$. Montrer que la répulsion électrostatique compenserait exactement l’attraction gravitationnelle si $k\,Q^2 = G\,M_\mathrm{T}\,M_\mathrm{L}$, quelle que soit la distance.
  7. Calculer $Q$, puis le nombre d’électrons correspondant. Quelle fraction des électrons de la Terre cela représente-t-il ?
  8. Rédiger une conclusion : pourquoi la gravitation domine-t-elle à notre échelle et à celle des astres, alors qu’elle est si faible ?

indices:
  - |
    Une charge non compensée de $N$ électrons vaut $q = -N\,e$.
  - |
    Les deux forces sont toutes deux proportionnelles à $\dfrac{1}{d^2}$ : la distance se simplifie dans l’égalité.

correction: |
  > **1. Démarche.** On applique la loi de la gravitation universelle.

  $$
  F_\text{g} = G\,\frac{m^2}{d^2} = 6,67 \times 10^{-11} \times \frac{60 \times 60}{1,0^2} \approx 2,4 \times 10^{-7}\ \text{N}
  $$

  > **2. Démarche.** On regarde la charge totale de chaque corps.

  Un corps neutre a une charge totale nulle : la force électrostatique entre deux corps neutres est **nulle** (les attractions et les répulsions entre leurs charges se compensent exactement).

  > **3. Démarche.** On calcule le nombre d’électrons non compensés, puis la charge.

  $N = \dfrac{2,0 \times 10^{28}}{10^{9}} = 2,0 \times 10^{19}$ électrons, donc $|q| = N\,e = 2,0 \times 10^{19} \times 1,6 \times 10^{-19} = 3,2$ C.

  > **4. Démarche.** On applique la loi de Coulomb, puis on compare au poids.

  $$
  F_\text{é} = k\,\frac{q^2}{d^2} = 9,0 \times 10^{9} \times \frac{3,2^2}{1,0^2} \approx 9,2 \times 10^{10}\ \text{N}
  $$

  Le poids d’une personne vaut $P = 60 \times 9,81 \approx 589$ N. La force électrostatique serait environ $10^{8}$ fois plus grande que le poids, de l’ordre du poids d’une montagne : les deux personnes seraient violemment repoussées. Un déséquilibre aussi minuscule aurait des effets considérables ; en pratique, la matière reste neutre à une très grande précision.

  > **5. Démarche.** On applique la loi de la gravitation entre la Terre et la Lune.

  $$
  F = G\,\frac{M_\mathrm{T}\,M_\mathrm{L}}{d^2} = 6,67 \times 10^{-11} \times \frac{5,97 \times 10^{24} \times 7,35 \times 10^{22}}{(3,84 \times 10^{8})^2} \approx 1,98 \times 10^{20}\ \text{N}
  $$

  > **6. Démarche.** On écrit l’égalité des deux forces et on simplifie par $d^2$.

  $$
  k\,\frac{Q^2}{d^2} = G\,\frac{M_\mathrm{T}\,M_\mathrm{L}}{d^2}
  \quad\Longleftrightarrow\quad
  k\,Q^2 = G\,M_\mathrm{T}\,M_\mathrm{L}
  $$

  La distance a disparu : l’égalité serait vraie à toute distance, car les deux forces varient de la même façon, en $\dfrac{1}{d^2}$.

  > **7. Démarche.** On isole $Q$, puis on divise par $e$ et par le nombre d’électrons de la Terre.

  $$
  Q = \sqrt{\frac{G\,M_\mathrm{T}\,M_\mathrm{L}}{k}} = \sqrt{\frac{6,67 \times 10^{-11} \times 5,97 \times 10^{24} \times 7,35 \times 10^{22}}{9,0 \times 10^{9}}} \approx 5,7 \times 10^{13}\ \text{C}
  $$

  $N = \dfrac{5,7 \times 10^{13}}{1,6 \times 10^{-19}} \approx 3,6 \times 10^{32}$ électrons, soit une fraction $\dfrac{3,6 \times 10^{32}}{1,8 \times 10^{51}} \approx 2 \times 10^{-19}$ des électrons de la Terre.

  > **8. Démarche.** On rassemble les résultats : intensité de chaque interaction, signe des charges, neutralité de la matière.

  L’interaction électrostatique est immensément plus intense, mais elle peut être attractive ou répulsive. Dans la matière, les charges positives et négatives sont en nombres presque parfaitement égaux : leurs effets se compensent, et un corps neutre n’exerce pas de force électrostatique à distance. Un déséquilibre d’un électron sur $10^{19}$ suffirait à annuler l’attraction de la Terre sur la Lune ; la neutralité est donc respectée avec une précision extraordinaire. La gravitation, toujours attractive, s’additionne au contraire pour chaque kilogramme : elle finit par dominer pour les objets massifs.

  **À retenir.** La gravitation, très faible mais toujours attractive, domine aux grandes échelles parce que la matière est neutre. L’interaction électrostatique, très intense, ne se manifeste à notre échelle que lors de légers déséquilibres de charge (électrisation).
---
