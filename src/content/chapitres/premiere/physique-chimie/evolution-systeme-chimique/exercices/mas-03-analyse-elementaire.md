---
titre: Retrouver une formule en brûlant un échantillon
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 3
enonce: |
  Pour déterminer la formule d’une espèce organique inconnue, contenant uniquement des atomes de carbone, d’hydrogène et d’oxygène, un chimiste brûle complètement un échantillon de masse $m = 0,300$ g dans un excès de dioxygène. Tout le carbone se retrouve dans le dioxyde de carbone, et tout l’hydrogène dans l’eau. Il recueille :

  - $0,440$ g de dioxyde de carbone $\mathrm{CO_2}$ (piégé et pesé) ;
  - $0,180$ g d’eau $\mathrm{H_2O}$ (piégée et pesée).

  Données : $M(\mathrm{H}) = 1,0$ g·mol⁻¹ ; $M(\mathrm{C}) = 12,0$ g·mol⁻¹ ; $M(\mathrm{O}) = 16,0$ g·mol⁻¹.

  **Partie A. Les éléments de l’échantillon**

  1. Calculer la quantité de matière de dioxyde de carbone formé. En déduire la quantité de matière d’atomes de carbone, puis la masse de carbone contenue dans l’échantillon.
  2. Faire de même pour l’hydrogène, à partir de l’eau.
  3. Pourquoi ne peut-on pas déterminer la masse d’oxygène de l’échantillon à partir du dioxyde de carbone et de l’eau ? La déterminer autrement, puis calculer la quantité de matière d’atomes d’oxygène.
  4. En déduire que la formule de l’espèce est de la forme $\left(\mathrm{CH_2O}\right)_k$, avec $k$ entier.

  **Partie B. La formule exacte**

  Une autre expérience montre que la masse molaire de l’espèce est voisine de $180$ g·mol⁻¹.

  5. Déterminer $k$ et la formule brute de l’espèce. Proposer un nom.
  6. Écrire l’équation de sa combustion complète.
  7. Calculer la masse de dioxygène consommée, et vérifier la conservation de la masse au cours de la transformation.
  8. Un étudiant brûle un autre échantillon de $0,300$ g de la même espèce et obtient $0,450$ g de dioxyde de carbone et $0,180$ g d’eau. Montrer que ces résultats sont incompatibles avec la formule trouvée. En supposant qu’une seule des deux pesées est fausse, laquelle est-ce ?
indices:
  - |
    Piste générale : la conservation des éléments est la clé. Une molécule de $\mathrm{CO_2}$ contient un atome de carbone, une molécule de $\mathrm{H_2O}$ contient deux atomes d’hydrogène. Une partie de l’oxygène des produits vient du dioxygène, pas de l’échantillon.
  - |
    Plus précis : $n(\mathrm{C}) = n(\mathrm{CO_2}) = 1,00 \times 10^{-2}$ mol, $n(\mathrm{H}) = 2\,n(\mathrm{H_2O}) = 2,00 \times 10^{-2}$ mol ; la masse d’oxygène est $m - m(\mathrm{C}) - m(\mathrm{H})$. Pour la question 8, compare le rapport $\dfrac{n(\mathrm{C})}{n(\mathrm{H})}$ obtenu à celui de la formule, et regarde les masses de $\mathrm{C}$, $\mathrm{H}$, $\mathrm{O}$.
correction: |
  > **1. Démarche.** $n = \dfrac{m}{M}$ pour le $\mathrm{CO_2}$ ; chaque molécule contient un atome de carbone, qui venait de l’échantillon.

  $M(\mathrm{CO_2}) = 12,0 + 2 \times 16,0 = 44,0$ g·mol⁻¹, donc $n(\mathrm{CO_2}) = \dfrac{0,440}{44,0} = 1,00 \times 10^{-2}$ mol. Tout le carbone de l’échantillon se retrouve dans le $\mathrm{CO_2}$, et chaque molécule en contient un atome : $n(\mathrm{C}) = 1,00 \times 10^{-2}$ mol, et $m(\mathrm{C}) = 1,00 \times 10^{-2} \times 12,0 = 0,120$ g.

  > **2. Démarche.** Même méthode avec l’eau, en tenant compte des deux atomes d’hydrogène par molécule.

  $M(\mathrm{H_2O}) = 18,0$ g·mol⁻¹, donc $n(\mathrm{H_2O}) = \dfrac{0,180}{18,0} = 1,00 \times 10^{-2}$ mol, et $n(\mathrm{H}) = 2 \times 1,00 \times 10^{-2} = 2,00 \times 10^{-2}$ mol, soit $m(\mathrm{H}) = 2,00 \times 10^{-2} \times 1,0 = 0,020$ g.

  > **3. Démarche.** L’oxygène des produits a deux origines ; on utilise plutôt la masse totale de l’échantillon.

  L’oxygène du $\mathrm{CO_2}$ et de l’eau provient à la fois de l’échantillon et du dioxygène, en proportions inconnues : on ne peut pas en déduire l’oxygène de l’échantillon. Mais l’échantillon ne contient que $\mathrm{C}$, $\mathrm{H}$ et $\mathrm{O}$, donc

  $$
  m(\mathrm{O}) = m - m(\mathrm{C}) - m(\mathrm{H}) = 0,300 - 0,120 - 0,020 = 0,160\ \text{g}, \qquad n(\mathrm{O}) = \frac{0,160}{16,0} = 1,00 \times 10^{-2}\ \text{mol}.
  $$

  > **4. Démarche.** Les quantités de matière d’atomes sont dans les mêmes proportions que les nombres d’atomes dans une molécule.

  $n(\mathrm{C}) : n(\mathrm{H}) : n(\mathrm{O}) = 1,00 : 2,00 : 1,00$, donc une molécule contient deux fois plus d’atomes d’hydrogène que d’atomes de carbone, et autant d’atomes d’oxygène que de carbone. Sa formule est de la forme $\mathrm{C}_k\mathrm{H}_{2k}\mathrm{O}_k = \left(\mathrm{CH_2O}\right)_k$.

  > **5. Démarche.** On compare la masse molaire du motif $\mathrm{CH_2O}$ à $180$ g·mol⁻¹.

  $M(\mathrm{CH_2O}) = 12,0 + 2,0 + 16,0 = 30,0$ g·mol⁻¹, donc $k = \dfrac{180}{30,0} = 6$. La formule brute est $\mathrm{C_6H_{12}O_6}$ : c’est par exemple le glucose (ou un autre sucre de même formule, comme le fructose).

  > **6. Démarche.** On ajuste $\mathrm{C}$, puis $\mathrm{H}$, puis $\mathrm{O}$.

  $$
  \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \longrightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}.
  $$

  Vérification de l’oxygène : $6 + 12 = 18$ à gauche, $12 + 6 = 18$ à droite.

  > **7. Démarche.** Quantité de matière d’échantillon, puis proportions de l’équation ; enfin on compare les masses avant et après.

  $n = \dfrac{0,300}{180} \approx 1,67 \times 10^{-3}$ mol, donc $n(\mathrm{O_2}) = 6n = 1,00 \times 10^{-2}$ mol et $m(\mathrm{O_2}) = 1,00 \times 10^{-2} \times 32,0 = 0,320$ g.

  Masse des réactifs consommés : $0,300 + 0,320 = 0,620$ g ; masse des produits : $0,440 + 0,180 = 0,620$ g. La masse est conservée.

  > **8. Démarche.** On calcule les masses de produits attendues pour $0,300$ g de $\mathrm{C_6H_{12}O_6}$, ou on compare les proportions $n(\mathrm{H}) = 2\,n(\mathrm{C})$ imposées par la formule.

  Avec ces mesures, $n(\mathrm{C}) = \dfrac{0,450}{44,0} \approx 1,02 \times 10^{-2}$ mol et $n(\mathrm{H}) = 2,00 \times 10^{-2}$ mol : on n’a plus $n(\mathrm{H}) = 2\,n(\mathrm{C})$, ce qui est incompatible avec la formule $\mathrm{C_6H_{12}O_6}$.

  D’après les questions 1 à 7, $0,300$ g de cette espèce donnent exactement $0,440$ g de $\mathrm{CO_2}$ et $0,180$ g d’eau. La masse d’eau mesurée est la bonne : c’est la pesée du dioxyde de carbone qui est fausse ($0,450$ g au lieu de $0,440$ g). Par exemple, du $\mathrm{CO_2}$ de l’air a pu être piégé en plus.

  **À retenir.** Au cours d’une transformation chimique, les éléments se conservent : on suit chaque élément de l’échantillon jusqu’aux produits. Un élément présent aussi dans un réactif ajouté (ici l’oxygène) se détermine par différence de masse.
---
