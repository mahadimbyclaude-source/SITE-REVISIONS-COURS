---
titre: La mise au point d’un appareil photo
type: application
notion: Relation de conjugaison
difficulte: Moyen
ordre: 10

enonce: |
  L’objectif d’un appareil photo est modélisé par une lentille convergente de distance focale $f' = 50$ mm. Le capteur joue le rôle d’écran.

  1. Pour photographier un paysage lointain, à quelle distance de l’objectif faut-il placer le capteur ?
  2. On photographie maintenant une personne située à $2,0$ m de l’objectif. Calculer la distance objectif-capteur nécessaire. De combien faut-il déplacer l’objectif par rapport à la question 1 ?
  3. Même question pour une fleur située à $50$ cm.
  4. Une personne de $1,80$ m se tient à $5,0$ m de l’objectif. Calculer la hauteur de son image sur le capteur. Tient-elle sur un capteur de $24$ mm de haut ?

indices:
  - |
    Un objet lointain donne une image au foyer image. Pour un objet proche, $\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$, avec toutes les longueurs dans la même unité (par exemple en millimètres).
  - |
    Pour la question 4, calcule $\overline{OA'}$ avec $\overline{OA} = -5\,000$ mm, puis $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$ et $\overline{A'B'} = \gamma\,\overline{AB}$.

correction: |
  > **1. Démarche.** Les rayons venant d’un point très lointain arrivent parallèles : ils convergent au foyer image.

  Le capteur doit être au foyer image, à $50$ mm de l’objectif.

  > **2. Démarche.** On calcule $\overline{OA'}$ avec $\overline{OA} = -2\,000$ mm, puis on compare à $50$ mm.

  $$
  \frac{1}{\overline{OA'}} = \frac{1}{50} - \frac{1}{2\,000} = \frac{40 - 1}{2\,000} = \frac{39}{2\,000}, \qquad \overline{OA'} = \frac{2\,000}{39} \approx 51,3\ \text{mm}.
  $$

  Il faut éloigner l’objectif du capteur d’environ $1,3$ mm.

  > **3. Démarche.** Même calcul avec $\overline{OA} = -500$ mm.

  $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50} - \dfrac{1}{500} = \dfrac{9}{500}$, donc $\overline{OA'} \approx 55,6$ mm : il faut éloigner l’objectif de $5,6$ mm. Plus l’objet est proche, plus le réglage est important.

  > **4. Démarche.** Position de l’image, grandissement, puis taille ; on compare à la hauteur du capteur.

  $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50} - \dfrac{1}{5\,000} = \dfrac{99}{5\,000}$, donc $\overline{OA'} \approx 50,5$ mm. Puis $\gamma = \dfrac{50,5}{-5\,000} \approx -0,0101$, et $\overline{A'B'} \approx -0,0101 \times 1\,800 \approx -18$ mm.

  L’image mesure environ $18$ mm (renversée) : elle tient sur le capteur de $24$ mm.

  **À retenir.** Dans un appareil photo, la mise au point consiste à régler la distance objectif-capteur $\overline{OA'}$ : elle vaut $f'$ pour un objet lointain et augmente quand l’objet se rapproche.
---
