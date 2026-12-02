---
titre: Permutations et anagrammes
type: application
notion: Arrangements et permutations
difficulte: Moyen
ordre: 6

enonce: |
  1. Six amis s’installent sur un banc de six places.
     1. De combien de façons peuvent-ils s’asseoir ?
     2. Deux d’entre eux, Inès et Tom, veulent être côte à côte. Combien de placements respectent ce souhait ?
  2. Combien d’anagrammes (mots formés avec exactement les mêmes lettres, qu’ils aient un sens ou non) possède le mot PROBA ? Combien d’entre elles commencent par une voyelle ?
  3. On s’intéresse aux anagrammes du mot ANANAS. On numérote provisoirement les lettres identiques : $\mathrm{A_1N_1A_2N_2A_3S}$.
     1. Combien de mots peut-on former avec ces six lettres numérotées ?
     2. Combien de mots numérotés donnent le même mot une fois les numéros effacés ?
     3. En déduire le nombre d’anagrammes du mot ANANAS.
  4. Un ordinateur affiche une permutation de $10$ objets par seconde. Combien de jours lui faut-il pour les afficher toutes ?

indices:
  - |
    Ranger $n$ objets distincts dans un ordre : $n!$ façons. Pour la question 1.b, considère Inès et Tom comme un seul « bloc » à placer parmi les autres, puis compte l’ordre à l’intérieur du bloc.
  - |
    Question 3 : un mot comme ANANAS correspond à toutes les façons de répartir les numéros des A ($3!$) et ceux des N ($2!$) entre leurs places.

correction: |
  > **1. Démarche.** Un placement est une façon de ranger les six personnes : c’est une permutation. Pour la contrainte, on regroupe Inès et Tom en un bloc.

  1. $6! = 720$ placements.
  2. Le bloc « Inès et Tom » et les $4$ autres amis forment $5$ « objets » à ranger : $5! = 120$ façons. Dans le bloc, Inès peut être à gauche ou à droite de Tom : $2$ façons. Total : $120 \times 2 = 240$ placements.

  > **2. Démarche.** Les cinq lettres de PROBA sont distinctes : une anagramme est une permutation de ces lettres. Pour la contrainte, on choisit d’abord la première lettre.

  $5! = 120$ anagrammes. Pour commencer par une voyelle, on choisit la première lettre parmi O et A ($2$ choix), puis on range les $4$ autres lettres ($4! = 24$ façons) : $2 \times 24 = 48$ anagrammes.

  > **3. Démarche.** Avec des lettres numérotées, toutes distinctes, on sait compter (permutations). On regarde ensuite combien de mots numérotés se confondent quand on efface les numéros, et on divise.

  1. Les six lettres numérotées sont distinctes : $6! = 720$ mots.
  2. Fixons un mot, par exemple ANANAS. Les trois A occupent trois places : on peut y répartir les numéros $1$, $2$, $3$ de $3! = 6$ façons. De même, les numéros des deux N se répartissent de $2! = 2$ façons. Chaque mot correspond donc à $6 \times 2 = 12$ mots numérotés.
  3. Le nombre d’anagrammes est $\dfrac{720}{12} = 60$.

  > **4. Démarche.** On calcule le nombre de permutations, puis on convertit des secondes en jours.

  $10! = 3\,628\,800$ permutations, donc $3\,628\,800$ secondes. Un jour dure $86\,400$ secondes, d’où $\dfrac{3\,628\,800}{86\,400} = 42$ jours.

  **À retenir.** Ranger $n$ objets distincts : $n!$ façons. Avec des objets identiques, on compte comme s’ils étaient distincts, puis on divise par le nombre de façons de permuter les objets identiques entre eux.
---
