---
titre: La lumière du Soleil
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - lumiere-ondes-et-photons
ordre: 4

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J. Niveaux d’énergie de l’hydrogène : $E_1 = -13,6$ eV, $E_2 = -3,40$ eV, $E_3 = -1,51$ eV.

  En 1814, Joseph von Fraunhofer observe que le spectre de la lumière du Soleil est barré de nombreuses raies noires. Voici quelques-unes de ces raies (en nm) : $393,4$ ; $396,8$ ; $410,2$ ; $434,0$ ; $438,4$ ; $486,1$ ; $516,7$ ; $518,4$ ; $527,0$ ; $589,0$ ; $589,6$ ; $656,3$.

  <div class="tableau-defilant">

  | Élément | Quelques raies (nm) |
  | --- | --- |
  | hydrogène | $410,2$ ; $434,0$ ; $486,1$ ; $656,3$ |
  | sodium | $589,0$ ; $589,6$ |
  | calcium | $393,4$ ; $396,8$ |
  | fer | $438,4$ ; $527,0$ |
  | magnésium | $516,7$ ; $518,4$ |
  | hélium | $447,1$ ; $587,6$ ; $667,8$ |

  </div>

  1. Quel est le type du spectre de la lumière solaire ? Expliquer l’origine des raies noires.
  2. Quels éléments chimiques sont présents dans l’atmosphère du Soleil d’après ces raies ?
  3. Calculer, en électronvolts, l’énergie d’un photon de longueur d’onde $656,3$ nm. À quelle transition de l’atome d’hydrogène correspond son absorption ?
  4. Un atome d’hydrogène dans son état fondamental peut-il absorber un photon visible ? Que nous apprend la présence de la raie à $656,3$ nm sur l’état des atomes d’hydrogène de l’atmosphère solaire ?
  5. En 1868, lors d’une éclipse, des astronomes observent dans le spectre d’émission de l’atmosphère solaire une raie jaune à $587,6$ nm. S’agit-il d’une raie du sodium ? Que peut-on en conclure, sachant qu’aucun élément connu à l’époque ne possédait cette raie ?
  6. La lumière solaire contient aussi de l’ultraviolet. Calculer l’énergie d’un photon de $300$ nm, en électronvolts, et la comparer à celle des photons visibles.

indices:
  - |
    Un gaz froid placé devant une source de spectre continu absorbe les radiations qu’il serait capable d’émettre.
  - |
    $E = \dfrac{h\,c}{\lambda}$, puis conversion en électronvolts ; comparer à $E_3 - E_2$.
  - |
    Depuis le niveau $1$, la plus petite énergie absorbable est $E_2 - E_1$.

correction: |
  > **Démarche générale.** Le spectre solaire est un spectre d’absorption : en comparant ses raies à celles des éléments connus, on identifie la composition de l’atmosphère solaire, et le diagramme de niveaux d’énergie permet d’interpréter chaque raie.

  > **1. Démarche.** On reconnaît l’aspect du spectre et on distingue la surface du Soleil de son atmosphère.

  C’est un **spectre de raies d’absorption** : un fond continu barré de raies noires. La surface du Soleil, dense et très chaude, émet un spectre continu ; en traversant l’atmosphère solaire, plus froide, la lumière perd les radiations absorbées par les atomes qui s’y trouvent.

  > **2. Démarche.** On compare chaque raie au tableau.

  Calcium ($393,4$ et $396,8$ nm), hydrogène ($410,2$, $434,0$, $486,1$ et $656,3$ nm), fer ($438,4$ et $527,0$ nm), magnésium ($516,7$ et $518,4$ nm) et sodium ($589,0$ et $589,6$ nm). Aucune raie de l’hélium n’apparaît dans cette liste.

  > **3. Démarche.** $E = \dfrac{h\,c}{\lambda}$, conversion, puis comparaison aux écarts entre niveaux.

  $$
  E = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{656,3 \times 10^{-9}} \approx 3,03 \times 10^{-19}\ \text{J} \approx 1,89\ \text{eV}
  $$

  Or $E_3 - E_2 = -1,51 - (-3,40) = 1,89$ eV : l’absorption de ce photon fait passer un atome d’hydrogène du niveau $2$ au niveau $3$.

  > **4. Démarche.** On calcule la plus petite énergie absorbable depuis le niveau $1$ et on la compare à l’énergie des photons visibles (de $1,6$ à $3,1$ eV).

  Depuis le niveau $1$, il faut au moins $E_2 - E_1 = 10,2$ eV : c’est un photon ultraviolet. Un atome dans l’état fondamental ne peut donc pas absorber de photon visible. La raie à $656,3$ nm prouve que de nombreux atomes d’hydrogène de l’atmosphère solaire sont dans le niveau excité $2$, ce qui témoigne d’une température élevée.

  > **5. Démarche.** On compare la longueur d’onde aux raies du sodium.

  Les raies du sodium sont à $589,0$ et $589,6$ nm ; la raie observée, à $587,6$ nm, en diffère de plus de $1$ nm, ce qui est bien supérieur à la précision des mesures. Ce n’est pas une raie du sodium : elle signale un élément inconnu, que l’on a appelé **hélium**, du grec *hélios*, « soleil ». Il n’a été isolé sur Terre qu’en 1895.

  > **6. Démarche.** Même calcul, puis comparaison à $3,1$ eV.

  $$
  E = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{300 \times 10^{-9}} \approx 6,63 \times 10^{-19}\ \text{J} \approx 4,14\ \text{eV}
  $$

  Ce photon est plus énergétique que n’importe quel photon visible (au plus $3,1$ eV) : il peut endommager les molécules de la peau et des yeux. D’où l’intérêt des crèmes solaires et des lunettes filtrant les UV.

  **À retenir.** Le spectre d’absorption du Soleil révèle la composition de son atmosphère. Chaque raie correspond à une transition entre deux niveaux d’énergie : $\Delta E = \dfrac{h\,c}{\lambda}$. La spectroscopie a même permis de découvrir un élément nouveau.
---
