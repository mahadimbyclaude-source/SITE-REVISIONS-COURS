---
titre: Mettre un problème en équations
type: application
notion: Mise en équations
difficulte: Facile
ordre: 10

enonce: |
  1. Dans une basse-cour, il y a des poules et des lapins. On compte $35$ têtes et $94$ pattes. Combien y a-t-il de poules et de lapins ?
  2. Un nombre entier s’écrit avec deux chiffres, dont la somme vaut $11$. Si on échange les deux chiffres, le nombre augmente de $27$. Quel est ce nombre ?

indices:
  - |
    Choisis deux inconnues et traduis chaque phrase par une équation. Pour le nombre, note $a$ le chiffre des dizaines et $b$ celui des unités : le nombre vaut $10a + b$.
  - |
    Basse-cour : $p + \ell = 35$ et $2p + 4\ell = 94$. Nombre : $a + b = 11$ et $(10b + a) - (10a + b) = 27$, qui se simplifie en $b - a = 3$.

correction: |
  > **1. Démarche.** On choisit les inconnues, on traduit les deux informations, puis on résout.

  **Étape 1 : inconnues.** On note $p$ le nombre de poules et $\ell$ le nombre de lapins.

  **Étape 2 : mise en équations.** Chaque animal a une tête. Une poule a $2$ pattes et un lapin en a $4$ :

  $$
  \begin{cases} p + \ell = 35 \\ 2p + 4\ell = 94 \end{cases}
  $$

  **Étape 3 : résolution.** On remplace la seconde équation par $L_2 - 2L_1$ :

  $$
  \iff
  \begin{cases} p + \ell = 35 \\ 2\ell = 24 \end{cases}
  \iff
  \begin{cases} p = 35 - 12 \\ \ell = 12 \end{cases}
  \iff
  \begin{cases} p = 23 \\ \ell = 12 \end{cases}
  $$

  **Conclusion.** Il y a $23$ poules et $12$ lapins.

  *Vérification :* $23 + 12 = 35$ et $2 \times 23 + 4 \times 12 = 46 + 48 = 94$.

  > **2. Démarche.** On écrit le nombre avec ses chiffres, puis on traduit les deux conditions.

  **Étape 1 : inconnues.** On note $a$ le chiffre des dizaines et $b$ celui des unités. Le nombre est $10a + b$. Quand on échange les chiffres, il devient $10b + a$.

  **Étape 2 : mise en équations.**

  $$
  \begin{aligned}
  & \begin{cases} a + b = 11 \\ (10b + a) - (10a + b) = 27 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a + b = 11 \\ 9b - 9a = 27 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a + b = 11 \\ b - a = 3 \end{cases}
  \end{aligned}
  $$

  **Étape 3 : résolution.** On remplace la seconde équation par la somme des deux :

  $$
  \iff
  \begin{cases} a + b = 11 \\ 2b = 14 \end{cases}
  \iff
  \begin{cases} a = 4 \\ b = 7 \end{cases}
  $$

  **Conclusion.** Le nombre cherché est $47$.

  *Vérification :* $4 + 7 = 11$ et $74 - 47 = 27$.

  **À retenir.** On nomme les inconnues, on traduit chaque information par une équation, on résout, puis on vérifie et on conclut par une phrase qui répond à la question posée.
---
