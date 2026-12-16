---
titre: Choisir le matériau le plus léger
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - resistance-des-materiaux
ordre: 4

enonce: |
  On conçoit le bras d’un support : une console de longueur $L = 800$ mm, de section carrée pleine de côté $a$, qui porte une charge $F = 1\,000$ N à son extrémité. Le cahier des charges impose une flèche à l’extrémité d’au plus $2,0$ mm, et un coefficient de sécurité d’au moins $3$. On cherche le matériau qui donne le bras **le plus léger**.

  | Matériau | $E$ (MPa) | Limite élastique (MPa) | Masse volumique (kg/m³) |
  | --- | --- | --- | --- |
  | Acier | $210\,000$ | $235$ | $7\,850$ |
  | Alliage d’aluminium | $70\,000$ | $240$ | $2\,700$ |
  | Bois | $11\,000$ | $24$ | $450$ |

  **Partie A. Le critère de rigidité**

  1. Exprimer le moment quadratique minimal $I$ imposé par la flèche, en fonction de $F$, $L$, $E$ et $f$. Pour une section carrée, $I = \dfrac{a^4}{12}$ : en déduire le côté minimal $a$.
  2. Calculer $a$ pour chacun des trois matériaux.

  **Partie B. Le critère de résistance**

  3. Pour chacun des trois bras de la question 2, calculer la contrainte maximale ($W = \dfrac{a^3}{6}$) et le coefficient de sécurité. Quel critère dimensionne le bras ?

  **Partie C. La masse**

  4. Calculer la masse de chaque bras. Quel matériau donne le bras le plus léger ? Le plus compact ?
  5. Montrer que, pour ce problème, la masse est proportionnelle à $\dfrac{\rho}{\sqrt{E}}$, où $\rho$ est la masse volumique. Calculer cet indice pour les trois matériaux et vérifier le classement.
  6. Quels autres critères faut-il prendre en compte avant de choisir ?

indices:
  - |
    $f = \dfrac{F\,L^3}{3\,E\,I} \leq 2,0$ donne $I \geq \dfrac{F\,L^3}{3\,E \times 2,0}$, puis $a = (12\,I)^{\frac{1}{4}}$.
  - |
    Masse $= \rho \times a^2 \times L$, et $a^2 = \sqrt{12\,I}$, avec $I$ proportionnel à $\dfrac{1}{E}$.

correction: |
  > **1. Démarche.** On isole $I$ dans la formule de la flèche d’une console.

  $I \geq \dfrac{F\,L^3}{3\,E\,f}$, puis $\dfrac{a^4}{12} \geq I$, donc $a \geq (12\,I)^{\frac{1}{4}}$.

  > **2. Démarche.** $F\,L^3 = 1\,000 \times 800^3 = 5,12 \times 10^{11}$ N·mm³ et $f = 2,0$ mm.

  - Acier : $I \geq 4,06 \times 10^{5}$ mm⁴, $a \approx 47$ mm.
  - Aluminium : $I \geq 1,22 \times 10^{6}$ mm⁴, $a \approx 62$ mm.
  - Bois : $I \geq 7,76 \times 10^{6}$ mm⁴, $a \approx 98$ mm.

  > **3. Démarche.** $M_f = F\,L = 8,0 \times 10^{5}$ N·mm, $\sigma = \dfrac{M_f}{W}$, $s = \dfrac{R_e}{\sigma}$.

  - Acier : $W \approx 17\,300$ mm³, $\sigma \approx 46$ MPa, $s \approx 5,1$.
  - Aluminium : $W \approx 39\,400$ mm³, $\sigma \approx 20$ MPa, $s \approx 12$.
  - Bois : $W \approx 158\,000$ mm³, $\sigma \approx 5,1$ MPa, $s \approx 4,7$.

  Les trois coefficients dépassent $3$ : c’est la **rigidité** (la flèche) qui dimensionne le bras.

  > **4. Démarche.** Masse $= \rho\,a^2\,L$, avec $L = 0,80$ m et $a$ en mètres.

  Acier : $7\,850 \times 0,047^2 \times 0,80 \approx 13,9$ kg ; aluminium : $\approx 8,3$ kg ; bois : $\approx 3,5$ kg. Le bois donne le bras le plus léger, l’acier le plus compact ($47$ mm de côté, contre près de $10$ cm pour le bois).

  > **5. Démarche.** On exprime $a^2$ en fonction de $E$.

  $a^2 = \sqrt{12\,I}$ et $I = \dfrac{F\,L^3}{3\,E\,f}$, donc $a^2$ est proportionnel à $\dfrac{1}{\sqrt{E}}$, et la masse $\rho\,a^2\,L$ à $\dfrac{\rho}{\sqrt{E}}$. Avec $E$ en GPa : acier $\dfrac{7\,850}{\sqrt{210}} \approx 542$, aluminium $\dfrac{2\,700}{\sqrt{70}} \approx 323$, bois $\dfrac{450}{\sqrt{11}} \approx 136$. Le classement est le même, et les rapports aussi ($\dfrac{542}{136} \approx 4,0 \approx \dfrac{13,9}{3,5}$).

  > **6. Démarche.** On pense à l’usage réel de la pièce.

  L’encombrement (le bois est épais), le coût, la tenue dans le temps (humidité pour le bois, corrosion pour l’acier), la facilité d’assemblage, l’impact environnemental, et la fiabilité des propriétés (le bois est un matériau naturel, plus variable : on lui applique des coefficients de sécurité plus grands).

  **À retenir.** Quand la rigidité dimensionne une pièce fléchie, le matériau le plus léger est celui qui a le plus petit indice $\dfrac{\rho}{\sqrt{E}}$. Les matériaux peu denses (bois, aluminium, composites) l’emportent souvent, au prix de l’encombrement.
---
