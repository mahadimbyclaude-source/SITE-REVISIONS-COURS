---
titre: La lampe de poche
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - energie-electrique
ordre: 1

enonce: |
  Une lampe de poche est alimentée par une pile de force électromotrice $E = 4,5$ V, de résistance interne $r = 1,5\ \Omega$ et de capacité $1\,200$ mAh.

  **Partie A — Ampoule à incandescence.** L’ampoule se comporte comme un conducteur ohmique de résistance $R = 7,5\ \Omega$. Elle convertit $5$ % de l’énergie électrique reçue en lumière.

  1. Montrer que l’intensité du courant vaut $I = \dfrac{E}{R + r}$ et la calculer.
  2. Calculer la tension aux bornes de la pile.
  3. Faire le bilan de puissance de la pile : puissance convertie, puissance dissipée, puissance fournie à l’ampoule.
  4. Calculer le rendement de la pile.
  5. Calculer la puissance lumineuse émise, puis le rendement global de la lampe de poche (de l’énergie chimique de la pile à la lumière).
  6. Combien de temps la lampe peut-elle éclairer ?

  **Partie B — Module à LED.** On remplace l’ampoule par un module à LED traversé par un courant de $0,12$ A, qui convertit $30$ % de l’énergie électrique reçue en lumière.

  7. Calculer la tension aux bornes de la pile, la puissance électrique reçue par le module et la puissance lumineuse émise.
  8. Calculer la nouvelle durée d’éclairage. Conclure en comparant les deux technologies.

indices:
  - |
    La pile et l’ampoule ont la même tension à leurs bornes : $E - r\,I = R\,I$.
  - |
    Le rendement global d’une chaîne est le produit des rendements de ses maillons.
  - |
    La durée de fonctionnement vaut $\dfrac{\text{capacité}}{I}$ ; $1\,200$ mAh $= 1,2$ Ah.

correction: |
  > **Démarche générale.** On détermine le point de fonctionnement du circuit (intensité et tension), puis on suit l’énergie de la pile jusqu’à la lumière en faisant le bilan de chaque convertisseur.

  > **1. Démarche.** On égale les deux expressions de la tension commune.

  $$
  E - r\,I = R\,I \quad \Longrightarrow \quad I = \frac{E}{R + r} = \frac{4,5}{7,5 + 1,5} = 0,50\ \text{A}
  $$

  > **2. Démarche.** $U = E - r\,I$.

  $U = 4,5 - 1,5 \times 0,50 = 3,75$ V (on vérifie : $R\,I = 7,5 \times 0,50 = 3,75$ V).

  > **3. Démarche.** On calcule chaque terme de $U\,I = E\,I - r\,I^2$.

  - puissance convertie : $E\,I = 4,5 \times 0,50 = 2,25$ W ;
  - puissance dissipée dans la pile : $r\,I^2 = 1,5 \times 0,50^2 = 0,375$ W ;
  - puissance fournie à l’ampoule : $U\,I = 3,75 \times 0,50 \approx 1,88$ W.

  > **4. Démarche.** $\eta = \dfrac{U\,I}{E\,I} = \dfrac{U}{E}$.

  $$
  \eta_\text{pile} = \frac{3,75}{4,5} \approx 0,83
  $$

  > **5. Démarche.** On applique le rendement de l’ampoule, puis on multiplie les rendements.

  $\mathcal{P}_\text{lumineuse} = 0,05 \times 1,88 \approx 0,094$ W. Rendement global : $\eta = 0,83 \times 0,05 \approx 0,042$, soit environ $4$ % : l’essentiel de l’énergie de la pile finit en chaleur.

  > **6. Démarche.** On divise la capacité de la pile par l’intensité débitée.

  $$
  \Delta t = \frac{1,2\ \text{Ah}}{0,50\ \text{A}} = 2,4\ \text{h}
  $$

  > **7. Démarche.** Mêmes relations, avec la nouvelle intensité.

  $$
  U = 4,5 - 1,5 \times 0,12 = 4,32\ \text{V}, \qquad \mathcal{P} = 4,32 \times 0,12 \approx 0,52\ \text{W}
  $$

  $\mathcal{P}_\text{lumineuse} = 0,30 \times 0,52 \approx 0,16$ W.

  > **8. Démarche.** Même calcul de durée, puis comparaison.

  $$
  \Delta t = \frac{1,2}{0,12} = 10\ \text{h}
  $$

  Le module à LED émet presque deux fois plus de lumière ($0,16$ W contre $0,094$ W) en recevant près de quatre fois moins de puissance électrique, et la pile dure quatre fois plus longtemps. De plus, comme l’intensité est faible, la pile elle-même dissipe moins : son rendement passe à $\dfrac{4,32}{4,5} = 96$ %.

  **À retenir.** Le point de fonctionnement s’obtient en égalant la tension de la source réelle et celle du récepteur. Le rendement d’une chaîne est le produit des rendements de ses convertisseurs ; une faible intensité limite les pertes dans la source.
---
