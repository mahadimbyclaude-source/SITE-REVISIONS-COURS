---
titre: Des panneaux sur le toit
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - lunette-et-photons
ordre: 3

enonce: |
  Une famille veut équiper son toit de panneaux photovoltaïques en silicium (énergie de gap $1,12$ eV). Chaque panneau a une surface de $1,7$ m² et un rendement de $20$ %. $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  **Partie A. Le photon et la cellule**

  1. On modélise la lumière solaire par des photons de $550$ nm. Calculer leur énergie en eV.
  2. Sous un éclairement de $1\,000$ W·m⁻², combien de photons un panneau reçoit-il par seconde ?
  3. Quelle est la puissance électrique d’un panneau dans ces conditions ?
  4. Citer deux raisons pour lesquelles le rendement est bien inférieur à $100$ %.

  **Partie B. Le projet**

  5. Le toit reçoit au cours d’une année $1\,200$ kWh par mètre carré. Calculer l’énergie électrique produite par un panneau en un an.
  6. La famille consomme $4\,500$ kWh par an. Combien de panneaux faut-il pour couvrir cette consommation sur l’année ?
  7. Pourquoi cela ne suffit-il pas à rendre la maison autonome ?

indices:
  - |
    $N = \dfrac{P_\text{lum}}{E_\text{photon}}$ avec $E_\text{photon}$ en joules.
  - |
    $E_\text{élec} = \eta \times E_\text{lum}$.

correction: |
  > **1. Démarche.** $E = \dfrac{h\,c}{\lambda}$.

  $E \approx 3,6 \times 10^{-19}$ J, soit $2,26$ eV.

  > **2. Démarche.** $P_\text{lum} = 1\,700$ W.

  $N = \dfrac{1\,700}{3,62 \times 10^{-19}} \approx 4,7 \times 10^{21}$ photons par seconde.

  > **3. Démarche.** $P = 0,20 \times 1\,700$.

  $P = 340$ W.

  > **4. Démarche.** Pertes.

  Les photons d’énergie inférieure au gap (infrarouge lointain) ne sont pas absorbés ; l’énergie des photons au-delà du gap est en partie perdue sous forme thermique ; une partie de la lumière est réfléchie.

  > **5. Démarche.** $E = 0,20 \times 1,7 \times 1\,200$.

  $E \approx 4,1 \times 10^{2}$ kWh.

  > **6. Démarche.** $\dfrac{4\,500}{408}$.

  $11,0$ : il faut $11$ panneaux (environ $19$ m²).

  > **7. Démarche.** Production et consommation dans le temps.

  La production est nulle la nuit et faible en hiver, alors que la consommation est souvent maximale à ces moments : il faudrait stocker l’énergie (batteries) ou rester relié au réseau.

  **À retenir.** Le rendement d’une cellule photovoltaïque est limité par le gap du semi-conducteur ; le dimensionnement se fait en énergie annuelle.
---
