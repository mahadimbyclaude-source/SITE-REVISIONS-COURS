---
titre: Deux méthodes pour un antiseptique
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - dosages
  - oxydo-reduction
  - quantite-de-matiere
ordre: 3

enonce: |
  Une solution antiseptique contient du diiode $\mathrm{I_2}$, de couleur jaune-brun. Son étiquette indique « $1,0$ g de diiode pour $100$ mL ». On contrôle cette indication par deux méthodes.

  Données : $M(\mathrm{I_2}) = 253,8$ g·mol⁻¹ ; couples $\couple{I_2}{I^-}$ et $\couple{S_4O_6^{2-}}{S_2O_3^{2-}}$.

  **Partie A. Dosage par étalonnage**

  Les solutions étalons de diiode donnent, à $450$ nm :

  <div class="tableau-defilant">

  | $C$ (mmol·L⁻¹) | $0,20$ | $0,40$ | $0,60$ | $0,80$ | $1,00$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,15$ | $0,30$ | $0,45$ | $0,60$ | $0,75$ |

  </div>

  1. Pourquoi travaille-t-on à $450$ nm ?
  2. Déterminer l’équation de la droite d’étalonnage.
  3. L’antiseptique pur a une absorbance supérieure à $2$. On le dilue $50$ fois : l’absorbance devient $0,57$. Calculer la concentration en diiode de l’antiseptique.

  **Partie B. Titrage**

  On titre $V_\mathrm{A} = 10,0$ mL d’antiseptique pur par une solution de thiosulfate de sodium de concentration $C_\mathrm{B} = 5,00 \times 10^{-2}$ mol·L⁻¹, en présence d’empois d’amidon. La couleur bleue disparaît pour $V_\mathrm{E} = 15,4$ mL.

  4. Écrire l’équation de la réaction support du titrage.
  5. Établir la relation à l’équivalence, puis calculer la concentration en diiode de l’antiseptique.

  **Partie C. Comparer**

  6. Calculer l’écart relatif entre les deux résultats.
  7. Calculer la concentration en masse de diiode obtenue par le titrage. L’indication de l’étiquette est-elle vérifiée ?
  8. Citer un avantage et un inconvénient de chaque méthode.

indices:
  - |
    Le diiode est jaune : il absorbe le bleu, vers $450$ nm. Les étalons donnent $\dfrac{A}{C} = 0,75$ L·mmol⁻¹.
  - |
    $\mathrm{I_2} + 2\,\mathrm{S_2O_3^{2-}} \to 2\,\mathrm{I^-} + \mathrm{S_4O_6^{2-}}$, donc $n_\mathrm{i}(\mathrm{I_2}) = \dfrac{C_\mathrm{B} \times V_\mathrm{E}}{2}$.

correction: |
  > **1. Démarche.** On relie la couleur de la solution à la couleur qu’elle absorbe.

  Le diiode est jaune-brun : il absorbe surtout le bleu, vers $450$ nm. C’est là que l’absorbance est la plus grande et la mesure la plus sensible.

  > **2. Démarche.** On vérifie que $\dfrac{A}{C}$ est constant.

  $\dfrac{A}{C} = 0,75$ L·mmol⁻¹ pour tous les étalons : la droite d’étalonnage a pour équation $A = 0,75 \times C$ ($C$ en mmol·L⁻¹).

  > **3. Démarche.** On calcule la concentration de la solution diluée, qui est dans le domaine des étalons, puis on multiplie par $50$.

  $$
  C_\text{diluée} = \frac{0,57}{0,75} = 0,76\ \text{mmol·L}^{-1}
  \qquad
  C_1 = 50 \times 0,76 = 38\ \text{mmol·L}^{-1} = 3,8 \times 10^{-2}\ \text{mol·L}^{-1}.
  $$

  > **4. Démarche.** Le diiode est réduit en ions iodure, les ions thiosulfate sont oxydés ; chaque couple échange $2$ électrons.

  $$
  \mathrm{I_2} + 2\,\mathrm{S_2O_3^{2-}} \to 2\,\mathrm{I^-} + \mathrm{S_4O_6^{2-}}
  $$

  > **5. Démarche.** À l’équivalence, $\dfrac{n_\mathrm{i}(\mathrm{I_2})}{1} = \dfrac{n_\mathrm{E}(\mathrm{S_2O_3^{2-}})}{2}$.

  $$
  n_\mathrm{i}(\mathrm{I_2}) = \frac{5,00 \times 10^{-2} \times 15,4 \times 10^{-3}}{2} = 3,85 \times 10^{-4}\ \text{mol}
  \qquad
  C_2 = \frac{3,85 \times 10^{-4}}{10,0 \times 10^{-3}} = 3,85 \times 10^{-2}\ \text{mol·L}^{-1}.
  $$

  > **6. Démarche.** Écart relatif $= \dfrac{|C_2 - C_1|}{C_2}$.

  $$
  \frac{3,85 - 3,8}{3,85} \approx 1\ \%.
  $$

  Les deux méthodes donnent le même résultat à $1$ % près.

  > **7. Démarche.** $C_\mathrm{m} = C \times M$, puis on ramène à $100$ mL.

  $$
  C_\mathrm{m} = 3,85 \times 10^{-2} \times 253,8 \approx 9,8\ \text{g·L}^{-1}
  $$

  soit environ $0,98$ g pour $100$ mL : l’indication « $1,0$ g pour $100$ mL » est vérifiée (écart d’environ $2$ %).

  > **8. Démarche.** On compare les deux méthodes : ce qu’elles consomment, ce qu’elles demandent, leur précision.

  - **Étalonnage** : avantage, l’échantillon n’est pas détruit et la mesure est rapide une fois la gamme préparée ; inconvénient, il faut préparer une gamme d’étalons et diluer fortement l’antiseptique, ce qui ajoute des sources d’erreur.
  - **Titrage** : avantage, pas de gamme à préparer et un résultat précis sans dilution ; inconvénient, l’échantillon titré est consommé, et il faut une réaction rapide, totale, unique et une équivalence repérable.

  **À retenir.** Étalonnage et titrage mesurent la même grandeur par des voies différentes : leur accord est un bon contrôle de la qualité du résultat.
---
