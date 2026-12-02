---
titre: Le code des couleurs d’un écran
type: application
notion: Synthèse additive
difficulte: Moyen
ordre: 3

enonce: |
  Sur un écran, chaque pixel est formé de trois sous-pixels rouge, vert et bleu. En informatique, la couleur d’un pixel est codée par trois nombres entiers $(R\,;\,V\,;\,B)$ compris entre $0$ (sous-pixel éteint) et $255$ (intensité maximale).

  1. Quelle couleur correspond à chacun des codes suivants ?
     1. $(255\,;\,0\,;\,0)$
     2. $(255\,;\,255\,;\,0)$
     3. $(255\,;\,0\,;\,255)$
     4. $(0\,;\,0\,;\,0)$
     5. $(255\,;\,255\,;\,255)$
     6. $(128\,;\,128\,;\,128)$
  2. Le code $(255\,;\,128\,;\,0)$ correspond à de l’orange. Expliquer pourquoi, en comparant avec le jaune.
  3. Donner le code d’un bleu foncé, puis celui de la couleur complémentaire du code $(0\,;\,255\,;\,255)$.
  4. Combien de couleurs différentes peut-on coder de cette façon ?
  5. Pourquoi ne voit-on pas les trois sous-pixels séparément quand on regarde l’écran de loin ?

indices:
  - |
    Chaque nombre indique l’intensité d’une lumière primaire : on applique les règles de la synthèse additive. Trois intensités égales donnent du blanc (si elles sont maximales), du gris (si elles sont intermédiaires) ou du noir (si elles sont nulles).
  - |
    Deux couleurs complémentaires ont, à elles deux, toutes les primaires à $255$. Il y a $256$ valeurs possibles pour chacun des trois nombres.

correction: |
  > **1. Démarche.** On regarde quels sous-pixels sont allumés, puis on applique la synthèse additive.

  1. Seul le rouge est allumé : **rouge**.
  2. Rouge + vert : **jaune**.
  3. Rouge + bleu : **magenta**.
  4. Tout est éteint : **noir**.
  5. Les trois au maximum : **blanc**.
  6. Les trois à mi-intensité : **gris** (un blanc moins lumineux).

  > **2. Démarche.** On compare avec le jaune $(255\,;\,255\,;\,0)$ : seule l’intensité du vert change.

  L’orange contient autant de rouge que le jaune, mais deux fois moins de vert : c’est un jaune « tiré » vers le rouge, ce que l’on perçoit comme de l’orange.

  > **3. Démarche.** Un bleu foncé est un bleu peu intense ; la complémentaire contient les primaires absentes.

  - Bleu foncé : par exemple $(0\,;\,0\,;\,128)$.
  - $(0\,;\,255\,;\,255)$ est du cyan ; sa complémentaire est $(255\,;\,0\,;\,0)$, le rouge : ensemble, ils donnent $(255\,;\,255\,;\,255)$, du blanc.

  > **4. Démarche.** Principe multiplicatif : $256$ choix pour chacun des trois nombres.

  $256 \times 256 \times 256 = 16\,777\,216$ couleurs, soit environ $16,8$ millions.

  > **5. Démarche.** On pense au pouvoir de séparation de l’œil.

  Les sous-pixels sont très petits et très proches les uns des autres. De loin, l’œil ne peut pas les séparer : la lumière des trois arrive sur les mêmes cellules de la rétine, et les couleurs s’additionnent. C’est une synthèse additive « par juxtaposition ».

  **À retenir.** Un écran fabrique les couleurs par synthèse additive : le code $(R\,;\,V\,;\,B)$ donne l’intensité de chaque primaire. $(255\,;\,255\,;\,255)$ est le blanc, $(0\,;\,0\,;\,0)$ le noir.
---
