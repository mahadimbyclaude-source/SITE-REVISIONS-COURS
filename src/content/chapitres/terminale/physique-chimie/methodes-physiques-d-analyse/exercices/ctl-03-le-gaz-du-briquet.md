---
titre: Le gaz du briquet
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - methodes-physiques-d-analyse
  - Synthèse et combustions (Première)
ordre: 3

enonce: |
  On cherche à identifier le gaz d’un briquet, qui peut être du propane $\mathrm{C_3H_8}$ ou du butane $\mathrm{C_4H_{10}}$.

  **Partie A. La masse molaire**

  On pèse le briquet, puis on recueille sous l’eau $100$ mL de gaz dans une éprouvette, à $20$ °C et sous $1,013 \times 10^{5}$ Pa. Le briquet a perdu $0,236$ g.

  1. Calculer la quantité de gaz recueillie ($R = 8,314$ J·mol⁻¹·K⁻¹).
  2. En déduire la masse molaire du gaz et l’identifier ($M(\mathrm{C}) = 12,0$ g·mol⁻¹, $M(\mathrm{H}) = 1,0$ g·mol⁻¹).
  3. Le gaz recueilli sous l’eau contient un peu de vapeur d’eau. Dans quel sens cela fausse-t-il le résultat ?

  **Partie B. La combustion**

  4. Écrire l’équation de la combustion complète du gaz identifié.
  5. Calculer le volume de dioxyde de carbone produit par la combustion de $0,236$ g de ce gaz, dans les mêmes conditions de température et de pression.

  **Partie C. La pression dans le briquet**

  6. Dans le briquet, le gaz est liquide. Un élève calcule la pression qu’exercerait $5,0$ g de butane gazeux dans le réservoir de $8,0$ mL à $20$ °C. Faire ce calcul et commenter.

indices:
  - |
    $n = \dfrac{p\,V}{R\,T}$, puis $M = \dfrac{m}{n}$.
  - |
    Combustion complète : il se forme $\mathrm{CO_2}$ et $\mathrm{H_2O}$. À $p$ et $T$ fixées, le volume d’un gaz est proportionnel à sa quantité de matière.

correction: |
  > **1. Démarche.** $n = \dfrac{p\,V}{R\,T}$ avec $V = 1,00 \times 10^{-4}$ m³ et $T = 293$ K.

  $n = \dfrac{1,013 \times 10^{5} \times 1,00 \times 10^{-4}}{8,314 \times 293} \approx 4,16 \times 10^{-3}$ mol.

  > **2. Démarche.** $M = \dfrac{m}{n}$, à comparer à $M(\mathrm{C_3H_8}) = 44$ et $M(\mathrm{C_4H_{10}}) = 58$ g·mol⁻¹.

  $M = \dfrac{0,236}{4,16 \times 10^{-3}} \approx 57$ g·mol⁻¹ : c’est du butane.

  > **3. Démarche.** Une partie des $100$ mL est de la vapeur d’eau.

  La quantité de gaz du briquet est un peu inférieure à $n$ : la vraie masse molaire est un peu plus grande que $57$ g·mol⁻¹, ce qui rapproche encore du butane.

  > **4. Démarche.** On équilibre $\mathrm{C}$, puis $\mathrm{H}$, puis $\mathrm{O}$.

  $\mathrm{2\,C_4H_{10} + 13\,O_2 \longrightarrow 8\,CO_2 + 10\,H_2O}$.

  > **5. Démarche.** $n(\mathrm{CO_2}) = 4\,n(\mathrm{C_4H_{10}})$, avec $n(\mathrm{C_4H_{10}}) = \dfrac{0,236}{58,0} \approx 4,07 \times 10^{-3}$ mol.

  $n(\mathrm{CO_2}) \approx 1,63 \times 10^{-2}$ mol, et $V = \dfrac{n\,R\,T}{p} \approx 3,9 \times 10^{-4}$ m³ $= 0,39$ L, soit quatre fois le volume de butane.

  > **6. Démarche.** $p = \dfrac{n\,R\,T}{V}$ avec $n = \dfrac{5,0}{58,0} \approx 8,6 \times 10^{-2}$ mol et $V = 8,0 \times 10^{-6}$ m³.

  $p \approx 2,6 \times 10^{7}$ Pa, soit environ $260$ bar ! En réalité, le butane se liquéfie bien avant, vers $2$ bar à $20$ °C : le modèle du gaz parfait ne s’applique pas à un gaz si comprimé, qui n’est plus un gaz.

  **À retenir.** L’équation d’état du gaz parfait permet de déterminer une masse molaire, donc d’identifier un gaz ; elle n’est valable qu’à faible pression.
---
