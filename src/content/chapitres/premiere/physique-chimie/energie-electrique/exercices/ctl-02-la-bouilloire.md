---
titre: La bouilloire
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - energie-electrique
ordre: 2

enonce: |
  Une bouilloire porte les indications « $230$ V – $2\,200$ W ». On y fait chauffer $1,0$ L d’eau ($1,0$ kg), de $20$ °C jusqu’à l’ébullition ($100$ °C).

  Données : il faut $4\,180$ J pour élever de $1$ °C la température de $1$ kg d’eau ; prix de l’électricité : $0,25$ € par kWh.

  1. Calculer l’intensité du courant qui traverse la bouilloire et la résistance de son élément chauffant.
  2. Sous quelle forme l’élément chauffant convertit-il l’énergie électrique ? Comment s’appelle cet effet ?
  3. Calculer l’énergie nécessaire pour porter l’eau de $20$ °C à $100$ °C.
  4. Si toute l’énergie électrique servait à chauffer l’eau, quelle serait la durée de chauffage ?
  5. En réalité, l’eau bout au bout de $3$ min $10$ s. Calculer l’énergie électrique consommée, puis le rendement de la bouilloire. Où est passée l’énergie perdue ?
  6. Calculer le coût de cette opération.
  7. Pour une tasse de thé, il suffit de $0,25$ L d’eau. Quelle énergie économise-t-on en ne faisant chauffer que ce volume, avec le même rendement ?

indices:
  - |
    $I = \dfrac{\mathcal{P}}{U}$ et $R = \dfrac{U}{I}$.
  - |
    L’énergie nécessaire vaut $4\,180 \times m \times \Delta\theta$, avec $m$ en kg et $\Delta\theta$ la hausse de température en °C.
  - |
    Rendement : $\eta = \dfrac{\mathcal{E}_\text{utile}}{\mathcal{E}_\text{reçue}}$ ; l’énergie utile est celle reçue par l’eau.

correction: |
  > **Démarche générale.** On compare l’énergie électrique reçue par la bouilloire, $\mathcal{P}\,\Delta t$, à l’énergie réellement reçue par l’eau, pour en déduire le rendement.

  > **1. Démarche.** On utilise $\mathcal{P} = U\,I$, puis la loi d’Ohm.

  $$
  I = \frac{2\,200}{230} \approx 9,6\ \text{A}, \qquad R = \frac{230}{9,57} \approx 24\ \Omega
  $$

  > **2. Démarche.** L’élément chauffant est un conducteur ohmique.

  Il convertit toute l’énergie électrique reçue en énergie **thermique** : c’est l’**effet Joule**.

  > **3. Démarche.** On applique la donnée avec $m = 1,0$ kg et $\Delta\theta = 80$ °C.

  $$
  \mathcal{E}_\text{eau} = 4\,180 \times 1,0 \times 80 \approx 3,34 \times 10^{5}\ \text{J}
  $$

  > **4. Démarche.** $\Delta t = \dfrac{\mathcal{E}}{\mathcal{P}}$.

  $$
  \Delta t = \frac{3,34 \times 10^{5}}{2\,200} \approx 152\ \text{s}, \quad \text{soit environ } 2\ \text{min}\ 32\ \text{s}
  $$

  > **5. Démarche.** On calcule l’énergie électrique avec la durée réelle ($190$ s), puis le rendement.

  $$
  \mathcal{E}_\text{reçue} = 2\,200 \times 190 = 4,18 \times 10^{5}\ \text{J}, \qquad \eta = \frac{3,34 \times 10^{5}}{4,18 \times 10^{5}} \approx 0,80
  $$

  Environ $20$ % de l’énergie n’a pas chauffé l’eau : elle a chauffé la bouilloire elle-même et l’air ambiant, et une partie a servi à vaporiser un peu d’eau.

  > **6. Démarche.** On convertit l’énergie en kWh, puis on multiplie par le prix.

  $\mathcal{E} = \dfrac{4,18 \times 10^{5}}{3,6 \times 10^{6}} \approx 0,116$ kWh, d’où un coût de $0,116 \times 0,25 \approx 0,029$ €, soit environ $3$ centimes.

  > **7. Démarche.** L’énergie nécessaire est proportionnelle à la masse d’eau.

  Avec quatre fois moins d’eau, il faut quatre fois moins d’énergie : environ $\dfrac{4,18 \times 10^{5}}{4} \approx 1,0 \times 10^{5}$ J. On économise donc environ $3,1 \times 10^{5}$ J à chaque tasse, soit les trois quarts de l’énergie.

  **À retenir.** L’énergie électrique consommée vaut $\mathcal{P}\,\Delta t$ ; le rendement la compare à l’énergie réellement utile. Même un appareil qui convertit tout en chaleur a un rendement inférieur à $1$ si une partie de cette chaleur ne va pas là où on la veut.
---
