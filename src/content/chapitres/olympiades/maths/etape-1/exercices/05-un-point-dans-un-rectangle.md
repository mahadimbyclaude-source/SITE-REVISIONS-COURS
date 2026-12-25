---
titre: Un point dans un rectangle
type: olympiade
theme: Géométrie
difficulte: Facile
duree_estimee: 15
ordre: 5
enonce: |
  Soit $ABCD$ un rectangle tel que $AB = 8$ et $BC = 5$. On place un point $M$ à l’intérieur du rectangle et on le relie aux quatre sommets : on obtient quatre triangles, $MAB$, $MBC$, $MCD$ et $MDA$.

  1. On suppose que $M$ est au centre du rectangle. Calculer la somme des aires des triangles $MAB$ et $MCD$.
  2. Le point $M$ est maintenant n’importe où à l’intérieur. Montrer que la somme des aires des triangles $MAB$ et $MCD$ ne dépend pas de la position de $M$.
  3. Que peut-on dire de la somme des aires des triangles $MBC$ et $MDA$ ?
  4. On sait que l’aire de $MAB$ vaut $7$ et que celle de $MBC$ vaut $12$. Trouver les aires des deux autres triangles.
indices:
  - |
    Piste générale : l’aire d’un triangle vaut $\dfrac{\text{base} \times \text{hauteur}}{2}$. Prends $[AB]$ comme base du premier triangle et $[CD]$ comme base du second.
  - |
    Plus précis : appelle $h$ la hauteur du triangle $MAB$. Comment s’écrit alors la hauteur du triangle $MCD$, sachant que les droites $(AB)$ et $(CD)$ sont à une distance de $5$ ?
correction: |
  > **1. Démarche.** Au centre, le point $M$ est à la même distance de $(AB)$ et de $(CD)$ : la moitié de $5$.

  Chaque triangle a une base de $8$ et une hauteur de $2{,}5$, donc une aire de $\dfrac{8 \times 2{,}5}{2} = 10$.

  **Conclusion.** La somme des deux aires vaut $20$.

  > **2. Démarche.** On note $h$ la hauteur issue de $M$ dans le triangle $MAB$, et on écrit la somme des aires en fonction de $h$. Si $h$ disparaît, la somme ne dépend pas de $M$.

  **Étape 1 : les deux hauteurs.** Les droites $(AB)$ et $(CD)$ sont parallèles, à une distance de $5$. Si $M$ est à la distance $h$ de $(AB)$, il est à la distance $5 - h$ de $(CD)$.

  **Étape 2 : la somme des aires.**

  $$
  \begin{aligned}
  & \frac{8 \times h}{2} + \frac{8 \times (5 - h)}{2} \\
  =\ & 4h + 4(5 - h) \\
  =\ & 4h + 20 - 4h \\
  =\ & 20
  \end{aligned}
  $$

  **Conclusion.** La somme des aires de $MAB$ et $MCD$ vaut toujours $20$, c’est-à-dire la moitié de l’aire du rectangle.

  > **3. Démarche.** Les quatre triangles recouvrent tout le rectangle. On utilise l’aire totale.

  L’aire du rectangle est $8 \times 5 = 40$. Les triangles $MAB$ et $MCD$ occupent $20$, donc il reste $40 - 20 = 20$.

  **Conclusion.** La somme des aires de $MBC$ et $MDA$ vaut aussi $20$, quelle que soit la position de $M$.

  > **4. Démarche.** On applique les résultats des questions 2 et 3.

  - $MAB$ et $MCD$ ont une somme de $20$ : l’aire de $MCD$ vaut $20 - 7 = 13$.
  - $MBC$ et $MDA$ ont une somme de $20$ : l’aire de $MDA$ vaut $20 - 12 = 8$.

  **Conclusion.** Les aires de $MCD$ et $MDA$ valent $13$ et $8$. On vérifie : $7 + 12 + 13 + 8 = 40$.

  **À retenir.** Pour montrer qu’une quantité « ne dépend pas » d’un point, on nomme ce qui varie (ici $h$), on calcule, et on constate que la lettre disparaît.
---
