---
titre: L’âge d’Ötzi
type: application
notion: Datation
difficulte: Moyen
ordre: 6

enonce: |
  En 1991, on a découvert dans un glacier des Alpes le corps momifié d’un homme, surnommé Ötzi. L’activité du carbone 14 de ses tissus, par gramme de carbone, vaut $53$ % de celle d’un organisme vivant. Demi-vie du carbone 14 : $5\,730$ ans.

  1. Expliquer pourquoi l’activité en carbone 14 d’un être vivant reste constante, et pourquoi elle diminue après sa mort.
  2. Calculer la constante radioactive du carbone 14, en an⁻¹.
  3. Déterminer l’âge d’Ötzi.
  4. Pourquoi ne peut-on pas dater par le carbone 14 un fossile de dinosaure ($66$ millions d’années au moins) ?

indices:
  - |
    $\dfrac{A}{A_0} = \mathrm{e}^{-\lambda t}$, donc $t = \dfrac{1}{\lambda}\ln\dfrac{A_0}{A}$.
  - |
    Calculer le nombre de demi-vies écoulées en $66$ millions d’années.

correction: |
  > **1. Démarche.** Échanges avec l’atmosphère.

  Un être vivant échange en permanence du carbone avec son milieu (respiration, alimentation) : la proportion de carbone 14 dans ses tissus est celle de l’atmosphère, à peu près constante. À sa mort, les échanges cessent : le carbone 14 se désintègre sans être renouvelé.

  > **2. Démarche.** $\lambda = \dfrac{\ln 2}{t_{\frac{1}{2}}}$.

  $\lambda \approx \dfrac{0,693}{5\,730} \approx 1,21 \times 10^{-4}$ an⁻¹.

  > **3. Démarche.** $t = \dfrac{1}{\lambda}\ln\dfrac{1}{0,53}$.

  $t \approx \dfrac{0,635}{1,21 \times 10^{-4}} \approx 5\,200$ ans : Ötzi a vécu il y a environ $5\,200$ ans.

  > **4. Démarche.** Nombre de demi-vies.

  $66 \times 10^{6}$ ans représentent plus de $11\,000$ demi-vies : il ne reste plus aucun noyau de carbone 14 mesurable (on utilise d’autres nucléides, de demi-vie beaucoup plus longue, pour dater les roches qui entourent les fossiles).

  **À retenir.** Pour dater, on compare l’activité actuelle à l’activité initiale : $t = \dfrac{t_{\frac{1}{2}}}{\ln 2}\ln\dfrac{A_0}{A}$. Le nucléide doit avoir une demi-vie adaptée à la durée à mesurer.
---
