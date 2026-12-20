---
titre: Deux colorants dans une boisson
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - methodes-physiques-d-analyse
ordre: 4

enonce: |
  Une boisson verte contient deux colorants : la tartrazine E102 (jaune, $M_T = 534$ g·mol⁻¹) et le bleu patenté E131 ($M_B = 583$ g·mol⁻¹). On admet que, dans un mélange, **les absorbances s’additionnent** : à chaque longueur d’onde, $A = A_T + A_B$. On utilise une cuve de $1,0$ cm.

  Coefficients d’absorption molaire (L·mol⁻¹·cm⁻¹) :

  | | $430$ nm | $640$ nm |
  | --- | --- | --- |
  | tartrazine | $2,5 \times 10^{4}$ | négligeable |
  | bleu patenté | $4,0 \times 10^{3}$ | $1,0 \times 10^{5}$ |

  On mesure, pour la boisson : $A(430) = 0,57$ et $A(640) = 0,80$.

  **Partie A. Les couleurs**

  1. Expliquer pourquoi la tartrazine paraît jaune et le bleu patenté bleu. Pourquoi la boisson est-elle verte ?
  2. Pourquoi choisit-on ces deux longueurs d’onde ?

  **Partie B. Le dosage**

  3. Écrire les deux équations reliant $A(430)$ et $A(640)$ aux concentrations $C_T$ et $C_B$.
  4. Résoudre ce système : calculer $C_B$, puis $C_T$.
  5. Un élève mesure seulement $A(430)$ et en déduit $C_T$ comme si la tartrazine était seule. Quelle erreur relative commet-il ?
  6. Calculer les concentrations en masse des deux colorants, en mg·L⁻¹.

  **Partie C. La sécurité alimentaire**

  7. Les doses journalières admissibles (DJA) sont de $7,5$ mg par kilogramme de masse corporelle pour la tartrazine et $5$ mg·kg⁻¹ pour le bleu patenté. Un enfant de $30$ kg boit $50$ cL de cette boisson. Les DJA sont-elles respectées ? Quel volume de boisson faudrait-il pour atteindre la DJA de la tartrazine ?

indices:
  - |
    $A(\lambda) = \varepsilon_T(\lambda)\,\ell\,C_T + \varepsilon_B(\lambda)\,\ell\,C_B$. À $640$ nm, seul le bleu absorbe : on obtient directement $C_B$.
  - |
    Masse ingérée $= c_m \times V$ ; DJA totale $= 7,5 \times 30$ mg.

correction: |
  > **1. Démarche.** Couleur perçue et couleurs absorbées.

  La tartrazine absorbe dans le bleu-violet (vers $430$ nm) : elle paraît jaune. Le bleu patenté absorbe dans le rouge-orangé (vers $640$ nm) : il paraît bleu. La boisson absorbe à la fois le bleu-violet et le rouge : il ne reste surtout que le vert.

  > **2. Démarche.** On cherche des longueurs d’onde où les colorants se distinguent.

  Ce sont les maximums d’absorption des deux colorants : à $640$ nm, seul le bleu absorbe ; à $430$ nm, c’est surtout la tartrazine. Les mesures sont sensibles et le système se résout facilement.

  > **3. Démarche.** Additivité, avec $\ell = 1,0$ cm.

  Les deux mesures donnent un système d’inconnues $C_T$ et $C_B$ :

  $$
  \begin{cases} 2{,}5 \times 10^{4}\,C_T + 4{,}0 \times 10^{3}\,C_B = 0{,}57 \\ 1{,}0 \times 10^{5}\,C_B = 0{,}80 \end{cases}
  $$

  > **4. Démarche.** La seconde équation donne $C_B$ ; on remplace dans la première.

  $$
  \begin{cases} 2{,}5 \times 10^{4}\,C_T + 4{,}0 \times 10^{3}\,C_B = 0{,}57 \\ 1{,}0 \times 10^{5}\,C_B = 0{,}80 \end{cases}
  \iff
  \begin{cases} 2{,}5 \times 10^{4}\,C_T = 0{,}57 - 0{,}032 = 0{,}538 \\ C_B = 8{,}0 \times 10^{-6} \end{cases}
  $$

  Donc $C_B = 8,0 \times 10^{-6}$ mol·L⁻¹ et $C_T \approx 2,15 \times 10^{-5}$ mol·L⁻¹.

  > **5. Démarche.** $C_T' = \dfrac{0,57}{2,5 \times 10^{4}}$.

  $C_T' = 2,28 \times 10^{-5}$ mol·L⁻¹ : une surestimation d’environ $6$ %, due à l’absorption du bleu patenté à $430$ nm.

  > **6. Démarche.** $c_m = C \times M$.

  Tartrazine : $2,15 \times 10^{-5} \times 534 \approx 1,15 \times 10^{-2}$ g·L⁻¹ $\approx 11,5$ mg·L⁻¹. Bleu patenté : $8,0 \times 10^{-6} \times 583 \approx 4,7$ mg·L⁻¹.

  > **7. Démarche.** On compare les masses ingérées aux DJA ($225$ mg et $150$ mg pour $30$ kg).

  L’enfant ingère $5,8$ mg de tartrazine et $2,3$ mg de bleu patenté : bien en dessous des DJA. Pour atteindre $225$ mg de tartrazine, il faudrait boire $\dfrac{225}{11,5} \approx 20$ L par jour.

  **À retenir.** Pour un mélange, les absorbances s’additionnent : en mesurant à deux longueurs d’onde bien choisies, on dose deux espèces à la fois en résolvant un système de deux équations.
---
