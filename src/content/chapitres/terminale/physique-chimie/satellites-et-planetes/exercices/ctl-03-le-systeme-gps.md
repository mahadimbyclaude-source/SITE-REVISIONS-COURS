---
titre: Le système GPS
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - satellites-et-planetes
  - Ondes et lumière (Première)
ordre: 3

enonce: |
  Le système GPS utilise une trentaine de satellites sur des orbites circulaires à $20\,200$ km d’altitude. Chaque satellite émet des signaux datés par une horloge atomique ; un récepteur calcule sa distance au satellite à partir de la durée de propagation. Données : $G = 6,67 \times 10^{-11}$ SI ; $M_T = 5,97 \times 10^{24}$ kg ; $R_T = 6\,370$ km ; $c = 3,00 \times 10^{8}$ m·s⁻¹.

  **Partie A. L’orbite**

  1. Calculer la vitesse et la période d’un satellite GPS. Comparer à la durée d’un jour sidéral ($23$ h $56$ min).
  2. Ces satellites sont-ils géostationnaires ? Justifier de deux façons.
  3. Calculer l’accélération d’un satellite GPS.

  **Partie B. La mesure de distance**

  4. Calculer la durée de propagation du signal entre un satellite à la verticale du récepteur et le récepteur.
  5. Une erreur de $1$ µs sur cette durée entraîne quelle erreur sur la distance ? Pourquoi faut-il des horloges très précises ?
  6. Le récepteur doit capter au moins quatre satellites. Pourquoi plus d’un ? (Réponse qualitative.)

indices:
  - |
    $r = R_T + h = 2,66 \times 10^{7}$ m.
  - |
    Distance $= c \times \Delta t$.

correction: |
  > **1. Démarche.** $v = \sqrt{\dfrac{G\,M_T}{r}}$ ; $T = \dfrac{2\pi r}{v}$.

  $v \approx 3,9$ km·s⁻¹ ; $T \approx 4,31 \times 10^{4}$ s $\approx 12,0$ h, la moitié d’un jour sidéral.

  > **2. Démarche.** Conditions du géostationnaire.

  Non : leur période n’est pas celle de la rotation de la Terre, et leur altitude n’est pas $35\,800$ km (leurs orbites sont d’ailleurs inclinées sur l’équateur).

  > **3. Démarche.** $a = \dfrac{G\,M_T}{r^2}$.

  $a \approx 0,56$ m·s⁻².

  > **4. Démarche.** $\Delta t = \dfrac{h}{c}$.

  $\Delta t = \dfrac{2,02 \times 10^{7}}{3,00 \times 10^{8}} \approx 67$ ms.

  > **5. Démarche.** $d = c\,\Delta t$.

  $3,00 \times 10^{8} \times 10^{-6} = 300$ m. Pour une précision de quelques mètres, il faut mesurer les durées à quelques nanosecondes près : seules des horloges atomiques le permettent.

  > **6. Démarche.** Ce que donne une distance.

  Une distance à un satellite place le récepteur sur une sphère ; il faut plusieurs sphères pour déterminer un point (trois coordonnées), et un satellite de plus pour corriger l’horloge du récepteur.

  **À retenir.** Les grandeurs d’une orbite circulaire ne dépendent que de son rayon ; la précision du GPS repose sur la mesure de durées de propagation.
---
