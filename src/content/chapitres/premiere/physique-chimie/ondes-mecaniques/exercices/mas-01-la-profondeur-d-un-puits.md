---
titre: La profondeur d’un puits
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - ondes-mecaniques
  - energie-mecanique
  - Second degré (spé maths)
ordre: 1
enonce: |
  Pour estimer la profondeur d’un puits, on y lâche une pierre sans vitesse initiale et l’on mesure la durée $\Delta t$ entre le lâcher et le moment où l’on entend le « plouf ». On trouve $\Delta t = 3,0$ s.

  Données : $g = 9,8$ N·kg⁻¹ ; célérité du son dans l’air $v = 340$ m·s⁻¹. On néglige les frottements de l’air sur la pierre, et l’on admet qu’un objet lâché sans vitesse parcourt la hauteur $h = \dfrac{1}{2}\,g\,t^2$ en une durée $t$.

  **Partie A. Un calcul trop rapide**

  1. Un élève calcule $h = \dfrac{1}{2}\,g\,\Delta t^2$. Quelle valeur trouve-t-il ? Quelle hypothèse a-t-il faite sans le dire ?

  **Partie B. Le calcul complet**

  La durée $\Delta t$ est la somme de la durée de chute $t_1$ et de la durée $t_2$ que met le son pour remonter.

  2. Exprimer $t_1$ et $t_2$ en fonction de $h$. Justifier que le son est une onde mécanique progressive, et préciser le milieu de propagation.
  3. En posant $t_1$ comme inconnue, montrer que $t_1$ est solution de l’équation
  $$
  \frac{g}{2v}\,t_1^2 + t_1 - \Delta t = 0.
  $$
  4. Résoudre cette équation et en déduire $t_1$, $t_2$ et la profondeur $h$ du puits.
  5. Quelle est l’erreur relative commise par l’élève de la question 1 ? Dans quel sens se trompe-t-il, et pourquoi ?

  **Partie C. Sensibilité aux erreurs**

  6. Le chronométrage à la main a une incertitude d’environ $0,1$ s (temps de réaction). Recalculer $h$ pour $\Delta t = 3,1$ s. Cette incertitude est-elle plus importante que l’erreur de l’élève ?
  7. Vérifier, par un calcul d’énergie, la vitesse de la pierre au moment où elle touche l’eau. Le fait d’avoir négligé les frottements de l’air est-il raisonnable ?
indices:
  - |
    Piste générale : chute : $h = \dfrac{1}{2}\,g\,t_1^2$ ; son : $h = v\,t_2$, donc $t_2 = \dfrac{h}{v}$. En remplaçant $h$ par $\dfrac{1}{2}\,g\,t_1^2$ dans $t_2$, l’équation $t_1 + t_2 = \Delta t$ ne contient plus que $t_1$.
  - |
    Plus précis : $\dfrac{g}{2v} \approx 1,44 \times 10^{-2}$ s⁻¹. On garde la racine positive : $t_1 = \dfrac{-1 + \sqrt{1 + 4 \times \frac{g}{2v} \times \Delta t}}{2 \times \frac{g}{2v}} \approx 2,88$ s.
correction: |
  > **1. Démarche.** On applique la formule avec toute la durée mesurée.

  $h = \dfrac{1}{2} \times 9,8 \times 3,0^2 \approx 44,1$ m. L’élève a supposé que le son revient instantanément, c’est-à-dire que toute la durée mesurée est la durée de chute.

  > **2. Démarche.** Chute libre pour la pierre, propagation à célérité constante pour le son ($v = \dfrac{d}{\Delta t}$).

  $t_1 = \sqrt{\dfrac{2h}{g}}$ et $t_2 = \dfrac{h}{v}$. Le son est une perturbation (une variation de pression) qui se propage de proche en proche dans un milieu matériel, ici l’air du puits, sans transport de matière : c’est une onde mécanique progressive (longitudinale).

  > **3. Démarche.** On exprime $t_2$ en fonction de $t_1$, puis on écrit $t_1 + t_2 = \Delta t$.

  $t_2 = \dfrac{h}{v} = \dfrac{g\,t_1^2}{2v}$, donc $t_1 + \dfrac{g}{2v}\,t_1^2 = \Delta t$, soit $\dfrac{g}{2v}\,t_1^2 + t_1 - \Delta t = 0$.

  > **4. Démarche.** Équation du second degré en $t_1$, avec $a = \dfrac{g}{2v}$, $b = 1$ et $c = -\Delta t$ ; on garde la racine positive.

  $a = \dfrac{9,8}{680} \approx 1,441 \times 10^{-2}$ s⁻¹ ; $\Delta = 1 + 4 \times 1,441 \times 10^{-2} \times 3,0 \approx 1,173$, $\sqrt{\Delta} \approx 1,083$ :

  $$
  t_1 = \frac{-1 + 1,083}{2 \times 1,441 \times 10^{-2}} \approx 2,88\ \text{s}, \qquad t_2 = 3,0 - 2,88 \approx 0,12\ \text{s}, \qquad h = \frac{1}{2} \times 9,8 \times 2,88^2 \approx 40,6\ \text{m}.
  $$

  Vérification : $\dfrac{40,6}{340} \approx 0,12$ s.

  > **5. Démarche.** Erreur relative $= \dfrac{\text{valeur de l’élève} - \text{valeur correcte}}{\text{valeur correcte}}$.

  $\dfrac{44,1 - 40,6}{40,6} \approx 8,5$ %. L’élève surestime la profondeur : il attribue à la chute les $0,12$ s de remontée du son, et comme la hauteur de chute croît comme le carré de la durée, ces dernières fractions de seconde, où la pierre va très vite, comptent beaucoup.

  > **6. Démarche.** On refait le calcul de la question 4 avec $\Delta t = 3,1$ s.

  $\sqrt{1 + 4 \times 1,441 \times 10^{-2} \times 3,1} \approx 1,086$, d’où $t_1 \approx 2,97$ s et $h \approx 43,3$ m. Une incertitude de $0,1$ s fait varier $h$ d’environ $2,7$ m, soit $6,5$ % : c’est du même ordre que l’erreur de l’élève. Pour que la correction due au son ait un sens, il faudrait chronométrer plus précisément (par exemple en enregistrant le son).

  > **7. Démarche.** Conservation de l’énergie mécanique sur la hauteur $h$ : $\dfrac{1}{2}\,m\,v_\text{p}^2 = m\,g\,h$.

  $v_\text{p} = \sqrt{2 \times 9,8 \times 40,6} \approx 28$ m·s⁻¹, soit environ $100$ km·h⁻¹. À cette vitesse, les frottements de l’air sur une pierre ne sont plus tout à fait négligeables : la pierre tombe un peu moins vite, et la profondeur réelle est sans doute un peu plus faible que $40,6$ m. Le résultat reste un bon ordre de grandeur.

  **À retenir.** Quand une mesure de durée combine deux phénomènes successifs, on écrit la durée totale comme une somme, puis on exprime tout en fonction d’une seule inconnue. Le son se propage vite, mais pas instantanément : le retard $\tau = \dfrac{d}{v}$ n’est pas toujours négligeable.
---
