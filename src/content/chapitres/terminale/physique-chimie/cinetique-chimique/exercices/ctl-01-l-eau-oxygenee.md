---
titre: La décomposition de l’eau oxygénée
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - cinetique-chimique
ordre: 1

enonce: |
  L’eau oxygénée se décompose lentement selon $\mathrm{2\,H_2O_2 \longrightarrow O_2 + 2\,H_2O}$. En présence d’ions fer(III), on mesure, pour $1,0$ L de solution :

  | $t$ (min) | $0$ | $10$ | $20$ | $30$ | $45$ | $60$ | $90$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $[\mathrm{H_2O_2}]$ (mol·L⁻¹) | $0,80$ | $0,64$ | $0,50$ | $0,40$ | $0,28$ | $0,20$ | $0,10$ |

  **Partie A. La catalyse**

  1. Les ions fer(III) n’apparaissent pas dans l’équation. Quel est leur rôle ? De quel type de catalyse s’agit-il ?

  **Partie B. La cinétique**

  2. Déterminer le temps de demi-réaction.
  3. Montrer, à l’aide des données, que la décroissance est compatible avec une loi de vitesse d’ordre $1$.
  4. En déduire la constante de vitesse $k$, puis la vitesse volumique initiale de disparition de l’eau oxygénée.
  5. Calculer la vitesse de disparition à $t = 30$ min. Comparer à la vitesse initiale et expliquer.

  **Partie C. Le gaz dégagé**

  6. Calculer le volume de dioxygène dégagé au bout de $30$ min, puis en fin de réaction ($V_m = 24$ L·mol⁻¹).

indices:
  - |
    Pour une loi d’ordre $1$, la concentration est divisée par $2$ à chaque $t_{\frac{1}{2}}$.
  - |
    $v = k\,[\mathrm{H_2O_2}]$ ; $n(\mathrm{O_2}) = \dfrac{n(\mathrm{H_2O_2})_\text{consommé}}{2}$.

correction: |
  > **1. Démarche.** Ce qui accélère sans être consommé.

  Ce sont des catalyseurs ; ils sont dissous, comme l’eau oxygénée : la catalyse est homogène.

  > **2. Démarche.** $[\mathrm{H_2O_2}] = 0,40$ mol·L⁻¹.

  $t_{\frac{1}{2}} = 30$ min.

  > **3. Démarche.** On vérifie les divisions par $2$.

  De $0,80$ à $0,40$ en $30$ min, de $0,40$ à $0,20$ en $30$ min encore, puis de $0,20$ à $0,10$ en $30$ min : le temps de demi-réaction est constant, ce qui caractérise une loi d’ordre $1$.

  > **4. Démarche.** $k = \dfrac{\ln 2}{t_{\frac{1}{2}}}$ et $v_0 = k\,[\mathrm{H_2O_2}]_0$.

  $k = \dfrac{0,693}{30} \approx 2,3 \times 10^{-2}$ min⁻¹ et $v_0 \approx 2,3 \times 10^{-2} \times 0,80 \approx 1,8 \times 10^{-2}$ mol·L⁻¹·min⁻¹.

  > **5. Démarche.** $v = k \times 0,40$.

  $v \approx 9,2 \times 10^{-3}$ mol·L⁻¹·min⁻¹ : deux fois plus petite qu’au départ, car la concentration du réactif a été divisée par $2$.

  > **6. Démarche.** $n(\mathrm{O_2}) = \dfrac{\Delta n(\mathrm{H_2O_2})}{2}$, puis $V = n\,V_m$.

  À $30$ min : $0,40$ mol d’eau oxygénée consommée, $0,20$ mol de dioxygène, soit $4,8$ L. En fin de réaction : $0,40$ mol de dioxygène, soit $9,6$ L.

  **À retenir.** Un temps de demi-réaction constant signe une loi d’ordre $1$ ; la vitesse, proportionnelle à la concentration, diminue au cours du temps.
---
