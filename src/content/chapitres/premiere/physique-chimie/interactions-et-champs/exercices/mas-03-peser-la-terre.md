---
titre: Peser la Terre et tester Newton
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - interactions-et-champs
  - mouvement-et-forces
ordre: 3
enonce: |
  Newton a affirmé que la force qui fait tomber une pomme est la même que celle qui retient la Lune sur son orbite. Un siècle plus tard, Cavendish a mesuré la constante $G$ en laboratoire, ce qui a permis de « peser » la Terre.

  Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; rayon de la Terre $R = 6,37 \times 10^{6}$ m ; intensité de la pesanteur au sol $g = 9,81$ N·kg⁻¹ ; distance Terre-Lune $D = 3,84 \times 10^{8}$ m ; période de révolution de la Lune $T = 27,3$ jours. On admet que, pour un mouvement circulaire uniforme de rayon $r$ à la vitesse $v$, le vecteur $\dfrac{\Delta\vec{v}}{\Delta t}$ est dirigé vers le centre et a pour valeur $\dfrac{v^2}{r}$.

  **Partie A. La masse de la Terre**

  1. On assimile le poids d’un objet au sol à la force de gravitation exercée par la Terre. Montrer que $g = \dfrac{G\,M_\mathrm{T}}{R^2}$, et en déduire la masse $M_\mathrm{T}$ de la Terre.
  2. Calculer la masse volumique moyenne de la Terre. Les roches de surface ont une masse volumique d’environ $2\,700$ kg·m⁻³. Que peut-on en conclure sur l’intérieur de la Terre ?

  **Partie B. L’expérience de Cavendish**

  Cavendish a mesuré l’attraction entre une grosse sphère de plomb de $158$ kg et une petite sphère de $0,73$ kg, dont les centres étaient distants de $23$ cm.

  3. Calculer la valeur de cette force. La comparer au poids de la petite sphère.
  4. Expliquer pourquoi cette expérience est si délicate, et pourquoi on ne ressent jamais l’attraction des objets qui nous entourent.

  **Partie C. La Lune « tombe » vers la Terre**

  5. Montrer que le champ de gravitation terrestre à la distance $D$ du centre de la Terre vaut $\mathcal{G}_D = g \times \left(\dfrac{R}{D}\right)^2$, et le calculer.
  6. Calculer la vitesse de la Lune sur son orbite, supposée circulaire, puis la valeur de $\dfrac{\Delta\vec{v}}{\Delta t}$ pour la Lune.
  7. Comparer les résultats des questions 5 et 6. Expliquer en quoi c’est une confirmation de l’idée de Newton, en utilisant la relation entre forces et variation du vecteur vitesse.
  8. La Lune est environ $60$ fois plus loin du centre de la Terre que la pomme. De quelle hauteur la Lune « tombe »-t-elle vers la Terre en une seconde, par rapport à la ligne droite qu’elle suivrait sans gravitation ? On admettra que cette hauteur vaut $\dfrac{1}{2} \times \dfrac{\Delta v}{\Delta t} \times (1\ \text{s})^2$. Comparer à une pomme, qui tombe de $4,9$ m dans la première seconde.
indices:
  - |
    Piste générale : $m\,g = G\,\dfrac{M_\mathrm{T}\,m}{R^2}$. Le volume d’une sphère vaut $\dfrac{4}{3}\pi R^3$. Pour la vitesse de la Lune : elle parcourt la circonférence $2\pi D$ en une période $T$, à convertir en secondes.
  - |
    Plus précis : $M_\mathrm{T} = \dfrac{g\,R^2}{G} \approx 5,97 \times 10^{24}$ kg. $\mathcal{G}_D = \dfrac{G\,M_\mathrm{T}}{D^2}$ et $G\,M_\mathrm{T} = g\,R^2$. $v = \dfrac{2\pi D}{T} \approx 1,02 \times 10^{3}$ m·s⁻¹, puis $\dfrac{v^2}{D} \approx 2,7 \times 10^{-3}$ m·s⁻².
correction: |
  > **1. Démarche.** On égale le poids $m\,g$ et la force de gravitation $G\,\dfrac{M_\mathrm{T}\,m}{R^2}$ ; la masse $m$ de l’objet se simplifie.

  $$
  m\,g = G\,\frac{M_\mathrm{T}\,m}{R^2} \iff g = \frac{G\,M_\mathrm{T}}{R^2} \iff M_\mathrm{T} = \frac{g\,R^2}{G} = \frac{9,81 \times \left(6,37 \times 10^{6}\right)^2}{6,67 \times 10^{-11}} \approx 5,97 \times 10^{24}\ \text{kg}.
  $$

  > **2. Démarche.** $\rho = \dfrac{M}{V}$ avec $V = \dfrac{4}{3}\pi R^3$.

  $V = \dfrac{4}{3}\pi \left(6,37 \times 10^{6}\right)^3 \approx 1,08 \times 10^{21}$ m³, donc $\rho \approx \dfrac{5,97 \times 10^{24}}{1,08 \times 10^{21}} \approx 5,5 \times 10^{3}$ kg·m⁻³. C’est deux fois plus que les roches de surface : l’intérieur de la Terre est beaucoup plus dense. On sait aujourd’hui que son noyau est formé surtout de fer.

  > **3. Démarche.** Loi de gravitation, puis comparaison avec $P = m\,g$.

  $$
  F = G\,\frac{m_1\,m_2}{d^2} = 6,67 \times 10^{-11} \times \frac{158 \times 0,73}{0,23^2} \approx 1,5 \times 10^{-7}\ \text{N}.
  $$

  Le poids de la petite sphère vaut $0,73 \times 9,81 \approx 7,2$ N : la force mesurée est environ $5 \times 10^{7}$ fois plus faible.

  > **4. Démarche.** On compare la force à mesurer aux autres actions qui s’exercent dans la pièce.

  La force est aussi faible que le poids d’un grain de poussière : un courant d’air, une différence de température, une vibration ou la présence de l’expérimentateur la masquent. Cavendish a dû isoler son appareil dans une pièce close et l’observer de l’extérieur. Entre deux objets ordinaires, l’attraction est minuscule ; seule celle d’un astre, de masse gigantesque, est perceptible.

  > **5. Démarche.** On écrit le champ à la distance $D$, puis on remplace $G\,M_\mathrm{T}$ par $g\,R^2$ (question 1).

  $$
  \mathcal{G}_D = \frac{G\,M_\mathrm{T}}{D^2} = \frac{g\,R^2}{D^2} = g \times \left(\frac{R}{D}\right)^2 = 9,81 \times \left(\frac{6,37 \times 10^{6}}{3,84 \times 10^{8}}\right)^2 \approx 2,70 \times 10^{-3}\ \text{N·kg}^{-1}.
  $$

  > **6. Démarche.** $v = \dfrac{2\pi D}{T}$ avec $T$ en secondes, puis $\dfrac{v^2}{D}$.

  $T = 27,3 \times 24 \times 3\,600 \approx 2,36 \times 10^{6}$ s, donc $v = \dfrac{2\pi \times 3,84 \times 10^{8}}{2,36 \times 10^{6}} \approx 1,02 \times 10^{3}$ m·s⁻¹, et

  $$
  \frac{\Delta v}{\Delta t} = \frac{v^2}{D} \approx \frac{\left(1,02 \times 10^{3}\right)^2}{3,84 \times 10^{8}} \approx 2,7 \times 10^{-3}\ \text{m·s}^{-2}.
  $$

  > **7. Démarche.** Si la seule force qui s’exerce sur la Lune est l’attraction de la Terre, la relation $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$ donne $\dfrac{\Delta\vec{v}}{\Delta t} = \vec{\mathcal{G}}_D$.

  Les deux valeurs sont égales (à $1$ % près). La seule force exercée sur la Lune est $m_\mathrm{L}\,\vec{\mathcal{G}}_D$, dirigée vers le centre de la Terre ; la relation entre forces et vitesse donne alors $\dfrac{\Delta\vec{v}}{\Delta t} \approx \vec{\mathcal{G}}_D$, dirigé vers la Terre, de valeur $2,7 \times 10^{-3}$ m·s⁻² : c’est exactement ce qu’exige le mouvement circulaire observé. La même loi, $\mathcal{G} = \dfrac{G\,M_\mathrm{T}}{d^2}$, rend compte de la chute de la pomme ($d = R$) et du mouvement de la Lune ($d = D$) : c’est l’idée de Newton.

  > **8. Démarche.** On applique la formule donnée avec $\dfrac{\Delta v}{\Delta t} = 2,7 \times 10^{-3}$ m·s⁻², et on compare.

  $h = \dfrac{1}{2} \times 2,7 \times 10^{-3} \times 1^2 \approx 1,35 \times 10^{-3}$ m, soit environ $1,4$ mm en une seconde. La pomme tombe de $4,9$ m : le rapport est $\dfrac{4,9}{1,35 \times 10^{-3}} \approx 3\,600 = 60^2$. La Lune « tombe » sans cesse vers la Terre, mais comme elle avance très vite, elle ne s’en rapproche jamais : elle tourne.

  **À retenir.** La loi de gravitation relie l’intensité de la pesanteur à la masse de la Terre : $g = \dfrac{G\,M_\mathrm{T}}{R^2}$. Le champ de gravitation diminue comme le carré de la distance au centre ; c’est la même interaction qui fait tomber les objets et qui maintient la Lune sur son orbite.
---
