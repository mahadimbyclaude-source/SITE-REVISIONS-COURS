---
titre: La passerelle en bois
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - resistance-des-materiaux
ordre: 3

enonce: |
  Une passerelle de jardin de $4,0$ m de portée et de $1,0$ m de largeur franchit un ruisseau. Son plancher repose sur deux poutres en bois (classe C24 : résistance en flexion $24$ MPa, $E = 11\,000$ MPa), elles-mêmes posées sur les deux berges.

  La norme impose de prévoir une charge d’exploitation (foule) de $4\,000$ N par m² de plancher ; le poids propre de la passerelle vaut $500$ N par mètre de longueur. La charge est **répartie** sur toute la longueur : pour une poutre sur deux appuis, de portée $L$, portant une charge répartie $q$ (en N par mm de longueur), on admet

  $$
  M_{f,\text{max}} = \frac{q\,L^2}{8}, \qquad f = \frac{5\,q\,L^4}{384\,E\,I}.
  $$

  1. Calculer la charge totale par mètre de longueur, puis la charge $q$ supportée par chaque poutre, en N/mm.
  2. Calculer le moment fléchissant maximal dans une poutre.
  3. Les poutres ont une section de $75 \times 200$ mm (posées sur chant). Calculer la contrainte maximale et le coefficient de sécurité.
  4. Calculer la flèche. La norme impose $f \leq \dfrac{L}{300}$. Conclure.
  5. On remplace les poutres par des poutres de $75 \times 225$ mm. Reprendre les questions 3 et 4.
  6. Une autre solution consiste à ajouter une troisième poutre de $75 \times 200$ mm. Calculer la nouvelle flèche. Comparer les deux solutions en volume de bois.

indices:
  - |
    $4\,000$ N/m² sur $1,0$ m de large donnent $4\,000$ N par mètre de longueur ; $1$ N/m $= 10^{-3}$ N/mm. Travailler en N et en mm.
  - |
    $W = \dfrac{b\,h^2}{6}$, $I = \dfrac{b\,h^3}{12}$. Avec trois poutres, $q$ est divisé par $3$ au lieu de $2$.

correction: |
  > **1. Démarche.** On additionne exploitation et poids propre, puis on partage entre les deux poutres.

  Charge totale : $4\,000 + 500 = 4\,500$ N/m. Par poutre : $2\,250$ N/m, soit $q = 2,25$ N/mm.

  > **2. Démarche.** $M_{f,\text{max}} = \dfrac{q\,L^2}{8}$, avec $L = 4\,000$ mm.

  $M_{f,\text{max}} = \dfrac{2,25 \times 4\,000^2}{8} = 4,5 \times 10^{6}$ N·mm.

  > **3. Démarche.** $W = \dfrac{75 \times 200^2}{6} = 500\,000$ mm³, puis $\sigma = \dfrac{M_f}{W}$.

  $\sigma = 9,0$ MPa et $s = \dfrac{24}{9,0} \approx 2,7$ : la résistance est assurée.

  > **4. Démarche.** $I = \dfrac{75 \times 200^3}{12} = 5,0 \times 10^{7}$ mm⁴, puis la formule de la flèche.

  $f = \dfrac{5 \times 2,25 \times 4\,000^4}{384 \times 11\,000 \times 5,0 \times 10^{7}} \approx 13,6$ mm, alors que $\dfrac{L}{300} \approx 13,3$ mm : la flèche dépasse légèrement la limite. La passerelle résiste mais serait trop souple : il faut la modifier.

  > **5. Démarche.** Mêmes calculs avec $h = 225$ mm.

  $W \approx 633\,000$ mm³, $\sigma \approx 7,1$ MPa, $s \approx 3,4$ ; $I \approx 7,12 \times 10^{7}$ mm⁴ et $f \approx 9,6$ mm $< 13,3$ mm : la solution convient.

  > **6. Démarche.** $q = \dfrac{4\,500}{3} = 1\,500$ N/m $= 1,5$ N/mm ; la flèche est proportionnelle à $q$.

  $f = 13,6 \times \dfrac{1,5}{2,25} \approx 9,1$ mm : la solution convient aussi. Volume de bois (par mètre de longueur) : $2 \times 75 \times 225 = 33\,750$ mm² contre $3 \times 75 \times 200 = 45\,000$ mm². Augmenter la hauteur des poutres demande $25$ % de bois en moins pour un résultat comparable, car la rigidité croît comme $h^3$.

  **À retenir.** Pour une passerelle ou un plancher, la flèche est souvent plus contraignante que la résistance. Augmenter la hauteur des poutres est le moyen le plus économique de la réduire.
---
