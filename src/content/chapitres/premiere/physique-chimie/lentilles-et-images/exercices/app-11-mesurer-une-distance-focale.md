---
titre: Mesurer une distance focale au banc d’optique
type: application
notion: Relation de conjugaison
difficulte: Moyen
ordre: 11

enonce: |
  Sur un banc d’optique, on place un objet lumineux, une lentille convergente de distance focale inconnue, puis un écran que l’on déplace jusqu’à obtenir une image nette. On obtient les mesures suivantes :

  | $\overline{OA}$ (cm) | $-20$ | $-25$ | $-30$ | $-40$ | $-60$ |
  | --- | --- | --- | --- | --- | --- |
  | $\overline{OA'}$ (cm) | $20,1$ | $16,6$ | $15,0$ | $13,4$ | $12,0$ |

  1. Pour chaque mesure, calculer $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$ (en cm⁻¹, à $0,001$ près).
  2. Ces valeurs sont-elles compatibles avec la relation de conjugaison ? En déduire une valeur de la distance focale $f'$, puis de la vergence.
  3. On trace $\dfrac{1}{\overline{OA'}}$ en fonction de $\dfrac{1}{\overline{OA}}$. Quelle courbe doit-on obtenir ? Que représentent son coefficient directeur et son ordonnée à l’origine ?
  4. Quel avantage présente cette méthode graphique par rapport à une seule mesure ?

indices:
  - |
    D’après la relation de conjugaison, $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$ doit être constant, égal à $\dfrac{1}{f'}$. Attention au signe : $-\dfrac{1}{\overline{OA}}$ est positif.
  - |
    La relation s’écrit aussi $\dfrac{1}{\overline{OA'}} = \dfrac{1}{\overline{OA}} + \dfrac{1}{f'}$ : c’est l’équation d’une droite $y = x + b$.

correction: |
  > **1. Démarche.** On calcule la quantité pour chaque colonne ; pour la première, $\dfrac{1}{20,1} - \dfrac{1}{-20} = 0,04975 + 0,05$.

  | $\overline{OA}$ (cm) | $-20$ | $-25$ | $-30$ | $-40$ | $-60$ |
  | --- | --- | --- | --- | --- | --- |
  | $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$ (cm⁻¹) | $0,100$ | $0,100$ | $0,100$ | $0,100$ | $0,100$ |

  (Les valeurs non arrondies sont comprises entre $0,0996$ et $0,1002$ cm⁻¹.)

  > **2. Démarche.** La relation de conjugaison prévoit une valeur constante, égale à $\dfrac{1}{f'}$. On vérifie que les valeurs sont presque égales, puis on prend la moyenne.

  Les cinq valeurs sont égales à $0,100$ cm⁻¹ aux erreurs de mesure près : la relation de conjugaison est vérifiée. Donc $\dfrac{1}{f'} \approx 0,100$ cm⁻¹, soit $f' \approx 10,0$ cm $= 0,100$ m, et $C = \dfrac{1}{0,100} = 10\ \delta$.

  > **3. Démarche.** On réécrit la relation de conjugaison sous la forme $y = ax + b$, avec $y = \dfrac{1}{\overline{OA'}}$ et $x = \dfrac{1}{\overline{OA}}$.

  $\dfrac{1}{\overline{OA'}} = 1 \times \dfrac{1}{\overline{OA}} + \dfrac{1}{f'}$ : on doit obtenir une **droite** de coefficient directeur $1$, dont l’ordonnée à l’origine est $\dfrac{1}{f'}$, c’est-à-dire la vergence (en cm⁻¹ ici).

  > **4. Démarche.** On se demande ce qui rend une mesure fiable.

  Une seule mesure peut être faussée par une erreur (image jugée nette au mauvais endroit). En traçant la droite qui passe au plus près de tous les points, on « moyenne » les erreurs ; et si un point s’écarte nettement de la droite, on repère une mesure erronée. On vérifie aussi que le coefficient directeur vaut bien $1$, ce qui valide le modèle.

  **À retenir.** La relation de conjugaison permet de mesurer une distance focale : $\dfrac{1}{f'} = \dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$. Avec plusieurs mesures, le graphique de $\dfrac{1}{\overline{OA'}}$ en fonction de $\dfrac{1}{\overline{OA}}$ est une droite de pente $1$ et d’ordonnée à l’origine $C$.
---
