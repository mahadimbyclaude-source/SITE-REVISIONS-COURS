---
titre: Le laser hélium-néon
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - lumiere-ondes-et-photons
ordre: 2

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  Dans un laser hélium-néon, la lumière est émise par des atomes de néon qui passent d’un niveau d’énergie $E_\text{a} = -0,90$ eV à un niveau $E_\text{b} = -2,86$ eV. L’état fondamental du néon a pour énergie $-21,56$ eV. Le laser a une puissance lumineuse $\mathcal{P} = 1,0$ mW.

  1. Calculer l’énergie des photons émis, en électronvolts puis en joules.
  2. Calculer la longueur d’onde dans le vide de la lumière émise. Quelle est sa couleur ?
  3. Calculer sa fréquence de deux façons différentes.
  4. Combien de photons le laser émet-il chaque seconde ?
  5. Si le faisceau entre accidentellement dans l’œil, le réflexe de fermeture des paupières intervient en $0,25$ s environ. Calculer l’énergie reçue par l’œil et le nombre de photons correspondant.
  6. Un pointeur laser vert de même puissance émet à $532$ nm. Émet-il plus ou moins de photons par seconde que le laser hélium-néon ? Justifier sans calcul.
  7. Une enseigne lumineuse au néon émet plusieurs couleurs, alors que le laser n’en émet qu’une. Comment l’expliquer ?

indices:
  - |
    $\Delta E = E_\text{a} - E_\text{b}$ ; $\lambda = \dfrac{h\,c}{\Delta E}$ avec $\Delta E$ en joules.
  - |
    $\nu = \dfrac{c}{\lambda}$ ou $\nu = \dfrac{\Delta E}{h}$.
  - |
    $N = \dfrac{\mathcal{P}}{E}$ photons par seconde ; énergie reçue : $\mathcal{E} = \mathcal{P} \times \Delta t$.

correction: |
  > **Démarche générale.** On relie la transition entre deux niveaux du néon à l’énergie des photons émis, puis à leur longueur d’onde et à leur fréquence ; la puissance du laser donne ensuite le nombre de photons émis.

  > **1. Démarche.** On fait la différence « niveau haut moins niveau bas ».

  $$
  \Delta E = -0,90 - (-2,86) = 1,96\ \text{eV} = 1,96 \times 1,60 \times 10^{-19} = 3,136 \times 10^{-19}\ \text{J}
  $$

  > **2. Démarche.** $\lambda = \dfrac{h\,c}{\Delta E}$.

  $$
  \lambda = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{3,136 \times 10^{-19}} \approx 6,34 \times 10^{-7}\ \text{m} = 634\ \text{nm}
  $$

  C’est une lumière rouge (la valeur mesurée est $633$ nm).

  > **3. Démarche.** On utilise le modèle ondulatoire puis le modèle particulaire.

  $$
  \nu = \frac{c}{\lambda} = \frac{3,00 \times 10^{8}}{6,34 \times 10^{-7}} \approx 4,73 \times 10^{14}\ \text{Hz}, \qquad \nu = \frac{\Delta E}{h} = \frac{3,136 \times 10^{-19}}{6,63 \times 10^{-34}} \approx 4,73 \times 10^{14}\ \text{Hz}
  $$

  Les deux calculs donnent bien la même fréquence.

  > **4. Démarche.** $N = \dfrac{\mathcal{P}}{E}$.

  $$
  N = \frac{1,0 \times 10^{-3}}{3,136 \times 10^{-19}} \approx 3,2 \times 10^{15}\ \text{photons par seconde}
  $$

  > **5. Démarche.** $\mathcal{E} = \mathcal{P} \times \Delta t$, puis on multiplie le nombre de photons par seconde par la durée.

  $$
  \mathcal{E} = 1,0 \times 10^{-3} \times 0,25 = 2,5 \times 10^{-4}\ \text{J}, \qquad N = 3,2 \times 10^{15} \times 0,25 \approx 8,0 \times 10^{14}\ \text{photons}
  $$

  Cette énergie semble faible, mais le cristallin la concentre sur une minuscule tache de la rétine, qui peut être brûlée : il ne faut jamais viser l’œil avec un laser.

  > **6. Démarche.** On compare l’énergie des photons à puissance égale.

  Un photon vert, de plus courte longueur d’onde, est plus énergétique qu’un photon rouge. À puissance égale, le pointeur vert émet donc **moins** de photons par seconde.

  > **7. Démarche.** On relie couleurs et transitions.

  Dans l’enseigne, les atomes de néon excités se désexcitent selon de nombreuses transitions : on obtient un spectre de plusieurs raies, de couleurs différentes. Le laser est conçu pour amplifier une seule de ces transitions : il émet une lumière monochromatique.

  **À retenir.** L’énergie d’un photon émis est l’écart entre deux niveaux : $\Delta E = h\,\nu = \dfrac{h\,c}{\lambda}$. Les deux modèles de la lumière donnent la même fréquence. Le nombre de photons émis par seconde vaut $N = \dfrac{\mathcal{P}}{E}$.
---
