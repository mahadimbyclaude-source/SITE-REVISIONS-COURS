---
titre: Le sel, un cristal solide… qui se dissout
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - cohesion-et-solubilite
  - interactions-et-champs
  - quantite-de-matiere
ordre: 3
enonce: |
  Le chlorure de sodium fond à $801$ °C : la cohésion de son cristal est très forte. Pourtant, il se dissout dans l’eau à température ambiante. Cet exercice cherche à comprendre ce paradoxe avec des ordres de grandeur.

  Dans le cristal de chlorure de sodium, les ions $\mathrm{Na^+}$ et $\mathrm{Cl^-}$ alternent aux sommets de petits cubes. On peut découper le cristal en « mailles » cubiques d’arête $a = 564$ pm, qui contiennent chacune l’équivalent de $4$ ions $\mathrm{Na^+}$ et $4$ ions $\mathrm{Cl^-}$. Deux ions voisins, de signes opposés, sont à la distance $d = \dfrac{a}{2}$.

  Données : $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹ ; $e = 1,6 \times 10^{-19}$ C ; $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $g = 9,8$ N·kg⁻¹ ; $M(\mathrm{Na}) = 23,0$ g·mol⁻¹ ; $M(\mathrm{NaCl}) = 58,5$ g·mol⁻¹ ; $M(\mathrm{H_2O}) = 18,0$ g·mol⁻¹. Dans l’eau, la force électrique entre deux charges est environ $80$ fois plus faible que dans le vide. Solubilité du chlorure de sodium à $20$ °C : $36$ g pour $100$ g d’eau.

  **Partie A. Le cristal**

  1. Calculer la masse d’une maille, puis la masse volumique du chlorure de sodium, en kg·m⁻³. La comparer à la valeur mesurée, $2\,170$ kg·m⁻³.
  2. Pourquoi le cristal est-il électriquement neutre ? Pourquoi sa formule s’écrit-elle $\mathrm{NaCl}$ ?

  **Partie B. Les forces en jeu**

  3. Calculer la valeur de la force électrique qu’exerce un ion $\mathrm{Cl^-}$ sur un ion $\mathrm{Na^+}$ voisin, dans le cristal.
  4. Comparer cette force au poids d’un ion sodium. Commenter.
  5. Que devient cette force lorsque les deux ions sont séparés par de l’eau, à la même distance ? Expliquer en quoi les molécules d’eau « aident » à démonter le cristal, en précisant le rôle de la polarité de la molécule d’eau.

  **Partie C. Une solution saturée**

  6. Écrire l’équation de dissolution du chlorure de sodium dans l’eau.
  7. Dans une solution saturée à $20$ °C, calculer le nombre moyen de molécules d’eau par ion présent en solution.
  8. Lors de la solvatation, chaque ion s’entoure d’une « couche » d’environ $4$ à $6$ molécules d’eau. Proposer une interprétation de l’existence d’une limite de solubilité.
indices:
  - |
    Piste générale : la masse d’une maille est celle de $4$ « unités » $\mathrm{NaCl}$, soit $\dfrac{4\,M(\mathrm{NaCl})}{N_\mathrm{A}}$, et son volume est $a^3$. Loi de Coulomb : $F = k\,\dfrac{\lvert q_\mathrm{A}\,q_\mathrm{B}\rvert}{d^2}$.
  - |
    Plus précis : la masse d’une maille vaut environ $3,9 \times 10^{-22}$ g et son volume $1,79 \times 10^{-28}$ m³. Avec $d = 282$ pm, on trouve $F \approx 2,9 \times 10^{-9}$ N. Pour la question 7, $36$ g de $\mathrm{NaCl}$ libèrent $2 \times \dfrac{36}{58,5}$ mol d’ions dans $\dfrac{100}{18,0}$ mol d’eau.
correction: |
  > **1. Démarche.** Masse volumique $= \dfrac{\text{masse d’une maille}}{\text{volume d’une maille}}$, en unités SI.

  $$
  m_\text{maille} = \frac{4 \times 58,5 \times 10^{-3}}{6,02 \times 10^{23}} \approx 3,89 \times 10^{-25}\ \text{kg}, \qquad V = a^3 = \left(564 \times 10^{-12}\right)^3 \approx 1,79 \times 10^{-28}\ \text{m}^3.
  $$

  $$
  \rho = \frac{3,89 \times 10^{-25}}{1,79 \times 10^{-28}} \approx 2,17 \times 10^{3}\ \text{kg·m}^{-3}.
  $$

  On retrouve la valeur mesurée : le modèle de la maille est cohérent.

  > **2. Démarche.** On compte les charges positives et négatives dans une maille.

  Chaque maille contient $4$ charges $+e$ et $4$ charges $-e$ : la charge totale est nulle, et le cristal entier aussi. Il y a autant d’ions sodium que d’ions chlorure : la formule statistique, qui donne la proportion des ions, est $\mathrm{NaCl}$.

  > **3. Démarche.** Loi de Coulomb avec $d = \dfrac{a}{2} = 282$ pm et deux charges de valeur absolue $e$.

  $$
  F = k\,\frac{e^2}{d^2} = 9,0 \times 10^{9} \times \frac{\left(1,6 \times 10^{-19}\right)^2}{\left(2,82 \times 10^{-10}\right)^2} \approx 2,9 \times 10^{-9}\ \text{N}.
  $$

  > **4. Démarche.** Poids $P = m \times g$, avec la masse d’un ion $\dfrac{M}{N_\mathrm{A}}$ en kilogrammes.

  $P = \dfrac{23,0 \times 10^{-3}}{6,02 \times 10^{23}} \times 9,8 \approx 3,7 \times 10^{-25}$ N. La force électrique est environ $\dfrac{2,9 \times 10^{-9}}{3,7 \times 10^{-25}} \approx 8 \times 10^{15}$ fois plus grande que le poids. À l’échelle des ions, la gravitation est totalement négligeable : la cohésion du cristal est due aux interactions électriques, très intenses, ce qui explique la température de fusion élevée.

  > **5. Démarche.** On divise la force par $80$ ; puis on décrit l’action des molécules d’eau sur les ions de la surface du cristal.

  Dans l’eau, la force ne vaut plus que $\dfrac{2,9 \times 10^{-9}}{80} \approx 3,6 \times 10^{-11}$ N. La molécule d’eau est polaire : son oxygène porte une charge partielle $\delta^-$ et ses hydrogènes des charges $\delta^+$. Les molécules d’eau s’orientent autour des ions de la surface (oxygène vers $\mathrm{Na^+}$, hydrogènes vers $\mathrm{Cl^-}$) et s’intercalent entre eux : elles « écrantent » l’attraction entre les ions, qui devient bien plus faible. L’agitation thermique suffit alors à arracher les ions un à un, puis l’eau les entoure (solvatation).

  > **6. Démarche.** Le solide ionique libère ses ions, solvatés.

  $$
  \mathrm{NaCl(s)} \to \mathrm{Na^+(aq)} + \mathrm{Cl^-(aq)}
  $$

  > **7. Démarche.** On compte les ions et les molécules d’eau pour $100$ g d’eau, puis on fait le rapport.

  $36$ g de $\mathrm{NaCl}$ représentent $\dfrac{36}{58,5} \approx 0,615$ mol, qui libèrent $2 \times 0,615 = 1,23$ mol d’ions. $100$ g d’eau représentent $\dfrac{100}{18,0} \approx 5,56$ mol. Il y a donc en moyenne $\dfrac{5,56}{1,23} \approx 4,5$ molécules d’eau par ion.

  > **8. Démarche.** On compare le nombre de molécules d’eau disponibles par ion au nombre nécessaire pour solvater un ion.

  Dans une solution saturée, il y a à peine $4$ à $5$ molécules d’eau par ion, juste ce qu’il faut pour former une couche de solvatation autour de chacun. Si l’on ajoutait encore du sel, il n’y aurait plus assez de molécules d’eau « libres » pour solvater de nouveaux ions et les maintenir séparés : les ions supplémentaires restent dans le cristal. C’est une interprétation simplifiée, mais elle explique l’ordre de grandeur de la solubilité.

  **À retenir.** La cohésion d’un solide ionique est due aux interactions électriques entre ions, très supérieures au poids des entités. L’eau, solvant polaire, affaiblit fortement ces interactions et solvate les ions : c’est ce qui permet la dissolution. Une solution saturée contient peu de molécules d’eau par ion.
---
