---
titre: Le pont élévateur hydraulique
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - fluides-au-repos
ordre: 4

enonce: |
  Un garagiste soulève une voiture de masse $m = 1\,200$ kg avec un pont élévateur hydraulique. Deux cylindres verticaux, reliés à leur base, sont remplis d’huile et fermés par des pistons mobiles : un petit piston d’aire $S_1 = 4,0$ cm², sur lequel on appuie, et un grand piston d’aire $S_2 = 400$ cm², qui porte la voiture. L’air extérieur est à la pression atmosphérique au-dessus des deux pistons. On néglige la masse des pistons.

  Données : $g = 9,81$ N·kg⁻¹ ; masse volumique de l’huile $\rho = 900$ kg·m⁻³.

  **Partie A. Les deux pistons au même niveau**

  1. Calculer la surpression $\Delta P = P - P_\text{atm}$ que doit avoir l’huile sous le grand piston pour que celui-ci supporte le poids de la voiture.
  2. Les deux pistons sont à la même hauteur. Pourquoi la pression de l’huile est-elle la même sous les deux pistons ?
  3. En déduire la force qu’il faut exercer sur le petit piston. Comparer au poids de la voiture et commenter.

  **Partie B. Les pistons à des niveaux différents**

  4. En fin de levée, le petit piston est $50$ cm au-dessus du grand. Calculer la nouvelle surpression sous le petit piston, puis la force à exercer. L’effet de la différence de niveau est-il important ?

  **Partie C. La conservation du volume**

  5. On veut lever la voiture de $10$ cm. Quel volume d’huile doit passer dans le grand cylindre ? De quelle longueur totale faut-il enfoncer le petit piston (en plusieurs coups de pompe) ? Commenter : que gagne-t-on, que perd-on ?
  6. Pourquoi utilise-t-on un liquide et non de l’air ?

indices:
  - |
    Pour que le grand piston soit en équilibre : $\Delta P \times S_2 = m\,g$.
  - |
    Deux points d’un même liquide au repos à la même altitude sont à la même pression ; si l’un est plus haut de $h$, sa pression est plus faible de $\rho\,g\,h$.
  - |
    Le volume d’huile qui quitte le petit cylindre entre dans le grand : $S_1 \times d_1 = S_2 \times d_2$.

correction: |
  > **1. Démarche.** Le grand piston est en équilibre : la force pressante due à la surpression compense le poids de la voiture (la pression atmosphérique agit des deux côtés du piston et se compense).

  $$
  \Delta P = \frac{m\,g}{S_2} = \frac{1\,200 \times 9,81}{400 \times 10^{-4}} \approx 2,94 \times 10^{5}\ \text{Pa}
  $$

  > **2. Démarche.** On applique la loi de la statique des fluides entre deux points de l’huile à la même altitude.

  L’huile forme un liquide continu au repos ; les points situés juste sous les deux pistons sont à la même altitude : leurs pressions sont égales.

  > **3. Démarche.** On applique $F = \Delta P \times S_1$, puis on compare.

  $$
  F_1 = \Delta P \times S_1 \approx 2,94 \times 10^{5} \times 4,0 \times 10^{-4} \approx 118\ \text{N}
  $$

  Le poids de la voiture vaut $1\,200 \times 9,81 \approx 1,18 \times 10^{4}$ N : la force à exercer est $100$ fois plus faible, c’est-à-dire dans le rapport $\dfrac{S_1}{S_2} = \dfrac{1}{100}$. On soulève une voiture avec la force nécessaire pour porter $12$ kg.

  > **4. Démarche.** Le petit piston étant plus haut de $h = 0,50$ m, la pression sous lui est plus faible de $\rho\,g\,h$.

  $\rho\,g\,h = 900 \times 9,81 \times 0,50 \approx 4,4 \times 10^{3}$ Pa, donc $\Delta P_1 \approx 2,94 \times 10^{5} - 0,044 \times 10^{5} \approx 2,90 \times 10^{5}$ Pa.

  $$
  F_1 \approx 2,90 \times 10^{5} \times 4,0 \times 10^{-4} \approx 116\ \text{N}
  $$

  La force ne diminue que d’environ $1,5$ % : la différence de niveau a un effet faible, car $\rho\,g\,h$ est petit devant la surpression nécessaire.

  > **5. Démarche.** L’huile étant incompressible, le volume qui quitte le petit cylindre est égal au volume qui entre dans le grand.

  Volume à transférer : $V = S_2 \times d_2 = 400 \times 10 = 4\,000$ cm³ $= 4,0$ L.

  Course totale du petit piston : $d_1 = \dfrac{V}{S_1} = \dfrac{4\,000}{4,0} = 1\,000$ cm $= 10$ m.

  On divise la force par $100$, mais il faut déplacer le petit piston sur une distance $100$ fois plus grande : on gagne en force ce qu’on perd en déplacement.

  > **6. Démarche.** On compare la compressibilité d’un liquide et d’un gaz.

  Un liquide est pratiquement incompressible : la pression exercée sur le petit piston se transmet intégralement au grand. L’air, au contraire, se comprime (loi de Mariotte) : en appuyant, on diminuerait surtout son volume, sans soulever efficacement la voiture.

  **À retenir.** Dans un liquide au repos, deux points au même niveau ont la même pression : une petite force sur une petite surface crée une grande force sur une grande surface. Le liquide étant incompressible, le déplacement est réduit dans le même rapport.
---
