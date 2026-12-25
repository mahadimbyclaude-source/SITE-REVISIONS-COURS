---
titre: Nés le même mois
type: olympiade
theme: Probabilités
difficulte: Moyen
duree_estimee: 25
ordre: 4
enonce: |
  On suppose que chaque personne a la même probabilité d’être née dans chacun des $12$ mois de l’année, et que les mois de naissance de personnes différentes sont indépendants.

  1. Combien de personnes faut-il réunir pour être **certain** que deux d’entre elles sont nées le même mois ? Et pour être certain que trois d’entre elles sont nées le même mois ?
  2. On réunit $3$ personnes. Montrer que la probabilité qu’elles soient nées trois mois différents est $\dfrac{12 \times 11 \times 10}{12^3}$.
  3. En déduire la probabilité que, parmi $3$ personnes, au moins deux soient nées le même mois.
  4. Quel est le plus petit nombre de personnes pour que cette probabilité dépasse $\dfrac{1}{2}$ ?
indices:
  - |
    Piste générale : « être certain » et « avoir plus d’une chance sur deux » sont deux questions très différentes. La première utilise le principe des tiroirs, l’autre un calcul de probabilité.
  - |
    Plus précis : interroge les personnes l’une après l’autre. La deuxième a $11$ mois possibles sur $12$ pour ne pas tomber sur le mois de la première. Combien pour la troisième ?
correction: |
  > **1. Démarche.** On utilise le principe des tiroirs. Les tiroirs sont les $12$ mois.

  **Étape 1 : deux personnes.** Avec $12$ personnes, il peut y en avoir une par mois. Avec $13$ personnes pour $12$ mois, deux sont nées le même mois.

  **Étape 2 : trois personnes.** Avec $24$ personnes, il peut y en avoir exactement deux par mois. Avec une de plus, un mois en contient au moins trois.

  **Conclusion.** Il faut $13$ personnes dans le premier cas et $25$ dans le second.

  > **2. Démarche.** On compte tous les choix de mois possibles, puis ceux où les trois mois sont différents.

  **Étape 1 : tous les cas.** Chaque personne a $12$ mois possibles : il y a $12 \times 12 \times 12 = 12^3$ choix, tous aussi probables.

  **Étape 2 : trois mois différents.** La première personne a $12$ possibilités, la deuxième $11$ et la troisième $10$.

  **Conclusion.** La probabilité est $\dfrac{12 \times 11 \times 10}{12^3}$.

  > **3. Démarche.** « Au moins deux nées le même mois » est le contraire de « toutes nées des mois différents ».

  $$
  \begin{aligned}
  1 - \frac{12 \times 11 \times 10}{12^3} &= 1 - \frac{110}{144} \\
  &= \frac{34}{144} \\
  &= \frac{17}{72} \\
  &\approx 0{,}24
  \end{aligned}
  $$

  **Conclusion.** Avec $3$ personnes, la probabilité est $\dfrac{17}{72}$, soit environ $0{,}24$.

  > **4. Démarche.** On ajoute des personnes une par une. À chaque fois, on multiplie la probabilité que tous les mois soient différents par la fraction de mois encore libres.

  **Étape 1 : avec $4$ personnes.** Il reste $9$ mois libres pour la quatrième :

  $$
  \begin{aligned}
  1 - \frac{110}{144} \times \frac{9}{12} &= 1 - \frac{55}{96} \\
  &\approx 0{,}43
  \end{aligned}
  $$

  **Étape 2 : avec $5$ personnes.** Il reste $8$ mois libres pour la cinquième :

  $$
  \begin{aligned}
  1 - \frac{55}{96} \times \frac{8}{12} &= 1 - \frac{55}{144} \\
  &\approx 0{,}62
  \end{aligned}
  $$

  **Conclusion.** Il suffit de $5$ personnes pour que la probabilité dépasse $\dfrac{1}{2}$, et $4$ ne suffisent pas.

  **À retenir.** Il faut $13$ personnes pour une **certitude**, mais seulement $5$ pour avoir plus d’une chance sur deux. Les coïncidences sont bien plus fréquentes qu’on ne l’imagine : le nombre de paires de personnes augmente très vite.
---
