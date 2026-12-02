---
titre: Choisir la lentille d’un vidéoprojecteur
type: application
notion: Relation de conjugaison
difficulte: Moyen
ordre: 8

enonce: |
  Dans un vidéoprojecteur, une petite matrice lumineuse de $15$ mm de large joue le rôle d’objet. On veut projeter sur un mur, situé à $3,0$ m de la lentille, une image de $1,5$ m de large.

  1. Calculer la valeur du grandissement nécessaire, sachant que l’image est renversée.
  2. En déduire la position $\overline{OA}$ de la matrice par rapport à la lentille.
  3. Calculer la distance focale $f'$ de la lentille à utiliser, puis sa vergence.
  4. On rapproche le vidéoprojecteur du mur, sans rien changer d’autre. L’image reste-t-elle nette ? Que faut-il régler ?

indices:
  - |
    $|\gamma| = \dfrac{1,5\ \text{m}}{15\ \text{mm}}$ (convertis dans la même unité) et $\gamma < 0$. Puis $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$ avec $\overline{OA'} = +300$ cm.
  - |
    Relation de conjugaison : $\dfrac{1}{f'} = \dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$.

correction: |
  > **1. Démarche.** Le grandissement est le rapport des tailles (même unité) ; son signe est négatif car l’image est renversée.

  $|\gamma| = \dfrac{1\,500\ \text{mm}}{15\ \text{mm}} = 100$, donc $\gamma = -100$.

  > **2. Démarche.** On isole $\overline{OA}$ dans $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$.

  $\overline{OA} = \dfrac{\overline{OA'}}{\gamma} = \dfrac{300}{-100} = -3,0$ cm.

  > **3. Démarche.** Relation de conjugaison pour trouver $f'$, puis vergence avec $f'$ en mètres.

  $$
  \frac{1}{f'} = \frac{1}{300} - \frac{1}{-3,0} = \frac{1}{300} + \frac{100}{300} = \frac{101}{300}, \qquad f' = \frac{300}{101} \approx 2,97\ \text{cm}.
  $$

  $C = \dfrac{1}{0,0297} \approx 34\ \delta$. La matrice est donc placée juste au-delà du foyer objet, comme dans tout projecteur.

  > **4. Démarche.** Si l’écran se rapproche, $\overline{OA'}$ change : la relation de conjugaison n’est plus vérifiée avec la même position de l’objet.

  L’image ne se forme plus sur le mur : elle devient floue. Il faut refaire la **mise au point**, en déplaçant légèrement la lentille par rapport à la matrice (pour un mur plus proche, il faut éloigner un peu la matrice de la lentille). L’image sera aussi plus petite.

  **À retenir.** Connaissant la position de l’image et le grandissement voulu, on trouve la position de l’objet ($\overline{OA} = \dfrac{\overline{OA'}}{\gamma}$), puis la distance focale avec la relation de conjugaison.
---
