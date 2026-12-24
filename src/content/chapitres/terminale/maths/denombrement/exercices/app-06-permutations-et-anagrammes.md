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

  **1.a.** On range $6$ personnes distinctes sur $6$ places : $6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720$ placements.

  **1.b.** **Étape 1 : le bloc.** Inès et Tom sont côte à côte : on les considère comme un seul « objet ». Avec les $4$ autres amis, il y a $5$ objets à ranger : $5! = 120$ façons.

  **Étape 2 : dans le bloc.** Inès est à gauche de Tom, ou à droite : $2$ façons.

  **Étape 3 : produit.** $120 \times 2 = 240$.

  **Conclusion.** Il y a $720$ placements en tout, dont $240$ où Inès et Tom sont côte à côte.

  > **2. Démarche.** Les cinq lettres de PROBA sont distinctes : une anagramme est une permutation de ces lettres. Pour la contrainte, on choisit d’abord la première lettre.

  **Étape 1 : toutes les anagrammes.** On range $5$ lettres distinctes : $5! = 120$.

  **Étape 2 : première lettre.** Les voyelles sont O et A : $2$ choix.

  **Étape 3 : autres lettres.** On range les $4$ lettres restantes : $4! = 24$ façons. Donc $2 \times 24 = 48$.

  **Conclusion.** PROBA a $120$ anagrammes, dont $48$ commencent par une voyelle.

  > **3. Démarche.** Avec des lettres numérotées, toutes distinctes, on sait compter (permutations). On regarde ensuite combien de mots numérotés se confondent quand on efface les numéros, et on divise.

  **3.a.** Les six lettres numérotées sont distinctes : on peut former $6! = 720$ mots.

  **3.b.** On fixe un mot, par exemple ANANAS.

  - Les trois A occupent trois places : on y répartit les numéros $1$, $2$, $3$ de $3! = 6$ façons.
  - Les deux N occupent deux places : on y répartit les numéros $1$, $2$ de $2! = 2$ façons.

  Chaque mot correspond donc à $6 \times 2 = 12$ mots numérotés.

  **3.c.** Chaque anagramme a été comptée $12$ fois : $\dfrac{720}{12} = 60$.

  **Conclusion.** Le mot ANANAS possède $60$ anagrammes.

  > **4. Démarche.** On calcule le nombre de permutations, puis on convertit des secondes en jours.

  **Étape 1 : nombre de permutations.** $10! = 3\,628\,800$, donc il faut $3\,628\,800$ secondes.

  **Étape 2 : conversion.** Un jour dure $24 \times 60 \times 60 = 86\,400$ secondes, et $\dfrac{3\,628\,800}{86\,400} = 42$.

  **Conclusion.** Il faut $42$ jours à l’ordinateur.

  **À retenir.** Ranger $n$ objets distincts : $n!$ façons. Avec des objets identiques, on compte comme s’ils étaient distincts, puis on divise par le nombre de façons de permuter les objets identiques entre eux.
---
