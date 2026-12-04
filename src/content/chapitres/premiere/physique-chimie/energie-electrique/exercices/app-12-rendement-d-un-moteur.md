---
titre: Le rendement d’un moteur
type: application
notion: Effet Joule et rendement
difficulte: Moyen
ordre: 12

enonce: |
  Le moteur électrique d’un petit treuil est alimenté sous une tension $U = 12$ V et traversé par un courant $I = 3,0$ A. Il soulève une charge en fournissant une puissance mécanique de $27$ W. Ses bobinages ont une résistance $r_\mathrm{m} = 0,80\ \Omega$.

  1. Calculer la puissance électrique reçue par le moteur.
  2. Calculer son rendement.
  3. Calculer la puissance dissipée. Sous quelle forme est-elle perdue ?
  4. Calculer la puissance dissipée par effet Joule dans les bobinages. D’où vient le reste des pertes ?
  5. Le treuil fonctionne pendant $2,0$ min. Calculer l’énergie électrique reçue et l’énergie mécanique fournie.
  6. La charge est trop lourde et le moteur se bloque : il ne tourne plus. Il se comporte alors comme un simple conducteur ohmique de résistance $r_\mathrm{m}$. Calculer l’intensité qui le traverse et la puissance dissipée. Que risque-t-il ?

indices:
  - |
    Puissance reçue : $\mathcal{P}_\text{reçue} = U\,I$ ; rendement : $\eta = \dfrac{\mathcal{P}_\text{utile}}{\mathcal{P}_\text{reçue}}$.
  - |
    Moteur bloqué : $U = r_\mathrm{m}\,I$.

correction: |
  > **1. Démarche.** $\mathcal{P}_\text{reçue} = U\,I$.

  $$
  \mathcal{P}_\text{reçue} = 12 \times 3,0 = 36\ \text{W}
  $$

  > **2. Démarche.** On divise la puissance utile (mécanique) par la puissance reçue.

  $$
  \eta = \frac{27}{36} = 0,75, \quad \text{soit } 75\ \%
  $$

  > **3. Démarche.** Puissance reçue $=$ puissance utile $+$ puissance dissipée.

  $\mathcal{P}_\text{dissipée} = 36 - 27 = 9,0$ W, perdue sous forme **thermique** : le moteur chauffe.

  > **4. Démarche.** On applique $\mathcal{P}_\text{J} = r_\mathrm{m}\,I^2$ aux bobinages.

  $$
  \mathcal{P}_\text{J} = 0,80 \times 3,0^2 = 7,2\ \text{W}
  $$

  Les $9,0 - 7,2 = 1,8$ W restants sont dus aux **frottements** mécaniques (axe, roulements), qui produisent aussi de la chaleur.

  > **5. Démarche.** $\mathcal{E} = \mathcal{P}\,\Delta t$ avec $\Delta t = 120$ s.

  $$
  \mathcal{E}_\text{reçue} = 36 \times 120 = 4\,320\ \text{J}, \qquad \mathcal{E}_\text{mécanique} = 27 \times 120 = 3\,240\ \text{J}
  $$

  > **6. Démarche.** Moteur bloqué : il n’y a plus de puissance mécanique, toute la puissance reçue est dissipée par effet Joule.

  $$
  I = \frac{U}{r_\mathrm{m}} = \frac{12}{0,80} = 15\ \text{A}, \qquad \mathcal{P}_\text{J} = 0,80 \times 15^2 = 180\ \text{W}
  $$

  Le moteur dissipe $25$ fois plus de chaleur qu’en fonctionnement normal : ses bobinages peuvent griller. C’est pourquoi les moteurs sont protégés par des fusibles ou des disjoncteurs.

  **À retenir.** Pour un convertisseur, puissance reçue $=$ puissance utile $+$ puissance dissipée, et $\eta = \dfrac{\mathcal{P}_\text{utile}}{\mathcal{P}_\text{reçue}}$. Dans un moteur, les pertes viennent de l’effet Joule dans les bobinages et des frottements.
---
