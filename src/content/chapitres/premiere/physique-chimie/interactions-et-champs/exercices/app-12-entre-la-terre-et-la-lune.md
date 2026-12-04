---
titre: Entre la Terre et la Lune
type: application
notion: Champ de gravitation
difficulte: Moyen
ordre: 12

enonce: |
  Un vaisseau se déplace sur la droite qui joint les centres de la Terre et de la Lune, séparés de $D = 3,84 \times 10^{8}$ m. On note $x$ sa distance au centre de la Terre.

  Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $M_\mathrm{T} = 5,97 \times 10^{24}$ kg ; $M_\mathrm{L} = 7,35 \times 10^{22}$ kg.

  1. Donner la direction et le sens du champ de gravitation créé au point où se trouve le vaisseau par la Terre, puis par la Lune.
  2. Exprimer les valeurs $\mathcal{G}_\mathrm{T}$ et $\mathcal{G}_\mathrm{L}$ de ces deux champs en fonction de $x$.
  3. Montrer que les deux champs se compensent lorsque $\dfrac{x}{D - x} = \sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$.
  4. Calculer $x$. Ce point est-il plus proche de la Terre ou de la Lune ? Expliquer pourquoi.

indices:
  - |
    Le champ créé par un astre est dirigé vers son centre. La distance du vaisseau au centre de la Lune vaut $D - x$.
  - |
    Les champs se compensent s’ils ont des sens opposés et la même valeur : $G\,\dfrac{M_\mathrm{T}}{x^2} = G\,\dfrac{M_\mathrm{L}}{(D - x)^2}$.
  - |
    Pose $a = \sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$ ; l’équation $x = a\,(D - x)$ donne $x = \dfrac{a\,D}{1 + a}$.

correction: |
  > **1. Démarche.** Le champ de gravitation d’un astre est dirigé vers son centre.

  Les deux champs ont la même direction, la droite Terre-Lune. Le champ de la Terre est dirigé vers la Terre, celui de la Lune vers la Lune : entre les deux astres, ils sont de **sens opposés**.

  > **2. Démarche.** On applique $\mathcal{G} = G\,\dfrac{M}{d^2}$ avec la bonne distance au centre de chaque astre.

  $$
  \mathcal{G}_\mathrm{T} = G\,\frac{M_\mathrm{T}}{x^2}
  \qquad
  \mathcal{G}_\mathrm{L} = G\,\frac{M_\mathrm{L}}{(D - x)^2}
  $$

  > **3. Démarche.** Les champs étant de sens opposés, ils se compensent s’ils ont la même valeur ; on transforme l’égalité.

  $$
  G\,\frac{M_\mathrm{T}}{x^2} = G\,\frac{M_\mathrm{L}}{(D - x)^2}
  \quad\Longleftrightarrow\quad
  \frac{x^2}{(D - x)^2} = \frac{M_\mathrm{T}}{M_\mathrm{L}}
  $$

  Les quantités $x$ et $D - x$ étant positives, on peut prendre la racine carrée : $\dfrac{x}{D - x} = \sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$.

  > **4. Démarche.** On calcule $a = \sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$, puis on résout $x = a\,(D - x)$.

  $$
  a = \sqrt{\frac{5,97 \times 10^{24}}{7,35 \times 10^{22}}} = \sqrt{81,2} \approx 9,01
  $$

  $$
  x = \frac{a\,D}{1 + a} \approx \frac{9,01 \times 3,84 \times 10^{8}}{10,01} \approx 3,46 \times 10^{8}\ \text{m}
  $$

  Ce point est à environ $3,8 \times 10^{7}$ m de la Lune, donc **beaucoup plus près de la Lune**. La Lune étant environ $81$ fois moins massive que la Terre, son champ ne peut égaler celui de la Terre que si l’on est environ $9$ fois plus près d’elle.

  **À retenir.** Deux champs de gravitation de sens opposés se compensent là où leurs valeurs sont égales ; ce point est plus proche de l’astre le moins massif.
---
