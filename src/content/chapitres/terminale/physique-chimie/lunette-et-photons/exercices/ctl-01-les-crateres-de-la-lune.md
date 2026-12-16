---
titre: Observer les cratères de la Lune
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - lunette-et-photons
  - phenomenes-ondulatoires
ordre: 1

enonce: |
  Un astronome amateur utilise une lunette afocale : objectif de distance focale $f'_1 = 1\,200$ mm et de diamètre $100$ mm, oculaire de distance focale $f'_2 = 25$ mm. Distance Terre-Lune : $3,84 \times 10^{8}$ m. L’œil distingue deux points vus sous un angle d’au moins $3 \times 10^{-4}$ rad.

  **Partie A. La lunette**

  1. Calculer le grossissement de la lunette.
  2. Un cratère de $50$ km de diamètre est-il visible à l’œil nu ? Dans la lunette ?
  3. Quel est le plus petit cratère que la lunette permet de distinguer, d’après la limite de l’œil ?

  **Partie B. La limite de diffraction**

  4. La lumière ($550$ nm) est diffractée par l’objectif. Calculer l’ordre de grandeur de l’angle de diffraction, avec $\theta \approx \dfrac{\lambda}{D}$.
  5. Deux détails de la Lune vus sous un angle inférieur à $\theta$ ne peuvent pas être séparés, quel que soit l’oculaire. Calculer la taille correspondante sur la Lune.
  6. Est-il utile d’utiliser un oculaire de $5$ mm ? Justifier.

indices:
  - |
    Petits angles : $\alpha = \dfrac{d}{D_\text{Terre-Lune}}$.
  - |
    La lunette ne peut pas montrer de détail plus petit que celui fixé par la diffraction.

correction: |
  > **1. Démarche.** $G = \dfrac{1\,200}{25}$.

  $G = 48$.

  > **2. Démarche.** $\alpha = \dfrac{50 \times 10^{3}}{3,84 \times 10^{8}}$.

  $\alpha \approx 1,3 \times 10^{-4}$ rad $< 3 \times 10^{-4}$ rad : invisible à l’œil nu. Dans la lunette : $\alpha' = 48 \times 1,3 \times 10^{-4} \approx 6,3 \times 10^{-3}$ rad : bien visible.

  > **3. Démarche.** $\alpha \geqslant \dfrac{3 \times 10^{-4}}{48}$.

  $\alpha_\text{min} \approx 6,3 \times 10^{-6}$ rad, soit $d \approx 6,3 \times 10^{-6} \times 3,84 \times 10^{8} \approx 2,4$ km.

  > **4. Démarche.** $\theta = \dfrac{550 \times 10^{-9}}{0,100}$.

  $\theta \approx 5,5 \times 10^{-6}$ rad.

  > **5. Démarche.** $d = \theta \times 3,84 \times 10^{8}$.

  $d \approx 2,1$ km.

  > **6. Démarche.** Comparer les deux limites.

  Non : avec l’oculaire de $25$ mm, la limite de l’œil ($2,4$ km) est déjà proche de celle de la diffraction ($2,1$ km). Un oculaire de $5$ mm agrandirait l’image sans montrer de détails nouveaux.

  **À retenir.** La finesse d’une lunette est limitée par la diffraction par l’objectif : un grand diamètre est plus utile qu’un fort grossissement.
---
