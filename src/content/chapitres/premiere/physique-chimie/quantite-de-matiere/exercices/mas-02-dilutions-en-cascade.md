---
titre: Des dilutions en cascade
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - quantite-de-matiere
  - Fonction logarithme (spé maths)
ordre: 2
enonce: |
  Certaines préparations sont obtenues par une suite de dilutions « au centième » : on prélève $1$ volume de la solution, on le complète à $100$ volumes avec le solvant, on homogénéise, puis on recommence. Une dilution au centième s’appelle une « CH » : une préparation « 5 CH » a subi $5$ dilutions au centième successives.

  On part d’une solution mère de concentration $C_0 = 0,10$ mol·L⁻¹ en une espèce active. Un tube de granules est imprégné de $V = 5,0$ mL de la préparation finale.

  Donnée : $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹.

  **Partie A. Une dilution au centième**

  1. Décrire un protocole précis pour réaliser une dilution au centième à partir de $1,00$ mL de solution, en citant la verrerie utilisée.
  2. Montrer que la concentration après $k$ dilutions au centième est $C_k = \dfrac{C_0}{100^k} = C_0 \times 10^{-2k}$.

  **Partie B. Combien de molécules dans le tube ?**

  3. Exprimer le nombre $N_k$ d’entités de l’espèce active contenues dans les $5,0$ mL d’une préparation « $k$ CH ». Calculer $N_5$, $N_9$ et $N_{12}$.
  4. Déterminer le plus petit entier $k$ tel que $N_k < 1$. On pourra utiliser le logarithme décimal, ou procéder par essais.
  5. Interpréter physiquement le résultat de la question 3 pour $k = 12$.

  **Partie C. Et une préparation « 30 CH » ?**

  6. Quel volume de préparation « 30 CH » faudrait-il, en moyenne, pour y trouver une seule entité de l’espèce active ? Comparer au volume total des océans, environ $1,3 \times 10^{21}$ L.
  7. À chaque dilution, on prélève $1,00$ mL dans une fiole de $100,0$ mL. Une erreur de $1$ % sur le volume prélevé à chaque étape change-t-elle beaucoup la concentration finale après $5$ dilutions ? Calculer le facteur d’erreur dans le pire des cas.
indices:
  - |
    Piste générale : lors d’une dilution, la quantité de matière de soluté se conserve : $C_\text{mère} \times V_\text{prélevé} = C_\text{fille} \times V_\text{fille}$. À chaque CH, la concentration est divisée par $100$. Le nombre d’entités vaut $N = C \times V \times N_\mathrm{A}$, avec $V$ en litres.
  - |
    Plus précis : $N_k = \dfrac{C_0 \times V \times N_\mathrm{A}}{100^k} = \dfrac{3,01 \times 10^{20}}{10^{2k}}$. $N_k < 1$ équivaut à $10^{2k} > 3,01 \times 10^{20}$, soit $2k > 20,48$. Pour la question 7, une erreur de $1$ % en trop multiplie la concentration par $1,01$ à chaque étape.
correction: |
  > **1. Démarche.** Dilution au centième : on prélève avec une pipette jaugée et on complète dans une fiole jaugée de volume $100$ fois plus grand.

  On prélève $1,00$ mL de solution avec une pipette jaugée de $1,00$ mL, munie d’une propipette, et on l’introduit dans une fiole jaugée de $100,0$ mL. On ajoute du solvant jusqu’aux trois quarts, on agite, on complète jusqu’au trait de jauge (bas du ménisque sur le trait), on bouche et on homogénéise en retournant la fiole plusieurs fois.

  > **2. Démarche.** Conservation de la quantité de matière à chaque dilution, puis récurrence.

  Lors d’une dilution au centième, $C_\text{fille} \times 100\,V = C_\text{mère} \times V$, donc $C_\text{fille} = \dfrac{C_\text{mère}}{100}$. Après $k$ dilutions successives, la concentration a été divisée $k$ fois par $100$ : $C_k = \dfrac{C_0}{100^k} = C_0 \times 10^{-2k}$.

  > **3. Démarche.** $n = C \times V$, puis $N = n \times N_\mathrm{A}$, avec $V = 5,0 \times 10^{-3}$ L.

  $$
  N_k = C_k \times V \times N_\mathrm{A} = \frac{0,10 \times 5,0 \times 10^{-3} \times 6,02 \times 10^{23}}{10^{2k}} = \frac{3,01 \times 10^{20}}{10^{2k}}.
  $$

  - $N_5 = 3,01 \times 10^{20 - 10} \approx 3,0 \times 10^{10}$ entités ;
  - $N_9 = 3,01 \times 10^{20 - 18} \approx 3,0 \times 10^{2}$ entités ;
  - $N_{12} = 3,01 \times 10^{20 - 24} \approx 3,0 \times 10^{-4}$.

  > **4. Démarche.** On résout l’inéquation $N_k < 1$ en passant au logarithme décimal (fonction croissante).

  $$
  N_k < 1 \iff 10^{2k} > 3,01 \times 10^{20} \iff 2k > \log\left(3,01 \times 10^{20}\right) \approx 20,48 \iff k > 10,24.
  $$

  Le plus petit entier est $k = 11$ (vérification : $N_{10} \approx 3,0$ et $N_{11} \approx 0,030$).

  > **5. Démarche.** Un « nombre d’entités » inférieur à $1$ est un nombre moyen : on l’interprète comme une probabilité.

  On ne peut pas avoir $3,0 \times 10^{-4}$ molécule : ce nombre est une **moyenne**. Il signifie que, sur environ $\dfrac{1}{3,0 \times 10^{-4}} \approx 3\,300$ tubes préparés de cette façon, un seul contient en moyenne une entité de l’espèce active ; les autres n’en contiennent aucune.

  > **6. Démarche.** On cherche le volume $V'$ tel que $C_{30} \times V' \times N_\mathrm{A} = 1$.

  $C_{30} = 0,10 \times 10^{-60} = 1,0 \times 10^{-61}$ mol·L⁻¹, donc

  $$
  V' = \frac{1}{C_{30} \times N_\mathrm{A}} = \frac{1}{1,0 \times 10^{-61} \times 6,02 \times 10^{23}} \approx 1,7 \times 10^{37}\ \text{L}.
  $$

  C’est environ $\dfrac{1,7 \times 10^{37}}{1,3 \times 10^{21}} \approx 1 \times 10^{16}$ fois le volume de tous les océans de la Terre.

  > **7. Démarche.** Dans le pire des cas, l’erreur se reproduit dans le même sens à chaque étape : les facteurs d’erreur se multiplient.

  Si l’on prélève $1,01$ mL au lieu de $1,00$ mL à chaque étape, chaque dilution multiplie la concentration par $\dfrac{1,01}{100}$ au lieu de $\dfrac{1}{100}$, soit une erreur d’un facteur $1,01$ par étape. Après $5$ dilutions, le facteur est $1,01^5 \approx 1,05$ : une erreur d’environ $5$ %. Les erreurs relatives s’additionnent à peu près, ce qui reste raisonnable ici ; elles ne « explosent » pas, contrairement au nombre d’entités.

  **À retenir.** Lors d’une dilution, la quantité de matière de soluté se conserve : $C_\text{mère} \times V_\text{prélevé} = C_\text{fille} \times V_\text{fille}$. Un nombre moyen d’entités inférieur à $1$ s’interprète comme une probabilité de trouver une entité.
---
