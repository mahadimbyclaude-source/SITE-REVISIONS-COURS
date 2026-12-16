---
titre: Le freinage d’une voiture
type: application
notion: Énergie cinétique
difficulte: Moyen
ordre: 4

enonce: |
  Une voiture de $1\,000$ kg roulant à $90$ km/h freine et s’arrête sur $50$ m, avec une décélération supposée constante.

  1. Calculer son énergie cinétique initiale.
  2. Avec le théorème de l’énergie cinétique, calculer la force de freinage.
  3. Retrouver ce résultat avec le principe fondamental de la dynamique.
  4. Que devient l’énergie cinétique ? Quelle distance faudrait-il pour s’arrêter depuis $130$ km/h, avec la même force de freinage ?

indices:
  - |
    $90$ km/h $= 25$ m·s⁻¹. Le travail de la force de freinage vaut $-F\,d$.
  - |
    Avec la même force, la distance est proportionnelle à l’énergie cinétique, donc à $v^2$.

correction: |
  > **1. Démarche.** $E_c = \dfrac{1}{2}\,m\,v^2$.

  $E_c = \dfrac{1}{2} \times 1\,000 \times 25^2 = 312\,500$ J $\approx 313$ kJ.

  > **2. Démarche.** $\Delta E_c = W$, avec $\Delta E_c = 0 - E_c$ et $W = -F\,d$.

  $F = \dfrac{312\,500}{50} = 6\,250$ N.

  > **3. Démarche.** $a = -\dfrac{v^2}{2\,d}$, puis $F = m\,|a|$.

  $|a| = \dfrac{625}{100} = 6,25$ m·s⁻², donc $F = 1\,000 \times 6,25 = 6\,250$ N : même résultat.

  > **4. Démarche.** $d = \dfrac{E_c}{F}$ avec $v = 36,1$ m·s⁻¹.

  L’énergie cinétique est transformée en énergie thermique dans les freins (ou récupérée par une voiture électrique). $E_c = \dfrac{1}{2} \times 1\,000 \times 36,1^2 \approx 652$ kJ, donc $d = \dfrac{652\,000}{6\,250} \approx 104$ m : la distance double presque, car elle varie comme $v^2$.

  **À retenir.** Le théorème de l’énergie cinétique relie directement vitesse, force et distance : $\Delta E_c = \sum W$. La distance de freinage varie comme le carré de la vitesse.
---
