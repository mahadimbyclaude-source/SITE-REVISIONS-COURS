---
titre: L’effet Joule dans une rallonge
type: application
notion: Puissance et effet Joule
difficulte: Moyen
ordre: 9

enonce: |
  Un radiateur de $2\,000$ W, prévu pour $230$ V, est branché au bout d’une rallonge de $25$ m. La rallonge contient deux fils de cuivre (aller et retour) de section $1,5$ mm².

  Donnée : un fil de longueur $L$ et de section $S$ a une résistance $R = \dfrac{\rho\,L}{S}$, avec $\rho = 1,7 \times 10^{-8}$ Ω·m pour le cuivre.

  1. Calculer la résistance totale des fils de la rallonge (aller et retour).
  2. Calculer l’intensité du courant dans le radiateur (on néglige la rallonge pour ce calcul).
  3. Calculer la puissance perdue par effet Joule dans la rallonge, et la chute de tension qu’elle provoque.
  4. Reprendre le calcul de la puissance perdue avec une rallonge de section $2,5$ mm². Conclure.

indices:
  - |
    La longueur de fil parcourue par le courant est $2 \times 25 = 50$ m. Penser à convertir les mm² en m² : $1$ mm² $= 10^{-6}$ m².
  - |
    $I = \dfrac{P}{U}$, puis $P_\text{Joule} = R\,I^2$ et $\Delta U = R\,I$.

correction: |
  > **1. Démarche.** $R = \dfrac{\rho\,L}{S}$ avec $L = 50$ m et $S = 1,5 \times 10^{-6}$ m².

  $R = \dfrac{1,7 \times 10^{-8} \times 50}{1,5 \times 10^{-6}} \approx 0,57$ Ω.

  > **2. Démarche.** $P = U\,I$.

  $I = \dfrac{2\,000}{230} \approx 8,7$ A.

  > **3. Démarche.** $P_\text{Joule} = R\,I^2$ et $\Delta U = R\,I$.

  $P_\text{Joule} = 0,57 \times 8,7^2 \approx 43$ W, et $\Delta U = 0,57 \times 8,7 \approx 4,9$ V : le radiateur ne reçoit que $225$ V environ, et la rallonge chauffe.

  > **4. Démarche.** La résistance est inversement proportionnelle à la section.

  $R = \dfrac{1,7 \times 10^{-8} \times 50}{2,5 \times 10^{-6}} = 0,34$ Ω et $P_\text{Joule} = 0,34 \times 8,7^2 \approx 26$ W. Une section plus grande réduit les pertes et l’échauffement : pour les appareils puissants, on utilise des câbles plus gros (et on déroule entièrement une rallonge enroulée, qui sinon évacue mal la chaleur).

  **À retenir.** Les pertes Joule dans un câble valent $R\,I^2$ : elles augmentent avec la longueur et l’intensité, et diminuent quand la section augmente.
---
