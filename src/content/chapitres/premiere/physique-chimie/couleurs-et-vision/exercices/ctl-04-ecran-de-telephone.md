---
titre: Voit-on les pixels d’un écran ?
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - couleurs-et-vision
  - Puissances de dix et écriture scientifique (Seconde)
ordre: 4

enonce: |
  L’écran d’un téléphone mesure $7,0$ cm de large et comporte $1\,170$ pixels sur sa largeur. Chaque pixel est formé de trois sous-pixels, rouge, vert et bleu, placés côte à côte.

  On admet que l’œil humain ne peut distinguer deux points que si l’angle sous lequel on voit leur écartement dépasse $2,9 \times 10^{-4}$ radian (environ $1$ minute d’angle). Pour de petits angles, deux points écartés de $s$ et vus à la distance $d$ sont vus sous l’angle $\dfrac{s}{d}$ (en radians).

  **Partie A. Taille des pixels**

  1. Calculer la largeur d’un pixel, en micromètres ($1\ \mu\text{m} = 10^{-6}$ m), puis celle d’un sous-pixel.
  2. Quel est le plus petit écartement que l’œil peut distinguer à une distance de lecture de $30$ cm ?
  3. À $30$ cm, l’œil peut-il distinguer deux pixels voisins ? et deux sous-pixels voisins ?
  4. À partir de quelle distance environ commence-t-on à distinguer les pixels ?

  **Partie B. Couleurs**

  5. Expliquer pourquoi, à $30$ cm, un pixel dont les trois sous-pixels sont allumés au maximum paraît blanc, et non comme trois petits points colorés.
  6. Un pixel a pour code $(R\,;\,V\,;\,B) = (255\,;\,255\,;\,0)$. Quels sous-pixels sont allumés ? Quelle couleur perçoit-on ?
  7. En regardant l’écran à la loupe, que verrait-on à la place d’une zone jaune ?
  8. On photographie une zone blanche de l’écran à travers un filtre magenta. Quels sous-pixels apparaissent sur la photo ? Quelle couleur a la zone sur la photo ?

indices:
  - |
    Largeur d’un pixel $= \dfrac{7,0\ \text{cm}}{1\,170}$. L’œil distingue deux points si $\dfrac{s}{d} > 2,9 \times 10^{-4}$, donc le plus petit écartement distingué à la distance $d$ est $s_\text{min} = 2,9 \times 10^{-4} \times d$.
  - |
    Question 4 : on cherche $d$ tel que $s_\text{min}$ soit égal à la largeur d’un pixel. Partie B : quand l’œil ne sépare pas les sous-pixels, leurs lumières arrivent sur les mêmes cônes et s’additionnent.

correction: |
  > **1. Démarche.** On divise la largeur de l’écran par le nombre de pixels, puis par $3$ pour un sous-pixel.

  Largeur d’un pixel : $\dfrac{7,0 \times 10^{-2}}{1\,170} \approx 6,0 \times 10^{-5}$ m $= 60\ \mu$m. Un sous-pixel mesure environ $\dfrac{60}{3} = 20\ \mu$m de large.

  > **2. Démarche.** Plus petit écartement distingué : $s_\text{min} = 2,9 \times 10^{-4} \times d$.

  $s_\text{min} = 2,9 \times 10^{-4} \times 0,30 \approx 8,7 \times 10^{-5}$ m $= 87\ \mu$m.

  > **3. Démarche.** On compare les tailles à $87\ \mu$m.

  Deux pixels voisins sont écartés de $60\ \mu\text{m} < 87\ \mu$m : l’œil ne les distingue pas. Deux sous-pixels ($20\ \mu$m) encore moins.

  > **4. Démarche.** On cherche la distance $d$ pour laquelle $s_\text{min} = 60\ \mu$m.

  $d = \dfrac{6,0 \times 10^{-5}}{2,9 \times 10^{-4}} \approx 0,21$ m : en approchant l’écran à moins de $21$ cm environ, on commence à distinguer les pixels.

  > **5. Démarche.** On relie le pouvoir de séparation de l’œil à la synthèse additive.

  L’œil ne sépare pas les trois sous-pixels : leurs lumières rouge, verte et bleue arrivent sur la même zone de la rétine et stimulent les trois types de cônes à la fois. Elles s’additionnent : on perçoit du blanc.

  > **6. Démarche.** On lit le code : $255$ signifie allumé au maximum, $0$ éteint.

  Les sous-pixels rouge et vert sont allumés, le bleu est éteint : on perçoit du **jaune** (rouge + vert).

  > **7. Démarche.** À la loupe, l’image des sous-pixels est agrandie : l’œil les sépare.

  On verrait une alternance de petits rectangles rouges et verts, et des rectangles bleus éteints (noirs) : le jaune n’existe que dans notre perception.

  > **8. Démarche.** Le filtre magenta (rouge + bleu) absorbe le vert : on regarde quels sous-pixels il laisse passer.

  Le filtre transmet la lumière des sous-pixels rouges et bleus, et absorbe celle des verts. La zone apparaît **magenta** sur la photo (rouge + bleu).

  **À retenir.** Un écran fabrique ses couleurs par synthèse additive « par juxtaposition » : les sous-pixels sont trop petits pour que l’œil les sépare, et leurs lumières s’additionnent sur la rétine.
---
