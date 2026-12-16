---
titre: Deux colorants dans un même sirop
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - dosages
  - quantite-de-matiere
  - Systèmes d’équations (Seconde)
ordre: 2
enonce: |
  Un sirop vert contient deux colorants : la tartrazine (E102, jaune) et le bleu brillant (E133, bleu). Leurs spectres se chevauchent : à $427$ nm, les deux colorants absorbent. On ne peut donc pas doser chacun d’eux par un simple étalonnage à une seule longueur d’onde.

  On dilue le sirop $20$ fois, puis on mesure l’absorbance de la solution diluée à deux longueurs d’onde : $A_{427} = 0,62$ et $A_{630} = 0,85$.

  Données :
  - coefficients $k$ de la loi de Beer-Lambert $A = k \times C$ (en L·mol⁻¹, pour la cuve utilisée) :

  | Colorant | $k$ à $427$ nm | $k$ à $630$ nm |
  | --- | --- | --- |
  | Tartrazine | $2,7 \times 10^{4}$ | $0$ |
  | Bleu brillant | $3,0 \times 10^{3}$ | $1,0 \times 10^{5}$ |

  - quand plusieurs espèces colorées sont présentes, leurs absorbances **s’additionnent** à chaque longueur d’onde ;
  - $M(\text{tartrazine}) = 534,4$ g·mol⁻¹ ; $M(\text{bleu brillant}) = 792,8$ g·mol⁻¹ ;
  - doses journalières admissibles (DJA) : tartrazine $7,5$ mg par kg de masse corporelle ; bleu brillant $6$ mg par kg.

  **Partie A. Pourquoi deux longueurs d’onde ?**

  1. Expliquer pourquoi la mesure à $630$ nm permet de doser directement le bleu brillant, mais pas la tartrazine.
  2. On note $C_1$ et $C_2$ les concentrations en tartrazine et en bleu brillant dans la solution diluée. Écrire les deux équations reliant $A_{427}$ et $A_{630}$ à $C_1$ et $C_2$.

  **Partie B. Les concentrations**

  3. Résoudre ce système et calculer $C_1$ et $C_2$.
  4. Un élève a calculé la concentration en tartrazine en écrivant simplement $C_1 = \dfrac{A_{427}}{2,7 \times 10^{4}}$. Calculer l’erreur relative commise.
  5. En déduire les concentrations en masse des deux colorants dans le sirop pur.

  **Partie C. Les doses journalières admissibles**

  6. Quel volume de sirop pur un enfant de $30$ kg peut-il consommer par jour sans dépasser la DJA de chacun des colorants ? Lequel des deux limite la consommation ?
  7. Le sirop se boit dilué : $1$ volume de sirop pour $7$ volumes d’eau. Combien de verres de $25$ cL l’enfant peut-il boire par jour ? Commenter.
indices:
  - |
    Piste générale : à $630$ nm, seule une espèce absorbe ; on commence par elle. À $427$ nm, $A_{427} = k_1 \times C_1 + k_2 \times C_2$. Pour revenir au sirop, on multiplie par le facteur de dilution.
  - |
    Plus précis : $C_2 = \dfrac{0,85}{1,0 \times 10^{5}} = 8,5 \times 10^{-6}$ mol·L⁻¹, puis $C_1 = \dfrac{0,62 - 3,0 \times 10^{3} \times C_2}{2,7 \times 10^{4}}$. Dans le sirop, $C_m = 20 \times C \times M$.
correction: |
  > **1. Démarche.** On regarde quelles espèces absorbent à $630$ nm.

  À $630$ nm, la tartrazine n’absorbe pas ($k = 0$) : toute l’absorbance est due au bleu brillant, que l’on peut doser comme s’il était seul. En revanche, cette mesure ne donne aucune information sur la tartrazine : il faut une seconde longueur d’onde où elle absorbe.

  > **2. Démarche.** On applique la loi de Beer-Lambert à chaque espèce et on additionne les absorbances.

  $$
  \begin{cases} A_{427} = 2,7 \times 10^{4}\,C_1 + 3,0 \times 10^{3}\,C_2 \\ A_{630} = 1,0 \times 10^{5}\,C_2 \end{cases}
  $$

  > **3. Démarche.** La seconde équation donne $C_2$ ; on le reporte dans la première.

  $$
  C_2 = \frac{0,85}{1,0 \times 10^{5}} = 8,5 \times 10^{-6}\ \text{mol·L}^{-1}.
  $$

  $$
  C_1 = \frac{0,62 - 3,0 \times 10^{3} \times 8,5 \times 10^{-6}}{2,7 \times 10^{4}} = \frac{0,62 - 0,0255}{2,7 \times 10^{4}} \approx 2,2 \times 10^{-5}\ \text{mol·L}^{-1}.
  $$

  > **4. Démarche.** On calcule la valeur fausse et on la compare à la bonne : erreur relative $= \dfrac{\text{valeur fausse} - \text{valeur juste}}{\text{valeur juste}}$.

  $C_1' = \dfrac{0,62}{2,7 \times 10^{4}} \approx 2,30 \times 10^{-5}$ mol·L⁻¹ au lieu de $2,20 \times 10^{-5}$ mol·L⁻¹, soit une erreur relative d’environ $\dfrac{2,30 - 2,20}{2,20} \approx 4$ % (par excès). L’élève a attribué à la tartrazine l’absorbance du bleu brillant à $427$ nm.

  > **5. Démarche.** On multiplie par le facteur de dilution pour revenir au sirop, puis par la masse molaire.

  - Tartrazine : $C_\text{sirop} = 20 \times 2,20 \times 10^{-5} \approx 4,4 \times 10^{-4}$ mol·L⁻¹, soit $C_m \approx 4,40 \times 10^{-4} \times 534,4 \approx 0,24$ g·L⁻¹.
  - Bleu brillant : $C_\text{sirop} = 20 \times 8,5 \times 10^{-6} = 1,7 \times 10^{-4}$ mol·L⁻¹, soit $C_m = 1,7 \times 10^{-4} \times 792,8 \approx 0,135$ g·L⁻¹.

  > **6. Démarche.** On calcule la masse maximale de chaque colorant pour $30$ kg, puis le volume de sirop qui la contient : $V = \dfrac{m}{C_m}$.

  - Tartrazine : $m_\text{max} = 7,5 \times 30 = 225$ mg, donc $V = \dfrac{0,225}{0,235} \approx 0,96$ L.
  - Bleu brillant : $m_\text{max} = 6 \times 30 = 180$ mg, donc $V = \dfrac{0,180}{0,135} \approx 1,3$ L.

  C’est la tartrazine qui limite : l’enfant ne doit pas boire plus d’environ $0,96$ L de sirop pur par jour.

  > **7. Démarche.** $1$ volume de sirop pour $7$ volumes d’eau fait $8$ volumes de boisson : un verre de $25$ cL contient $\dfrac{25}{8}$ cL de sirop.

  Un verre contient $\dfrac{0,25}{8} \approx 0,031$ L de sirop. Le nombre de verres permis est $\dfrac{0,96}{0,031} \approx 31$ verres, soit près de $8$ litres de boisson. La limite ne sera jamais atteinte en pratique : la DJA est une dose que l’on peut consommer chaque jour toute sa vie sans risque, avec une large marge de sécurité.

  **À retenir.** Les absorbances de plusieurs espèces s’additionnent. Pour doser deux espèces dont les spectres se chevauchent, on mesure l’absorbance à deux longueurs d’onde et on résout un système de deux équations ; si l’une des espèces n’absorbe pas à une longueur d’onde, on commence par celle-là.
---
