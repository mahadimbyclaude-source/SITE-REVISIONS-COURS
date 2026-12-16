---
titre: La conductivité d’une eau minérale
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - methodes-physiques-d-analyse
ordre: 2

enonce: |
  L’étiquette d’une eau minérale donne sa composition en ions (en mg·L⁻¹) :

  | Ion | $\mathrm{Ca^{2+}}$ | $\mathrm{Mg^{2+}}$ | $\mathrm{Na^+}$ | $\mathrm{K^+}$ | $\mathrm{HCO_3^-}$ | $\mathrm{SO_4^{2-}}$ | $\mathrm{Cl^-}$ | $\mathrm{NO_3^-}$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | Concentration | $80$ | $26$ | $6,5$ | $1,0$ | $360$ | $14$ | $10$ | $3,8$ |
  | $M$ (g·mol⁻¹) | $40,1$ | $24,3$ | $23,0$ | $39,1$ | $61,0$ | $96,1$ | $35,5$ | $62,0$ |
  | $\lambda$ (mS·m²·mol⁻¹) | $11,9$ | $10,6$ | $5,01$ | $7,35$ | $4,45$ | $16,0$ | $7,63$ | $7,14$ |

  **Partie A. La composition**

  1. Calculer la concentration en quantité de matière de chaque ion, en mmol·L⁻¹.
  2. Une solution est électriquement neutre. Vérifier que l’étiquette respecte cette règle : comparer la quantité de charges positives et négatives par litre.

  **Partie B. La conductivité**

  3. Calculer la conductivité de l’eau à l’aide de la loi de Kohlrausch. Quels ions contribuent le plus ?
  4. On mesure $\sigma = 0,66$ mS·cm⁻¹. Convertir en mS·m⁻¹ et comparer.

  **Partie C. Un contrôle rapide**

  5. Une eau de source voisine a une conductivité deux fois plus faible. Que peut-on en déduire ? Pourquoi la conductivité est-elle utilisée pour surveiller en continu la qualité des eaux ?

indices:
  - |
    $c$ (mmol·L⁻¹) $= \dfrac{c_m \text{ (mg·L}^{-1})}{M}$ ; $1$ mmol·L⁻¹ $= 1$ mol·m⁻³. Un ion $\mathrm{Ca^{2+}}$ porte deux charges.
  - |
    $1$ mS·cm⁻¹ $= 100$ mS·m⁻¹.

correction: |
  > **1. Démarche.** $c = \dfrac{c_m}{M}$.

  $\mathrm{Ca^{2+}}$ : $2,00$ ; $\mathrm{Mg^{2+}}$ : $1,07$ ; $\mathrm{Na^+}$ : $0,28$ ; $\mathrm{K^+}$ : $0,026$ ; $\mathrm{HCO_3^-}$ : $5,90$ ; $\mathrm{SO_4^{2-}}$ : $0,146$ ; $\mathrm{Cl^-}$ : $0,28$ ; $\mathrm{NO_3^-}$ : $0,061$ (en mmol·L⁻¹).

  > **2. Démarche.** On compte les charges, en tenant compte de la charge de chaque ion.

  Positives : $2 \times 2,00 + 2 \times 1,07 + 0,28 + 0,026 \approx 6,44$ mmol·L⁻¹. Négatives : $5,90 + 2 \times 0,146 + 0,28 + 0,061 \approx 6,54$ mmol·L⁻¹. L’écart est de $1,5$ % environ : l’étiquette est cohérente (aux arrondis et aux ions minoritaires près).

  > **3. Démarche.** $\sigma = \sum \lambda_i [X_i]$, avec $[X_i]$ en mol·m⁻³.

  Contributions (mS·m⁻¹) : $23,7$ ; $11,3$ ; $1,4$ ; $0,2$ ; $26,3$ ; $2,3$ ; $2,2$ ; $0,4$, soit $\sigma \approx 68$ mS·m⁻¹. Les ions hydrogénocarbonate et calcium apportent à eux deux plus de $70$ % de la conductivité.

  > **4. Démarche.** $0,66$ mS·cm⁻¹ $= 66$ mS·m⁻¹.

  L’écart avec la valeur calculée est d’environ $3$ % : la loi de Kohlrausch, appliquée à une eau peu minéralisée, rend bien compte de la mesure.

  > **5. Démarche.** $\sigma$ est d’autant plus grande que l’eau contient d’ions.

  L’eau voisine est environ deux fois moins minéralisée. La conductivité se mesure instantanément, en continu, avec une simple sonde : toute variation brutale signale une pollution ou un changement de l’origine de l’eau, que l’on analyse ensuite plus précisément.

  **À retenir.** La loi de Kohlrausch additionne les contributions de tous les ions ; la conductivité donne une mesure globale de la minéralisation d’une eau.
---
