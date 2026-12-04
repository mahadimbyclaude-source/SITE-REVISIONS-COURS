---
titre: Détartrer une bouilloire
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 1

enonce: |
  Le fond d’une bouilloire est recouvert de $5,00$ g de tartre, constitué de carbonate de calcium $\mathrm{CaCO_3}$. Pour l’éliminer, on utilise une solution détartrante qui contient des ions $\mathrm{H^+}$ à la concentration $C = 1,00$ mol·L⁻¹. Le tartre disparaît en produisant un dégagement gazeux :

  $$
  \mathrm{CaCO_3} + \ldots\,\mathrm{H^+} \to \mathrm{Ca^{2+}} + \mathrm{CO_2} + \mathrm{H_2O}
  $$

  Données : $M(\mathrm{CaCO_3}) = 100,1$ g·mol⁻¹ ; $M(\mathrm{CO_2}) = 44,0$ g·mol⁻¹ ; $V_\mathrm{m} = 24,0$ L·mol⁻¹. La transformation est totale.

  1. Compléter l’équation de la réaction et vérifier qu’elle est ajustée.
  2. Calculer la quantité de carbonate de calcium à éliminer.
  3. Quel volume minimal de solution détartrante faut-il verser pour éliminer tout le tartre ?
  4. On verse en réalité $250$ mL de solution détartrante.

     a. Construire le tableau d’avancement et déterminer le réactif limitant.

     b. Donner la composition de l’état final.

  5. Calculer le volume de dioxyde de carbone dégagé, puis sa masse.
  6. Calculer la concentration des ions calcium dans la solution finale (on considère que son volume reste égal à $250$ mL).

indices:
  - |
    Il faut $2$ atomes H à droite (dans l’eau) : le coefficient de $\mathrm{H^+}$ est $2$. Vérifie aussi les charges.
  - |
    Le volume minimal correspond à un mélange stœchiométrique : $n(\mathrm{H^+}) = 2\,n(\mathrm{CaCO_3})$. Pour la question 4, compare $\dfrac{n_\mathrm{i}(\mathrm{CaCO_3})}{1}$ et $\dfrac{n_\mathrm{i}(\mathrm{H^+})}{2}$.

correction: |
  > **1. Démarche.** On compte les atomes de chaque élément et les charges des deux côtés de la flèche.

  $$
  \mathrm{CaCO_3} + 2\,\mathrm{H^+} \to \mathrm{Ca^{2+}} + \mathrm{CO_2} + \mathrm{H_2O}
  $$

  Vérification : $1$ Ca, $1$ C, $3$ O et $2$ H de chaque côté ; charge $+2$ de chaque côté.

  > **2. Démarche.** On convertit la masse en quantité de matière.

  $$
  n(\mathrm{CaCO_3}) = \frac{5,00}{100,1} \approx 5,00 \times 10^{-2}\ \text{mol}.
  $$

  > **3. Démarche.** Il faut juste assez d’ions $\mathrm{H^+}$ pour consommer tout le tartre : le mélange doit être stœchiométrique.

  $$
  \frac{n(\mathrm{H^+})}{2} = \frac{5,00 \times 10^{-2}}{1}
  \quad\text{donc}\quad
  n(\mathrm{H^+}) = 0,100\ \text{mol}
  $$

  $$
  V_\text{min} = \frac{n}{C} = \frac{0,100}{1,00} = 0,100\ \text{L} = 100\ \text{mL}.
  $$

  > **4.a. Démarche.** On calcule la quantité d’ions apportée, on remplit le tableau, puis on compare les rapports $\dfrac{n_\mathrm{i}}{a}$.

  $n_\mathrm{i}(\mathrm{H^+}) = 1,00 \times 0,250 = 0,250$ mol.

  <div class="tableau-defilant">

  | État | $x$ (mol) | $n(\mathrm{CaCO_3})$ | $n(\mathrm{H^+})$ | $n(\mathrm{Ca^{2+}})$ | $n(\mathrm{CO_2})$ |
  | --- | --- | --- | --- | --- | --- |
  | Initial | $0$ | $0,0500$ | $0,250$ | $0$ | $0$ |
  | En cours | $x$ | $0,0500 - x$ | $0,250 - 2x$ | $x$ | $x$ |
  | Final | $x_{\max}$ | $0,0500 - x_{\max}$ | $0,250 - 2x_{\max}$ | $x_{\max}$ | $x_{\max}$ |

  </div>

  L’eau, qui est aussi le solvant, n’est pas suivie. Rapports : $0,0500$ pour le carbonate de calcium et $\dfrac{0,250}{2} = 0,125$ pour les ions $\mathrm{H^+}$. Donc $x_{\max} = 0,0500$ mol : le carbonate de calcium est limitant, tout le tartre disparaît.

  > **4.b. Démarche.** On remplace $x$ par $x_{\max}$ dans la ligne « en cours ».

  Plus de tartre ; $0,250 - 0,100 = 0,150$ mol d’ions $\mathrm{H^+}$ restants ; $0,0500$ mol d’ions $\mathrm{Ca^{2+}}$ ; $0,0500$ mol de $\mathrm{CO_2}$.

  > **5. Démarche.** On convertit la quantité de gaz en volume avec $V_\mathrm{m}$, puis en masse avec $M$.

  $$
  V(\mathrm{CO_2}) = 0,0500 \times 24,0 = 1,20\ \text{L}
  \qquad
  m(\mathrm{CO_2}) = 0,0500 \times 44,0 = 2,20\ \text{g}.
  $$

  Ce gaz s’échappe : la masse de la bouilloire et de son contenu diminue de $2,20$ g pendant le détartrage.

  > **6. Démarche.** La concentration est la quantité de matière divisée par le volume de solution, en litres.

  $$
  C(\mathrm{Ca^{2+}}) = \frac{0,0500}{0,250} = 0,200\ \text{mol·L}^{-1}.
  $$

  **À retenir.** Le volume minimal de réactif correspond au mélange stœchiométrique. Si on en met davantage, l’autre réactif devient limitant et l’excès reste dans la solution.
---
