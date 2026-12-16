---
titre: La cloche à plongeur et les poumons du plongeur
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - fluides-au-repos
ordre: 2
enonce: |
  Une cloche à plongeur est un grand récipient ouvert vers le bas, que l’on descend dans l’eau : l’air piégé à l’intérieur permet de respirer sous l’eau. Mais plus on descend, plus l’eau monte dans la cloche.

  Données : $P_\text{atm} = 1,013 \times 10^{5}$ Pa ; $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $g = 9,8$ N·kg⁻¹. La température de l’air piégé reste constante. On note $z$ la profondeur de la surface de l’eau **à l’intérieur** de la cloche.

  **Partie A. La cloche**

  La cloche est un cylindre de hauteur $H = 2,0$ m et de volume intérieur $V_0 = 3,0$ m³. Elle contient de l’air à la pression atmosphérique au moment où elle touche l’eau.

  1. Exprimer la pression $P$ de l’air piégé quand la surface de l’eau, dans la cloche, est à la profondeur $z$. Justifier.
  2. À l’aide de la loi de Mariotte, exprimer le volume $V$ de l’air piégé en fonction de $V_0$, $P_\text{atm}$, $\rho_\text{eau}$, $g$ et $z$.
  3. À quelle profondeur $z$ la cloche est-elle à moitié remplie d’eau ? Aux trois quarts ?
  4. Pour garder la cloche pleine d’air au fond, on y envoie de l’air depuis la surface avec une pompe. À $20$ m de profondeur, quel volume d’air pris à la pression atmosphérique faut-il envoyer pour chasser toute l’eau de la cloche ?

  **Partie B. Les poumons du plongeur**

  Un plongeur en apnée remplit ses poumons ($6,0$ L) à la surface, puis descend.

  5. Quel est le volume de ses poumons à $10$ m ? À $30$ m ? Commenter.
  6. Un plongeur équipé d’une bouteille respire à $30$ m de l’air à la pression ambiante ; ses poumons contiennent $6,0$ L. Il remonte rapidement à la surface **en bloquant sa respiration**. Quel volume l’air de ses poumons voudrait-il occuper à la surface ? Pourquoi est-ce extrêmement dangereux, et que doit faire le plongeur ?
  7. Montrer que c’est près de la surface que la variation relative de volume est la plus forte : comparer la variation de volume d’un même gaz entre $30$ m et $20$ m, et entre $10$ m et $0$ m.
indices:
  - |
    Piste générale : à l’intérieur de la cloche, l’air est en contact avec l’eau à la profondeur $z$ : il a la même pression que l’eau à cet endroit. Loi de Mariotte : $P\,V = P_\text{atm}\,V_0$ (même quantité d’air, même température).
  - |
    Plus précis : $P = P_\text{atm} + \rho_\text{eau}\,g\,z$ et $V = V_0\,\dfrac{P_\text{atm}}{P_\text{atm} + \rho_\text{eau}\,g\,z}$. Moitié remplie : $P = 2P_\text{atm}$, soit $z \approx 10,3$ m. À $30$ m, la pression vaut environ $3,9$ fois la pression atmosphérique.
correction: |
  > **1. Démarche.** L’air piégé est en équilibre avec l’eau à la surface intérieure ; on applique la loi de la statique des fluides dans l’eau, entre la surface du lac et la profondeur $z$.

  À la surface de séparation, l’air et l’eau ont la même pression. Dans l’eau, entre la surface du lac (pression $P_\text{atm}$) et la profondeur $z$ : $P = P_\text{atm} + \rho_\text{eau}\,g\,z$. (La pression de l’air est la même dans toute la cloche, car sa masse volumique est très faible.)

  > **2. Démarche.** Loi de Mariotte entre l’état initial ($P_\text{atm}$, $V_0$) et l’état à la profondeur $z$.

  $$
  P\,V = P_\text{atm}\,V_0 \iff V = V_0\,\frac{P_\text{atm}}{P_\text{atm} + \rho_\text{eau}\,g\,z}.
  $$

  > **3. Démarche.** $V = \dfrac{V_0}{2}$ équivaut à $P = 2P_\text{atm}$ ; $V = \dfrac{V_0}{4}$ équivaut à $P = 4P_\text{atm}$.

  - Moitié remplie : $\rho_\text{eau}\,g\,z = P_\text{atm}$, donc $z = \dfrac{1,013 \times 10^{5}}{1,0 \times 10^{3} \times 9,8} \approx 10,3$ m.
  - Aux trois quarts : $\rho_\text{eau}\,g\,z = 3P_\text{atm}$, donc $z \approx 31$ m.

  > **4. Démarche.** Pour que la cloche soit pleine d’air à $20$ m, il faut $3,0$ m³ d’air à la pression régnant à cette profondeur ; on convertit avec la loi de Mariotte, puis on retire l’air déjà présent.

  Quand la cloche est pleine d’air, la surface de l’eau est au bord inférieur, à $z = 20$ m : $P = 1,013 \times 10^{5} + 1,0 \times 10^{3} \times 9,8 \times 20 \approx 2,97 \times 10^{5}$ Pa. Il faut $3,0$ m³ d’air à cette pression, ce qui correspond à $\dfrac{2,97 \times 10^{5} \times 3,0}{1,013 \times 10^{5}} \approx 8,8$ m³ d’air pris à la pression atmosphérique. La cloche en contenait déjà $3,0$ m³ (mesurés à la pression atmosphérique) : il faut en envoyer environ $5,8$ m³.

  > **5. Démarche.** Mariotte entre la surface et la profondeur $z$ : $V = 6,0 \times \dfrac{P_\text{atm}}{P_\text{atm} + \rho\,g\,z}$.

  - À $10$ m : $P \approx 1,99 \times 10^{5}$ Pa, donc $V \approx 6,0 \times \dfrac{1,013}{1,99} \approx 3,0$ L.
  - À $30$ m : $P \approx 3,95 \times 10^{5}$ Pa, donc $V \approx 6,0 \times \dfrac{1,013}{3,95} \approx 1,5$ L.

  La cage thoracique est fortement comprimée : c’est l’une des limites de la plongée en apnée.

  > **6. Démarche.** Mariotte dans l’autre sens : le gaz passe de $3,95 \times 10^{5}$ Pa à $1,013 \times 10^{5}$ Pa.

  $V = 6,0 \times \dfrac{3,95 \times 10^{5}}{1,013 \times 10^{5}} \approx 23$ L, soit près de quatre fois la capacité des poumons. Les poumons se distendraient jusqu’à se déchirer (surpression pulmonaire). Le plongeur doit remonter lentement en expirant continuellement, pour évacuer l’air en excès.

  > **7. Démarche.** On calcule le rapport des volumes entre deux profondeurs ; c’est l’inverse du rapport des pressions.

  - De $30$ m à $20$ m : les pressions passent de $3,95 \times 10^{5}$ Pa à $2,97 \times 10^{5}$ Pa, le volume est multiplié par $\dfrac{3,95}{2,97} \approx 1,33$.
  - De $10$ m à $0$ m : les pressions passent de $1,99 \times 10^{5}$ Pa à $1,013 \times 10^{5}$ Pa, le volume est multiplié par $\dfrac{1,99}{1,013} \approx 1,97$.

  Le volume double presque dans les dix derniers mètres : c’est près de la surface que la remontée est la plus dangereuse, car la pression y varie le plus en valeur relative.

  **À retenir.** Un gaz en contact avec un liquide a la même pression que le liquide à cet endroit. Avec la loi de la statique des fluides et la loi de Mariotte, on relie le volume d’un gaz à la profondeur : sous l’eau, la pression augmente d’environ $1$ bar tous les $10$ m, et le volume d’un gaz diminue en proportion inverse.
---
