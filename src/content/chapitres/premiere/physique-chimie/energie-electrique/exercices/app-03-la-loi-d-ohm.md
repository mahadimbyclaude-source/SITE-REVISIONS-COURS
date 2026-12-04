---
titre: La loi d’Ohm
type: application
notion: Tension et loi d’Ohm
difficulte: Facile
ordre: 3

enonce: |
  On mesure la tension $U$ aux bornes d’un dipôle D₁ pour différentes intensités $I$ du courant qui le traverse.

  <div class="tableau-defilant">

  | $I$ (mA) | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $U$ (V) | $0$ | $0,47$ | $0,94$ | $1,41$ | $1,88$ | $2,35$ |

  </div>

  1. Le dipôle D₁ est-il un conducteur ohmique ? Justifier.
  2. Calculer sa résistance $R$.
  3. Quelle tension faut-il appliquer pour qu’il soit traversé par un courant de $75$ mA ?
  4. Quelle intensité le traverse sous une tension de $6,0$ V ?
  5. Pour une petite lampe D₂, on mesure : $U = 0,5$ V pour $I = 0,10$ A, $U = 2,0$ V pour $I = 0,20$ A et $U = 4,5$ V pour $I = 0,30$ A. La lampe suit-elle la loi d’Ohm ?

indices:
  - |
    Un conducteur ohmique vérifie $U = R\,I$ : le quotient $\dfrac{U}{I}$ est constant.
  - |
    Convertir les mA en A avant de calculer.

correction: |
  > **1. Démarche.** On vérifie si $U$ est proportionnelle à $I$, c’est-à-dire si le quotient $\dfrac{U}{I}$ est constant.

  Pour chaque mesure, $\dfrac{U}{I}$ vaut $\dfrac{0,47}{0,010} = 47\ \Omega$, $\dfrac{0,94}{0,020} = 47\ \Omega$… La tension est proportionnelle à l’intensité, et la caractéristique est une droite passant par l’origine : D₁ est un **conducteur ohmique**.

  > **2. Démarche.** $R$ est le coefficient de proportionnalité.

  $R = 47\ \Omega$.

  > **3. Démarche.** On applique $U = R\,I$ avec $I = 0,075$ A.

  $$
  U = 47 \times 0,075 \approx 3,5\ \text{V}
  $$

  > **4. Démarche.** $I = \dfrac{U}{R}$.

  $$
  I = \frac{6,0}{47} \approx 0,13\ \text{A} = 130\ \text{mA}
  $$

  > **5. Démarche.** On calcule $\dfrac{U}{I}$ pour chaque mesure.

  $\dfrac{0,5}{0,10} = 5\ \Omega$, $\dfrac{2,0}{0,20} = 10\ \Omega$, $\dfrac{4,5}{0,30} = 15\ \Omega$ : le quotient n’est pas constant. La lampe **ne suit pas** la loi d’Ohm : sa résistance augmente quand son filament chauffe.

  **À retenir.** Un conducteur ohmique est un dipôle pour lequel $U = R\,I$ : le quotient $\dfrac{U}{I}$ est constant et sa caractéristique est une droite passant par l’origine. Tous les dipôles ne sont pas ohmiques.
---
