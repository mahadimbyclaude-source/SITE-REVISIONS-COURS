---
titre: La plongée sous-marine
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - fluides-au-repos
ordre: 1

enonce: |
  Une plongeuse descend à $30$ m de profondeur en mer. Elle respire l’air d’une bouteille de $12$ L, gonflée à $200$ bar ; un détendeur lui fournit cet air à la pression de l’eau qui l’entoure.

  Données : pression atmosphérique $P_\text{atm} = 1,0 \times 10^{5}$ Pa $= 1,0$ bar ; masse volumique de l’eau de mer $\rho = 1,03 \times 10^{3}$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹. On considère que la température de l’air reste constante.

  **Partie A. La pression en profondeur**

  1. Calculer la pression de l’eau à $30$ m de profondeur, en pascals puis en bars.
  2. La vitre de son masque a une aire de $150$ cm². Calculer la valeur de la force pressante exercée par l’eau sur cette vitre. Pourquoi la vitre ne se brise-t-elle pas ?

  **Partie B. L’autonomie**

  Par sécurité, la plongeuse doit remonter lorsque la pression dans la bouteille descend à $50$ bar. Elle consomme $20$ L d’air par minute, ce volume étant mesuré à la pression où elle respire.

  3. Quel volume occuperait tout l’air de la bouteille à la pression de $4,0$ bar (pression à $30$ m) ?
  4. Quel volume, mesuré à $4,0$ bar, reste dans la bouteille lorsque sa pression vaut $50$ bar ? En déduire le volume d’air utilisable à $30$ m.
  5. Calculer l’autonomie de la plongeuse à $30$ m. Que deviendrait-elle à $10$ m de profondeur, où la pression vaut environ $2,0$ bar ? Expliquer pourquoi les plongées profondes sont plus courtes.

  **Partie C. La remontée**

  6. À $30$ m, la plongeuse expire une bulle de $0,50$ L. Quel est le volume de cette bulle en arrivant à la surface ?
  7. Pourquoi la plongeuse doit-elle expirer pendant toute sa remontée ?

indices:
  - |
    $P = P_\text{atm} + \rho\,g\,h$ et $F = P\,S$ avec $S$ en m².
  - |
    Loi de Mariotte : $P_1\,V_1 = P_2\,V_2$ pour une même quantité d’air.
  - |
    L’air utilisable est la différence entre tout l’air de la bouteille et celui qui doit y rester.

correction: |
  > **1. Démarche.** On applique la loi de la statique des fluides entre la surface et la plongeuse.

  $$
  P = P_\text{atm} + \rho\,g\,h = 1,0 \times 10^{5} + 1,03 \times 10^{3} \times 9,81 \times 30 \approx 4,0 \times 10^{5}\ \text{Pa, soit } 4,0\ \text{bar}
  $$

  > **2. Démarche.** On convertit l’aire en m², puis on applique $F = P\,S$ ; on regarde ensuite ce qui presse l’autre face de la vitre.

  $S = 150 \times 10^{-4} = 1,5 \times 10^{-2}$ m², donc $F = 4,0 \times 10^{5} \times 1,5 \times 10^{-2} \approx 6,0 \times 10^{3}$ N.

  L’air contenu dans le masque est à la même pression que l’eau (la plongeuse y souffle par le nez) : il exerce sur la face intérieure une force pressante de même valeur, en sens opposé. Les deux forces se compensent.

  > **3. Démarche.** On applique la loi de Mariotte à tout l’air de la bouteille, de $200$ bar à $4,0$ bar.

  $$
  V = \frac{200 \times 12}{4,0} = 600\ \text{L}
  $$

  > **4. Démarche.** Même loi pour l’air qui reste dans la bouteille à $50$ bar, puis différence.

  L’air restant occuperait $\dfrac{50 \times 12}{4,0} = 150$ L à $4,0$ bar. Le volume utilisable vaut donc $600 - 150 = 450$ L.

  > **5. Démarche.** On divise le volume utilisable par la consommation, puis on refait le calcul à $2,0$ bar.

  À $30$ m : $\dfrac{450}{20} \approx 22$ minutes.

  À $10$ m : le volume utilisable vaut $\dfrac{(200 - 50) \times 12}{2,0} = 900$ L, soit une autonomie de $45$ minutes.

  Plus la plongeuse est profonde, plus l’air qu’elle respire est comprimé : chaque inspiration de $20$ L à $4,0$ bar consomme deux fois plus d’air qu’à $2,0$ bar. La bouteille se vide plus vite.

  > **6. Démarche.** On applique la loi de Mariotte à la bulle, de $4,0$ bar à $1,0$ bar.

  $$
  V_2 = \frac{4,0 \times 0,50}{1,0} = 2,0\ \text{L}
  $$

  Le volume de la bulle est multiplié par $4$.

  > **7. Démarche.** On applique le même raisonnement à l’air contenu dans les poumons.

  En remontant, la pression diminue et l’air des poumons se dilate. S’il ne s’échappe pas, il distend les poumons au-delà de leur capacité et peut les déchirer (surpression pulmonaire). En expirant, la plongeuse laisse l’excès d’air s’échapper.

  **À retenir.** La pression de l’eau augmente d’environ $1$ bar tous les $10$ m ; la loi de Mariotte relie alors volume et pression de l’air respiré. Elle explique à la fois l’autonomie réduite en profondeur et le danger d’une remontée sans expirer.
---
