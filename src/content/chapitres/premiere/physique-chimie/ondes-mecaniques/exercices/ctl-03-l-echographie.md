---
titre: L’échographie
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - ondes-mecaniques
ordre: 3

enonce: |
  Données : célérité des ultrasons dans les tissus du corps humain $v = 1\,540$ m·s⁻¹ ; dans l’air $340$ m·s⁻¹.

  Une sonde d’échographie, posée sur la peau, émet de brèves impulsions d’ultrasons de fréquence $3,5$ MHz. À chaque fois que les ultrasons rencontrent la frontière entre deux tissus différents, une partie est réfléchie vers la sonde, qui sert aussi de récepteur.

  1. Calculer la période et la longueur d’onde des ultrasons dans les tissus.
  2. Après l’émission d’une impulsion, la sonde reçoit deux échos, au bout de $65$ µs et de $130$ µs. Calculer la profondeur des deux frontières qui les ont produits.
  3. Quelle est l’épaisseur de l’organe situé entre ces deux frontières ?
  4. On admet qu’un détail plus petit que la longueur d’onde ne peut pas être distingué. Quelle est la taille du plus petit détail visible ? Comment l’améliorer ?
  5. Pour examiner des organes jusqu’à $20$ cm de profondeur, la sonde doit attendre le retour de tous les échos avant d’émettre l’impulsion suivante. Combien d’impulsions, au maximum, peut-elle émettre par seconde ?
  6. Avant l’examen, on étale un gel sur la peau. Sachant que la couche d’air entre la sonde et la peau réfléchirait la quasi-totalité des ultrasons, expliquer le rôle du gel.
  7. Calculer la longueur d’onde de ces ultrasons s’ils se propageaient dans l’air. Leur fréquence serait-elle différente ?

indices:
  - |
    Les ultrasons font l’aller-retour entre la sonde et la frontière : $d = \dfrac{v\,\tau}{2}$.
  - |
    $\lambda = \dfrac{v}{f}$, avec $f = 3,5 \times 10^{6}$ Hz.
  - |
    Pour la question 5, calculer la durée de l’aller-retour pour $20$ cm, puis son inverse.

correction: |
  > **Démarche générale.** L’échographie repose sur la mesure de retards d’échos : connaissant la célérité, on en déduit les profondeurs. La longueur d’onde fixe la finesse des détails visibles.

  > **1. Démarche.** $T = \dfrac{1}{f}$ et $\lambda = \dfrac{v}{f}$.

  $$
  T = \frac{1}{3,5 \times 10^{6}} \approx 2,9 \times 10^{-7}\ \text{s}, \qquad \lambda = \frac{1\,540}{3,5 \times 10^{6}} = 4,4 \times 10^{-4}\ \text{m} = 0,44\ \text{mm}
  $$

  > **2. Démarche.** Chaque écho correspond à un aller-retour : $d = \dfrac{v\,\tau}{2}$.

  $$
  d_1 = \frac{1\,540 \times 65 \times 10^{-6}}{2} \approx 5,0 \times 10^{-2}\ \text{m}, \qquad d_2 = \frac{1\,540 \times 130 \times 10^{-6}}{2} \approx 1,0 \times 10^{-1}\ \text{m}
  $$

  Les frontières sont à $5,0$ cm et à $10$ cm sous la peau.

  > **3. Démarche.** On fait la différence des profondeurs.

  L’organe a une épaisseur de $10 - 5,0 = 5,0$ cm.

  > **4. Démarche.** La plus petite taille visible est de l’ordre de $\lambda$ ; on cherche comment diminuer $\lambda = \dfrac{v}{f}$.

  Le plus petit détail visible mesure environ $0,44$ mm. Pour voir des détails plus fins, il faut diminuer la longueur d’onde, donc **augmenter la fréquence** (la célérité étant fixée par les tissus). En contrepartie, les ultrasons de haute fréquence sont plus vite atténués et pénètrent moins profondément.

  > **5. Démarche.** On calcule la durée de l’aller-retour jusqu’à $20$ cm.

  $$
  \tau = \frac{2 \times 0,20}{1\,540} \approx 2,6 \times 10^{-4}\ \text{s}, \qquad \frac{1}{2,6 \times 10^{-4}} \approx 3,8 \times 10^{3}
  $$

  La sonde peut émettre au maximum environ $3\,800$ impulsions par seconde, assez pour obtenir des images en temps réel.

  > **6. Démarche.** On se demande ce qui se passerait sans gel.

  Sans gel, une fine couche d’air séparerait la sonde de la peau et renverrait presque tous les ultrasons : très peu pénétreraient dans le corps. Le gel chasse l’air et assure le passage des ultrasons entre la sonde et la peau.

  > **7. Démarche.** La fréquence est imposée par la sonde ; la célérité, par le milieu.

  La fréquence resterait $3,5$ MHz ; la longueur d’onde vaudrait $\lambda = \dfrac{340}{3,5 \times 10^{6}} \approx 9,7 \times 10^{-5}$ m, soit environ $0,1$ mm.

  **À retenir.** Un écho permet de mesurer une distance : $d = \dfrac{v\,\tau}{2}$. La longueur d’onde $\lambda = \dfrac{v}{f}$ limite la taille des détails observables : plus la fréquence est élevée, plus l’image est fine.
---
