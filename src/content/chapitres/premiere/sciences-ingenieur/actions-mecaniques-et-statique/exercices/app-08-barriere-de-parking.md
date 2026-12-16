---
titre: La barrière de parking
type: application
notion: Principe fondamental de la statique
difficulte: Moyen
ordre: 8

enonce: |
  La lisse d’une barrière de parking est une barre horizontale de $4,0$ m et de $12$ kg, articulée par une liaison pivot en $O$, à l’une de ses extrémités. Son centre de gravité est à $2,0$ m de $O$. On prend $g = 9,81$ N·kg⁻¹.

  1. Sans contrepoids, quel couple le moteur doit-il exercer sur la lisse pour la maintenir horizontale ?
  2. On fixe un contrepoids de l’autre côté de $O$, à $0,50$ m. Quelle masse doit-il avoir pour que la lisse soit en équilibre sans moteur ?
  3. Avec ce contrepoids, calculer la force exercée par l’axe du pivot sur l’ensemble lisse-contrepoids.
  4. Quel est l’intérêt du contrepoids pour le moteur ?

indices:
  - |
    Moment du poids de la lisse par rapport à $O$ : $m\,g \times 2,0$. Le couple du moteur doit le compenser.
  - |
    Avec contrepoids : $m_c\,g \times 0,50 = 12\,g \times 2,0$. L’axe porte alors les deux poids.

correction: |
  > **1. Démarche.** Moments en $O$ : le couple du moteur compense le moment du poids.

  $C = 12 \times 9,81 \times 2,0 \approx 235$ N·m.

  > **2. Démarche.** Moments en $O$ : les deux poids tendent à faire tourner en sens opposés.

  $m_c \times 9,81 \times 0,50 = 12 \times 9,81 \times 2,0$, donc $m_c = \dfrac{24}{0,50} = 48$ kg.

  > **3. Démarche.** Somme des forces verticales sur l’ensemble lisse-contrepoids.

  L’axe exerce une force verticale vers le haut égale à la somme des poids : $(12 + 48) \times 9,81 \approx 589$ N.

  > **4. Démarche.** On compare le couple nécessaire avec et sans contrepoids.

  Avec le contrepoids, la lisse est équilibrée : le moteur n’a plus qu’à vaincre les frottements et l’inertie, au lieu de fournir $235$ N·m. On peut choisir un moteur bien plus petit, et la barrière ne retombe pas brutalement en cas de panne.

  **À retenir.** Un contrepoids équilibre les moments par rapport à l’axe : le moteur n’a plus à porter la charge. En contrepartie, l’axe porte les deux poids.
---
