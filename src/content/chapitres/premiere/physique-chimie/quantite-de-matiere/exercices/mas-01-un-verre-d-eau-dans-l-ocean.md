---
titre: Un verre d’eau dans l’océan
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - quantite-de-matiere
  - Puissances de dix et ordres de grandeur (Seconde)
ordre: 1
enonce: |
  Lord Kelvin aimait poser cette question : si l’on marque toutes les molécules d’un verre d’eau, qu’on vide ce verre dans la mer et qu’on attend que l’eau se mélange parfaitement à tous les océans, combien de molécules marquées retrouvera-t-on dans un verre puisé n’importe où ?

  Données : $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹ ; $M(\mathrm{H_2O}) = 18,0$ g·mol⁻¹ ; masse totale des océans : $1,4 \times 10^{21}$ kg ; masse de l’atmosphère : $5,1 \times 10^{18}$ kg ; masse molaire moyenne de l’air : $29,0$ g·mol⁻¹ ; volume molaire des gaz : $V_\mathrm{m} = 24,0$ L·mol⁻¹. Un verre contient $250$ g d’eau.

  **Partie A. Le verre d’eau**

  1. Calculer la quantité de matière d’eau dans un verre, puis le nombre $N$ de molécules qu’il contient.
  2. Calculer le nombre total $N_\text{océans}$ de molécules d’eau dans les océans.
  3. Après mélange parfait, quelle fraction $f$ des molécules des océans est marquée ? En déduire le nombre de molécules marquées dans un verre puisé au hasard.
  4. Le résultat dépend-il de la taille du verre ? Montrer que le nombre trouvé s’écrit $\dfrac{N^2}{N_\text{océans}}$, et expliquer pourquoi il est si grand alors que la fraction $f$ est minuscule.

  **Partie B. Le dernier souffle de César**

  On raconte qu’à chaque inspiration, nous respirons quelques molécules du dernier souffle de Jules César. On suppose que César a expiré $1,0$ L d’air, que ces molécules se sont réparties uniformément dans toute l’atmosphère (et n’ont pas été détruites), et que nous inspirons $0,50$ L d’air à chaque respiration.

  5. Calculer le nombre de molécules contenues dans le dernier souffle de César, puis le nombre total de molécules de l’atmosphère.
  6. Combien de molécules du dernier souffle de César inspirons-nous à chaque respiration ? Commenter.
  7. Citer au moins deux hypothèses du modèle qui sont discutables.
indices:
  - |
    Piste générale : $n = \dfrac{m}{M}$ puis $N = n \times N_\mathrm{A}$. Attention aux unités : les masses des océans et de l’atmosphère sont données en kilogrammes. Pour un gaz, $n = \dfrac{V}{V_\mathrm{m}}$.
  - |
    Plus précis : la fraction marquée est $f = \dfrac{N}{N_\text{océans}} \approx 1,8 \times 10^{-22}$ ; le verre puisé contient $N$ molécules, dont une fraction $f$ marquée. Pour l’atmosphère, $n = \dfrac{5,1 \times 10^{21}}{29,0}$ mol.
correction: |
  > **1. Démarche.** On calcule la quantité de matière avec la masse molaire, puis on multiplie par la constante d’Avogadro.

  $$
  n = \frac{m}{M} = \frac{250}{18,0} \approx 13,9\ \text{mol}, \qquad N = n \times N_\mathrm{A} \approx 13,89 \times 6,02 \times 10^{23} \approx 8,4 \times 10^{24}.
  $$

  > **2. Démarche.** Même méthode, après conversion de la masse en grammes : $1,4 \times 10^{21}$ kg $= 1,4 \times 10^{24}$ g.

  $$
  n_\text{océans} = \frac{1,4 \times 10^{24}}{18,0} \approx 7,8 \times 10^{22}\ \text{mol}, \qquad N_\text{océans} \approx 7,78 \times 10^{22} \times 6,02 \times 10^{23} \approx 4,7 \times 10^{46}.
  $$

  > **3. Démarche.** La fraction marquée est le rapport du nombre de molécules marquées au nombre total ; un verre puisé contient $N$ molécules, dont une fraction $f$ est marquée.

  $$
  f = \frac{N}{N_\text{océans}} \approx \frac{8,36 \times 10^{24}}{4,68 \times 10^{46}} \approx 1,8 \times 10^{-22}.
  $$

  Le verre puisé contient $N \approx 8,4 \times 10^{24}$ molécules, dont $N \times f \approx 8,36 \times 10^{24} \times 1,79 \times 10^{-22} \approx 1,5 \times 10^{3}$ sont marquées : environ $1\,500$ molécules du verre initial.

  > **4. Démarche.** On écrit le résultat littéralement, avant toute application numérique.

  Le nombre de molécules marquées retrouvées vaut $N \times f = N \times \dfrac{N}{N_\text{océans}} = \dfrac{N^2}{N_\text{océans}}$. Il dépend du verre : avec un verre deux fois plus gros, on marque deux fois plus de molécules et on en puise deux fois plus, donc on en retrouve quatre fois plus.

  La fraction $f$ est minuscule, mais elle est multipliée par $N$, qui est gigantesque : $10^{24}$ multiplié par $10^{-22}$ donne $10^{2}$. C’est l’immensité de la constante d’Avogadro qui rend le résultat surprenant : même l’océan entier ne contient « que » $10^{22}$ fois plus de molécules qu’un verre.

  > **5. Démarche.** Pour le souffle, on utilise le volume molaire ; pour l’atmosphère, la masse et la masse molaire moyenne de l’air.

  $$
  n_\text{souffle} = \frac{V}{V_\mathrm{m}} = \frac{1,0}{24,0} \approx 4,2 \times 10^{-2}\ \text{mol}, \qquad N_\text{souffle} \approx 4,17 \times 10^{-2} \times 6,02 \times 10^{23} \approx 2,5 \times 10^{22}.
  $$

  $$
  n_\text{atm} = \frac{5,1 \times 10^{21}}{29,0} \approx 1,8 \times 10^{20}\ \text{mol}, \qquad N_\text{atm} \approx 1,76 \times 10^{20} \times 6,02 \times 10^{23} \approx 1,1 \times 10^{44}.
  $$

  > **6. Démarche.** Même raisonnement qu’à la partie A : fraction de molécules « de César » dans l’atmosphère, multipliée par le nombre de molécules d’une inspiration.

  La fraction de molécules provenant du souffle de César est $f' = \dfrac{N_\text{souffle}}{N_\text{atm}} \approx \dfrac{2,51 \times 10^{22}}{1,06 \times 10^{44}} \approx 2,4 \times 10^{-22}$. Une inspiration de $0,50$ L contient $\dfrac{0,50}{24,0} \times 6,02 \times 10^{23} \approx 1,25 \times 10^{22}$ molécules, dont environ

  $$
  1,25 \times 10^{22} \times 2,37 \times 10^{-22} \approx 3
  $$

  proviennent du dernier souffle de César. L’ordre de grandeur, quelques molécules, est étonnant mais cohérent avec la partie A.

  > **7. Démarche.** On cherche ce que le modèle suppose sans le dire : mélange, conservation des molécules, état du gaz.

  - Le mélange parfait de tous les océans (ou de toute l’atmosphère) demande des siècles : il n’est pas réalisé partout.
  - Les molécules ne sont pas éternelles : une partie de l’eau s’évapore, est absorbée par des êtres vivants, est décomposée ; le dioxyde de carbone expiré est absorbé par les plantes et les océans.
  - Le volume molaire dépend de la température et de la pression : $24,0$ L·mol⁻¹ n’est qu’une valeur moyenne.

  **À retenir.** Pour compter des entités, on passe toujours par la quantité de matière : $n = \dfrac{m}{M}$ ou $n = \dfrac{V}{V_\mathrm{m}}$, puis $N = n \times N_\mathrm{A}$. Avec des puissances de dix aussi grandes, un résultat littéral comme $\dfrac{N^2}{N_\text{total}}$ aide à comprendre l’ordre de grandeur.
---
