---
titre: Pourquoi transporter l’électricité en haute tension ?
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - energie-electrique
ordre: 2
enonce: |
  Une centrale doit livrer une puissance $\mathcal{P} = 1,0$ MW à une ville située à $10$ km. La ligne (aller et retour) a une résistance totale $R_\ell = 5,0$ Ω. On note $U$ la tension à laquelle l’énergie est transportée, et $I$ l’intensité du courant dans la ligne ; on admet que $\mathcal{P} = U\,I$.

  **Partie A. Les pertes en ligne**

  1. Exprimer l’intensité $I$ dans la ligne en fonction de $\mathcal{P}$ et $U$.
  2. Montrer que la puissance perdue par effet Joule dans la ligne s’écrit $\mathcal{P}_\text{J} = \dfrac{R_\ell\,\mathcal{P}^2}{U^2}$.
  3. Calculer $I$ et $\mathcal{P}_\text{J}$ pour $U = 400$ V, $U = 20$ kV et $U = 400$ kV. Commenter chaque cas, en comparant $\mathcal{P}_\text{J}$ à $\mathcal{P}$.
  4. Par combien les pertes sont-elles divisées si l’on multiplie la tension par $10$ ?

  **Partie B. Dimensionner un câble**

  La résistance d’un câble de longueur $L$ et de section $S$ vaut $R = \dfrac{\rho_\text{e}\,L}{S}$, où $\rho_\text{e} = 1,7 \times 10^{-8}$ Ω·m est la résistivité du cuivre. La ligne est en cuivre ; sa longueur totale (aller et retour) est $L = 20$ km.

  5. On transporte la puissance sous $20$ kV. Quelle résistance maximale la ligne peut-elle avoir pour que les pertes ne dépassent pas $1$ % de la puissance transportée ?
  6. En déduire la section minimale du câble, en mm². Quelle serait la section nécessaire sous $400$ V pour le même pourcentage de pertes ? Commenter.
  7. La masse volumique du cuivre vaut $8\,960$ kg·m⁻³. Calculer la masse de cuivre nécessaire dans les deux cas.

  **Partie C. Le revers de la médaille**

  8. Citer un inconvénient de la très haute tension, qui explique qu’on abaisse la tension avant de distribuer l’électricité dans les habitations.
indices:
  - |
    Piste générale : la puissance perdue dans la ligne est $\mathcal{P}_\text{J} = R_\ell\,I^2$. À puissance transportée fixée, une tension plus grande impose un courant plus petit.
  - |
    Plus précis : $I = \dfrac{\mathcal{P}}{U}$ ; à $20$ kV, $I = 50$ A. Pertes à $1$ % : $R_\ell\,I^2 \leq 0,01\,\mathcal{P}$, d’où $R_\ell \leq \dfrac{0,01 \times 10^{6}}{50^2} = 4,0$ Ω. Puis $S \geq \dfrac{\rho_\text{e}\,L}{R}$ ; la masse vaut $\rho \times L \times S$.
correction: |
  > **1. Démarche.** $\mathcal{P} = U\,I$, on isole $I$.

  $I = \dfrac{\mathcal{P}}{U}$.

  > **2. Démarche.** Effet Joule dans la ligne : $\mathcal{P}_\text{J} = R_\ell\,I^2$, avec l’expression de $I$.

  $$
  \mathcal{P}_\text{J} = R_\ell \times \left(\frac{\mathcal{P}}{U}\right)^2 = \frac{R_\ell\,\mathcal{P}^2}{U^2}.
  $$

  > **3. Démarche.** Application numérique pour chaque tension.

  | $U$ | $400$ V | $20$ kV | $400$ kV |
  | --- | --- | --- | --- |
  | $I$ | $2\,500$ A | $50$ A | $2,5$ A |
  | $\mathcal{P}_\text{J}$ | $31$ MW | $12,5$ kW | $31$ W |
  | $\dfrac{\mathcal{P}_\text{J}}{\mathcal{P}}$ | $31$ fois $\mathcal{P}$ ! | $1,25$ % | $0,003$ % |

  À $400$ V, le résultat est absurde : les pertes dépasseraient la puissance transportée. Cela signifie que ce transport est impossible : la ligne absorberait tout et la ville ne recevrait presque rien (et le modèle $\mathcal{P} = U\,I$ à l’arrivée ne tient plus). À $20$ kV, les pertes sont modestes ; à $400$ kV, elles sont négligeables.

  > **4. Démarche.** $\mathcal{P}_\text{J}$ est proportionnelle à $\dfrac{1}{U^2}$.

  Multiplier $U$ par $10$ divise $U^2$ par $100$ : les pertes sont divisées par $100$.

  > **5. Démarche.** On écrit $R_\ell\,I^2 \leq 0,01\,\mathcal{P}$, avec $I = 50$ A.

  $$
  R_\ell \leq \frac{0,01 \times 1,0 \times 10^{6}}{50^2} = 4,0\ \Omega.
  $$

  > **6. Démarche.** $S = \dfrac{\rho_\text{e}\,L}{R}$ ; la section minimale correspond à la résistance maximale. Sous $400$ V, l’intensité est $50$ fois plus grande, la résistance permise $2\,500$ fois plus petite.

  $$
  S_\text{min} = \frac{1,7 \times 10^{-8} \times 20 \times 10^{3}}{4,0} = 8,5 \times 10^{-5}\ \text{m}^2 = 85\ \text{mm}^2.
  $$

  Sous $400$ V : $I = 2\,500$ A, $R_\ell \leq \dfrac{10^{4}}{2\,500^2} = 1,6 \times 10^{-3}$ Ω, et $S_\text{min} = \dfrac{1,7 \times 10^{-8} \times 2,0 \times 10^{4}}{1,6 \times 10^{-3}} \approx 0,21$ m², soit $2,1 \times 10^{5}$ mm² : un câble d’environ $50$ cm de diamètre. C’est irréalisable.

  > **7. Démarche.** Volume du câble : $L \times S$ ; masse : $\rho \times L \times S$.

  - Sous $20$ kV : $m = 8\,960 \times 2,0 \times 10^{4} \times 8,5 \times 10^{-5} \approx 1,5 \times 10^{4}$ kg, soit $15$ tonnes de cuivre.
  - Sous $400$ V : $m = 8\,960 \times 2,0 \times 10^{4} \times 0,21 \approx 3,8 \times 10^{7}$ kg, soit $38\,000$ tonnes.

  > **8. Démarche.** On pense à la sécurité et à l’isolation.

  Une très haute tension est dangereuse : un arc électrique peut se former à travers l’air sur plusieurs mètres. Les lignes doivent être très isolées et placées en hauteur, loin des habitations. On transporte donc l’énergie à très haute tension, puis des transformateurs abaissent la tension par étapes, jusqu’à $230$ V dans les habitations.

  **À retenir.** À puissance transportée fixée, l’intensité est inversement proportionnelle à la tension, et les pertes par effet Joule $R\,I^2$ sont inversement proportionnelles au carré de la tension. Transporter l’énergie en haute tension réduit considérablement les pertes et la quantité de métal nécessaire.
---
