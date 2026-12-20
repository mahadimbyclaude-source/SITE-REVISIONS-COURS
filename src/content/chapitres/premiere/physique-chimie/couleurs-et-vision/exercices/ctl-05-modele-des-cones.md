---
titre: Fabriquer du jaune sans lumière jaune
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - couleurs-et-vision
  - Systèmes de deux équations (mathématiques, Seconde)
ordre: 5

enonce: |
  On utilise un modèle simplifié de la vision : une radiation monochromatique de longueur d’onde $\lambda$ et d’intensité $1$ produit sur les trois types de cônes des stimulations $s$, $m$ et $\ell$ données par le tableau ci-dessous. Une radiation d’intensité $a$ produit des stimulations $a$ fois plus grandes, et les stimulations produites par plusieurs radiations superposées **s’additionnent**. Deux lumières produisant les mêmes trois stimulations sont perçues de la même couleur.

  | $\lambda$ (nm) | $450$ | $540$ | $580$ | $620$ |
  | --- | --- | --- | --- | --- |
  | cônes S : $s$ | $0,92$ | $0,00$ | $0,00$ | $0,00$ |
  | cônes M : $m$ | $0,13$ | $0,99$ | $0,56$ | $0,13$ |
  | cônes L : $\ell$ | $0,04$ | $0,86$ | $0,95$ | $0,49$ |

  1. Quelles stimulations produit une radiation de $580$ nm d’intensité $1$ ? Quelle couleur perçoit-on ?
  2. Un écran dispose d’une lumière « verte » de $540$ nm et d’une lumière « rouge » de $620$ nm. On superpose ces deux lumières avec des intensités $a$ et $b$. Exprimer les stimulations $s$, $m$ et $\ell$ produites en fonction de $a$ et $b$.
  3. Écrire le système d’équations que doivent vérifier $a$ et $b$ pour que le mélange soit perçu comme la radiation de $580$ nm. Le résoudre, et donner $a$ et $b$ au centième.
  4. Le mélange trouvé contient-il une radiation de $580$ nm ? Comment le vérifier expérimentalement avec un prisme ? Comment appelle-t-on deux lumières différentes perçues de la même couleur ?
  5. On essaie de reproduire de la même façon la radiation de $450$ nm, avec seulement les lumières de $540$ nm et de $620$ nm. Est-ce possible ? Pourquoi un écran a-t-il besoin d’une troisième lumière, bleue ?
  6. Pour une personne privée de cônes L, quelles stimulations produit la radiation de $580$ nm ? Trouver l’intensité $c$ de la lumière de $540$ nm seule qui produit la même perception. Commenter.

indices:
  - |
    Question 2 : $s = a \times 0,00 + b \times 0,00$, $m = 0,99a + 0,13b$, $\ell = 0,86a + 0,49b$. Question 3 : on égale $m$ et $\ell$ aux stimulations de la question 1 ; la condition sur $s$ est automatiquement vérifiée.
  - |
    Pour résoudre le système, isole $a$ dans une équation (ou utilise des combinaisons linéaires). Question 5 : la radiation de $450$ nm stimule fortement les cônes S ; que valent les stimulations S des lumières de $540$ et $620$ nm ?

correction: |
  > **1. Démarche.** On lit la colonne $580$ nm.

  $s = 0,00$, $m = 0,56$, $\ell = 0,95$ : les cônes L et M sont stimulés, pas les cônes S. On perçoit du **jaune**.

  > **2. Démarche.** Les stimulations sont proportionnelles aux intensités et s’additionnent.

  $s = 0$ ; $m = 0,99a + 0,13b$ ; $\ell = 0,86a + 0,49b$.

  > **3. Démarche.** Pour une même perception, les trois stimulations doivent être égales. La première ($s = 0$) l’est déjà ; il reste deux équations à deux inconnues.

  $$
  \begin{cases} 0,99a + 0,13b = 0,56 \\ 0,86a + 0,49b = 0,95 \end{cases}
  $$

  La première équation donne $a = \dfrac{0,56 - 0,13b}{0,99}$, que l’on remplace dans la seconde :

  $$
  \begin{cases} 0{,}99a + 0{,}13b = 0{,}56 \\ 0{,}86a + 0{,}49b = 0{,}95 \end{cases}
  \iff
  \begin{cases} a = \dfrac{0{,}56 - 0{,}13b}{0{,}99} \\[4pt] 0{,}86 \times \dfrac{0{,}56 - 0{,}13b}{0{,}99} + 0{,}49b = 0{,}95 \end{cases}
  $$

  En multipliant la seconde équation par $0,99$ : $0,4816 - 0,1118b + 0,4851b = 0,9405$, soit $0,3733b = 0,4589$. Le système équivaut donc à

  $$
  \begin{cases} a = \dfrac{0{,}56 - 0{,}13b}{0{,}99} \\[4pt] 0{,}3733b = 0{,}4589 \end{cases}
  $$

  donc $b \approx 1,23$, puis $a \approx \dfrac{0,56 - 0,13 \times 1,229}{0,99} \approx 0,40$.

  Vérification : $0,99 \times 0,404 + 0,13 \times 1,229 \approx 0,56$ et $0,86 \times 0,404 + 0,49 \times 1,229 \approx 0,95$.

  > **4. Démarche.** On distingue la composition physique d’une lumière et sa perception.

  Le mélange ne contient que des radiations de $540$ nm et de $620$ nm, et aucune de $580$ nm. Un prisme le montrerait : il donnerait deux raies (une verte, une rouge), alors que la radiation de $580$ nm donne une seule raie jaune. Deux lumières de compositions différentes perçues de la même couleur sont dites **métamères**.

  > **5. Démarche.** On regarde la stimulation des cônes S.

  La radiation de $450$ nm produit $s = 0,92$. Les lumières de $540$ et $620$ nm ont $s = 0$ : tout mélange de ces deux lumières a $s = 0$, quelles que soient $a$ et $b$. C’est impossible. Il faut une troisième lumière qui stimule les cônes S : une lumière **bleue**. C’est pourquoi les écrans utilisent trois primaires, une par type de cônes.

  > **6. Démarche.** Sans cônes L, seules comptent les stimulations $s$ et $m$.

  La radiation de $580$ nm produit $s = 0$ et $m = 0,56$. La lumière de $540$ nm seule, d’intensité $c$, produit $s = 0$ et $m = 0,99c$. Il suffit que $0,99c = 0,56$, soit $c \approx 0,57$. Pour cette personne, une seule lumière suffit à imiter le jaune : elle confond le jaune et un vert peu intense. C’est une forme de daltonisme.

  **À retenir.** Dans le modèle trichromatique, une couleur perçue est déterminée par trois nombres (les stimulations des cônes). Reproduire une couleur revient à résoudre un système d’équations ; trois primaires sont nécessaires, une pour chaque type de cônes.
---
