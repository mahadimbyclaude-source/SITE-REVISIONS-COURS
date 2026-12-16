---
titre: Suivre une transformation par spectrophotométrie
type: application
notion: Vitesse volumique
difficulte: Moyen
ordre: 9

enonce: |
  On suit l’oxydation des ions iodure par les ions peroxodisulfate : $\mathrm{S_2O_8^{2-} + 2\,I^- \longrightarrow 2\,SO_4^{2-} + I_2}$. Seul le diiode est coloré ; dans les conditions de l’expérience, $A = 250 \times [\mathrm{I_2}]$ ($[\mathrm{I_2}]$ en mol·L⁻¹). Les ions iodure sont en excès ; $[\mathrm{S_2O_8^{2-}}]_0 = 5,0 \times 10^{-3}$ mol·L⁻¹.

  | $t$ (min) | $0$ | $2$ | $5$ | $10$ | $15$ | $20$ | $30$ | $40$ | $60$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $A$ | $0$ | $0,18$ | $0,41$ | $0,69$ | $0,87$ | $1,00$ | $1,14$ | $1,20$ | $1,24$ |

  1. Calculer la concentration finale en diiode attendue, puis l’absorbance finale. Comparer au tableau.
  2. Exprimer $[\mathrm{I_2}]$ en fonction de $A$, puis calculer $[\mathrm{I_2}]$ à $t = 10$ min.
  3. Estimer le temps de demi-réaction.
  4. Pourquoi cette méthode de suivi est-elle bien adaptée ?

indices:
  - |
    Les ions peroxodisulfate sont limitants : $[\mathrm{I_2}]_\text{final} = [\mathrm{S_2O_8^{2-}}]_0$.
  - |
    À $t_{\frac{1}{2}}$, $A = \dfrac{A_\text{final}}{2}$.

correction: |
  > **1. Démarche.** Un $\mathrm{I_2}$ par $\mathrm{S_2O_8^{2-}}$.

  $[\mathrm{I_2}]_\text{final} = 5,0 \times 10^{-3}$ mol·L⁻¹ et $A_\text{final} = 250 \times 5,0 \times 10^{-3} = 1,25$ : le tableau tend bien vers cette valeur.

  > **2. Démarche.** $[\mathrm{I_2}] = \dfrac{A}{250}$.

  $[\mathrm{I_2}](10) = \dfrac{0,69}{250} \approx 2,8 \times 10^{-3}$ mol·L⁻¹.

  > **3. Démarche.** On cherche $A = 0,625$.

  Entre $5$ et $10$ min, plus près de $10$ : $t_{\frac{1}{2}} \approx 8,5$ min.

  > **4. Démarche.** On compare aux autres méthodes.

  La mesure est continue, rapide et ne perturbe pas le système (pas de prélèvement ni de trempe) : l’absorbance renseigne directement sur l’avancement.

  **À retenir.** Quand une seule espèce est colorée, l’absorbance permet de suivre l’avancement en continu : $x$ est proportionnel à $A$.
---
