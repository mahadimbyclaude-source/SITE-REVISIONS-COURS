---
titre: Gonfler un airbag
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - quantite-de-matiere
  - Transformation chimique (Seconde)
ordre: 3

enonce: |
  En cas de choc, un airbag se gonfle en quelques millisecondes. Le gaz qui le remplit est du diazote $\mathrm{N_2}$, produit par la décomposition d’un solide, l’azoture de sodium $\mathrm{NaN_3}$. L’équation de la réaction est :

  $$
  2\,\mathrm{NaN_3} \longrightarrow 2\,\mathrm{Na} + 3\,\mathrm{N_2}.
  $$

  Elle signifie que $2$ entités $\mathrm{NaN_3}$ se décomposent en $2$ atomes de sodium et $3$ molécules de diazote.

  Un airbag gonflé a un volume de $60$ L.

  Données : $M(\mathrm{Na}) = 23,0$ g·mol⁻¹ ; $M(\mathrm{N}) = 14,0$ g·mol⁻¹ ; volume molaire $V_\mathrm{m} = 24,0$ L·mol⁻¹ à $20$ °C et $V_\mathrm{m} = 29,0$ L·mol⁻¹ à $80$ °C (sous la pression atmosphérique normale) ; masse volumique de l’azoture de sodium : $\rho = 1,85$ g·cm⁻³.

  **Partie A. La masse d’azoture de sodium nécessaire**

  On suppose d’abord que le diazote est à $20$ °C.

  1. Calculer la quantité de matière de diazote nécessaire pour remplir l’airbag.
  2. En utilisant l’équation de la réaction, montrer que la quantité de matière d’azoture de sodium à décomposer est $n(\mathrm{NaN_3}) = \dfrac{2}{3} \times n(\mathrm{N_2})$, puis la calculer.
  3. Calculer la masse molaire de l’azoture de sodium, puis la masse d’azoture de sodium nécessaire.

  **Partie B. Du solide au gaz**

  4. Calculer le volume occupé par cette masse d’azoture de sodium solide. Combien de fois le volume du gaz produit est-il plus grand que celui du solide de départ ? Expliquer ce résultat à l’échelle des molécules.
  5. En réalité, le gaz est chaud au moment du gonflage, environ $80$ °C. La masse d’azoture de sodium nécessaire est-elle plus grande ou plus petite qu’à la question 3 ? Justifier, puis la calculer.

indices:
  - |
    Pour un gaz, $n = \dfrac{V}{V_\mathrm{m}}$. L’équation se lit en moles comme en entités : $2$ mol de $\mathrm{NaN_3}$ donnent $3$ mol de $\mathrm{N_2}$. Les deux quantités sont proportionnelles, comme dans un tableau de proportionnalité.
  - |
    Une fois $n(\mathrm{NaN_3})$ connu, $m = n \times M$, puis $V = \dfrac{m}{\rho}$ (en cm³, soit en mL). À $80$ °C, une mole de gaz occupe plus de place : faut-il plus ou moins de moles pour remplir les mêmes $60$ L ?

correction: |
  > **1. Démarche.** On connaît le volume d’un gaz et le volume molaire : on divise le volume par le volume d’une mole.

  $$
  n(\mathrm{N_2}) = \frac{V}{V_\mathrm{m}} = \frac{60}{24,0} = 2,5\ \text{mol}.
  $$

  > **2. Démarche.** L’équation donne des proportions entre entités : $2$ entités $\mathrm{NaN_3}$ pour $3$ molécules $\mathrm{N_2}$. En multipliant par $N_\mathrm{A}$, on obtient les mêmes proportions en moles : $2$ mol de $\mathrm{NaN_3}$ donnent $3$ mol de $\mathrm{N_2}$. On écrit un tableau de proportionnalité.

  | $\mathrm{NaN_3}$ décomposé (mol) | $2$ | $\dfrac{2}{3}$ | $\dfrac{2}{3} \times n(\mathrm{N_2})$ |
  | --- | --- | --- | --- |
  | $\mathrm{N_2}$ formé (mol) | $3$ | $1$ | $n(\mathrm{N_2})$ |

  Pour obtenir $1$ mol de diazote, il faut décomposer $\dfrac{2}{3}$ mol d’azoture de sodium, donc pour $n(\mathrm{N_2})$ mol, il en faut $\dfrac{2}{3} \times n(\mathrm{N_2})$ :

  $$
  n(\mathrm{NaN_3}) = \frac{2}{3} \times 2,5 \approx 1,7\ \text{mol}.
  $$

  > **3. Démarche.** Masse molaire d’abord (un atome de sodium et trois atomes d’azote), puis $m = n \times M$ en gardant la valeur non arrondie de $n$.

  $M(\mathrm{NaN_3}) = 23,0 + 3 \times 14,0 = 65,0$ g·mol⁻¹, donc :

  $$
  m = n \times M \approx 1,667 \times 65,0 \approx 1,1 \times 10^{2}\ \text{g}.
  $$

  Il faut environ $110$ g d’azoture de sodium : une petite quantité de solide suffit à gonfler tout l’airbag.

  > **4. Démarche.** La masse volumique relie la masse et le volume du solide : $V = \dfrac{m}{\rho}$. Avec $\rho$ en g·cm⁻³, on obtient des cm³, que l’on convertit en litres pour comparer avec $60$ L.

  $$
  V_\text{solide} = \frac{m}{\rho} \approx \frac{108,3}{1,85} \approx 59\ \text{cm}^3 = 0,059\ \text{L}
  $$

  $$
  \frac{V_\text{gaz}}{V_\text{solide}} \approx \frac{60}{0,0586} \approx 1\,000.
  $$

  Le gaz occupe environ $1\,000$ fois plus de place que le solide de départ. Dans un solide, les entités sont collées les unes aux autres ; dans un gaz, les molécules sont très éloignées les unes des autres et presque tout le volume est vide. C’est pour cela qu’une petite quantité de solide peut produire un très grand volume de gaz.

  > **5. Démarche.** On raisonne avant de calculer : à $80$ °C, le volume molaire est plus grand, donc chaque mole de gaz occupe plus de place. Pour remplir le même volume, il faut moins de moles de diazote, donc moins d’azoture de sodium. On refait ensuite les calculs des questions 1 à 3 avec $V_\mathrm{m} = 29,0$ L·mol⁻¹.

  La masse nécessaire est **plus petite** :

  $$
  n(\mathrm{N_2}) = \frac{60}{29,0} \approx 2,07\ \text{mol}
  $$

  $$
  n(\mathrm{NaN_3}) = \frac{2}{3} \times 2,07 \approx 1,38\ \text{mol}
  $$

  $$
  m \approx 1,38 \times 65,0 \approx 90\ \text{g}.
  $$

  **À retenir.** Pour un gaz, $n = \dfrac{V}{V_\mathrm{m}}$, avec le volume molaire correspondant à la température. Les coefficients d’une équation se lisent en moles : ils donnent les proportions entre les quantités de matière consommées et formées. Un gaz occupe un volume énorme comparé au solide ou au liquide de même quantité de matière.
---
