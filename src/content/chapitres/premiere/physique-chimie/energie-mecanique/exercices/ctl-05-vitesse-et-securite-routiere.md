---
titre: Vitesse et sécurité routière
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - energie-mecanique
  - mouvement-et-forces
ordre: 5

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹.

  Une voiture de $1\,200$ kg roule en ligne droite sur une route horizontale et sèche. Face à un obstacle, le conducteur met $1,0$ s à réagir (temps de réaction), puis freine : la route exerce alors une force de frottement constante de $8,4 \times 10^{3}$ N, opposée au mouvement.

  1. Calculer l’énergie cinétique de la voiture à $50$ km·h⁻¹, $80$ km·h⁻¹ et $130$ km·h⁻¹.
  2. Pendant le temps de réaction, la voiture garde sa vitesse. Quel principe justifie ce mouvement ? Calculer la distance de réaction pour chacune des trois vitesses.
  3. À l’aide du théorème de l’énergie cinétique, calculer la distance de freinage pour chacune des trois vitesses.
  4. En déduire la distance d’arrêt totale. Présenter les résultats dans un tableau.
  5. Un choc à une vitesse $v$ libère la même énergie qu’une chute d’une hauteur $h$ telle que $m\,g\,h = \dfrac{1}{2}\,m\,v^2$. Calculer cette hauteur pour les trois vitesses.
  6. Un piéton surgit $30$ m devant la voiture. La voiture peut-elle s’arrêter à temps si elle roule à $50$ km·h⁻¹ ? Si elle roule à $80$ km·h⁻¹, à quelle vitesse heurte-t-elle le piéton ?

indices:
  - |
    Distance de réaction : mouvement rectiligne uniforme, $d_\mathrm{r} = v \times t_\mathrm{r}$, avec $v$ en m·s⁻¹.
  - |
    Distance de freinage : $0 - E_\mathrm{c} = -f \times d_\mathrm{f}$, donc $d_\mathrm{f} = \dfrac{E_\mathrm{c}}{f}$.
  - |
    Question 6 à $80$ km·h⁻¹ : il ne reste que $30 - d_\mathrm{r}$ mètres pour freiner ; le théorème de l’énergie cinétique sur cette distance donne l’énergie cinétique au moment du choc.

correction: |
  > **Démarche générale.** La distance d’arrêt se décompose en deux phases : la réaction (mouvement uniforme, principe d’inertie) et le freinage (théorème de l’énergie cinétique). L’énergie cinétique, proportionnelle au carré de la vitesse, gouverne la gravité des chocs.

  > **1. Démarche.** On convertit les vitesses en m·s⁻¹, puis $E_\mathrm{c} = \dfrac{1}{2}\,m\,v^2$.

  - $50$ km·h⁻¹ $= 13,9$ m·s⁻¹ : $E_\mathrm{c} = \dfrac{1}{2} \times 1\,200 \times 13,9^2 \approx 1,16 \times 10^{5}$ J ;
  - $80$ km·h⁻¹ $= 22,2$ m·s⁻¹ : $E_\mathrm{c} \approx 2,96 \times 10^{5}$ J ;
  - $130$ km·h⁻¹ $= 36,1$ m·s⁻¹ : $E_\mathrm{c} \approx 7,82 \times 10^{5}$ J.

  > **2. Démarche.** Avant le freinage, les forces se compensent : d’après le principe d’inertie, le mouvement est rectiligne uniforme.

  $d_\mathrm{r} = v \times 1,0$ : $13,9$ m, $22,2$ m et $36,1$ m.

  > **3. Démarche.** Le poids et la réaction ne travaillent pas ; seule la force de frottement travaille : $d_\mathrm{f} = \dfrac{E_\mathrm{c}}{f}$.

  - $50$ km·h⁻¹ : $d_\mathrm{f} = \dfrac{1,16 \times 10^{5}}{8,4 \times 10^{3}} \approx 13,8$ m ;
  - $80$ km·h⁻¹ : $d_\mathrm{f} \approx 35,3$ m ;
  - $130$ km·h⁻¹ : $d_\mathrm{f} \approx 93,1$ m.

  > **4. Démarche.** On additionne distance de réaction et distance de freinage.

  <div class="tableau-defilant">

  | Vitesse (km·h⁻¹) | $50$ | $80$ | $130$ |
  | --- | --- | --- | --- |
  | Réaction (m) | $13,9$ | $22,2$ | $36,1$ |
  | Freinage (m) | $13,8$ | $35,3$ | $93,1$ |
  | Arrêt total (m) | $27,7$ | $57,5$ | $129$ |

  </div>

  La distance de réaction est proportionnelle à la vitesse, la distance de freinage à son carré : à haute vitesse, c’est le freinage qui domine.

  > **5. Démarche.** On isole $h = \dfrac{v^2}{2\,g}$.

  - $50$ km·h⁻¹ : $h = \dfrac{13,9^2}{2 \times 9,81} \approx 9,8$ m, soit une chute du troisième étage ;
  - $80$ km·h⁻¹ : $h \approx 25$ m ;
  - $130$ km·h⁻¹ : $h \approx 66$ m.

  > **6. Démarche.** À $50$ km·h⁻¹, on compare la distance d’arrêt à $30$ m ; à $80$ km·h⁻¹, on applique le théorème de l’énergie cinétique sur la distance de freinage disponible.

  À $50$ km·h⁻¹, la distance d’arrêt ($27,7$ m) est inférieure à $30$ m : la voiture s’arrête à temps, de justesse.

  À $80$ km·h⁻¹, il ne reste que $30 - 22,2 = 7,8$ m pour freiner :

  $$
  E_\mathrm{c}(\text{choc}) = 2,96 \times 10^{5} - 8,4 \times 10^{3} \times 7,8 \approx 2,31 \times 10^{5}\ \text{J}
  $$

  $$
  v = \sqrt{\frac{2 \times 2,31 \times 10^{5}}{1\,200}} \approx 19,6\ \text{m·s}^{-1}, \quad \text{soit environ } 71\ \text{km·h}^{-1}
  $$

  La voiture n’a presque pas ralenti au moment du choc.

  **À retenir.** Distance d’arrêt $=$ distance de réaction ($v \times t_\mathrm{r}$) $+$ distance de freinage ($\dfrac{E_\mathrm{c}}{f}$, proportionnelle à $v^2$). Une petite hausse de vitesse augmente fortement l’énergie cinétique, donc la distance de freinage et la violence d’un choc.
---
