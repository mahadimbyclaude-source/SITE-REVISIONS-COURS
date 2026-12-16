---
titre: Une infinité de rebonds en un temps fini
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - energie-mecanique
  - Suites géométriques (spé maths)
ordre: 3
enonce: |
  On lâche une balle de masse $m = 58$ g, sans vitesse initiale, d’une hauteur $h_0 = 1,0$ m au-dessus du sol. À chaque choc avec le sol, la balle perd $20$ % de l’énergie mécanique qu’elle avait juste avant le choc. On néglige les frottements de l’air, et on choisit l’origine des énergies potentielles au niveau du sol.

  Données : $g = 9,8$ N·kg⁻¹. On admet qu’un objet lâché sans vitesse d’une hauteur $h$ atteint le sol au bout de la durée $t = \sqrt{\dfrac{2h}{g}}$, et qu’il met la même durée pour remonter à la hauteur $h$ après un rebond.

  **Partie A. Les hauteurs successives**

  1. Exprimer l’énergie mécanique de la balle juste avant le premier choc, puis juste après.
  2. On note $h_n$ la hauteur atteinte après le $n$-ième rebond. Montrer que $h_{n+1} = 0,80\,h_n$, puis exprimer $h_n$ en fonction de $n$.
  3. Par quel facteur la vitesse de la balle est-elle multipliée à chaque choc ?
  4. Au bout de combien de rebonds la hauteur atteinte devient-elle inférieure à $1$ mm ?

  **Partie B. La distance parcourue**

  5. Exprimer la distance totale parcourue par la balle jusqu’au sommet du $n$-ième rebond, puis montrer que, si les rebonds se poursuivent indéfiniment, la distance totale tend vers $9\,h_0$.

  **Partie C. La durée des rebonds**

  6. Exprimer la durée de la première chute $t_0$, puis la durée $t_n$ qui sépare le $n$-ième choc du suivant. Montrer que $(t_n)$ est une suite géométrique, dont on précisera la raison.
  7. Montrer que la durée totale du mouvement, si les rebonds se poursuivent indéfiniment, est finie, et la calculer. Commenter ce résultat surprenant.

  **Partie D. Le bilan d’énergie**

  8. Quelle énergie la balle a-t-elle perdue au total ? Sous quelle forme ? Comparer à l’énergie perdue lors du premier choc.
indices:
  - |
    Piste générale : juste avant un choc, $E_\mathrm{m} = m\,g\,h$ (toute l’énergie potentielle est devenue cinétique). Juste après, $E_\mathrm{m}$ est multipliée par $0,80$, et la balle remonte jusqu’à ce que $E_\mathrm{c}$ redevienne nulle. Somme des termes d’une suite géométrique de raison $q$ : $1 + q + \dots + q^{n-1} = \dfrac{1 - q^n}{1 - q}$.
  - |
    Plus précis : $h_n = 0,80^n\,h_0$. Distance totale : $h_0 + 2\,(h_1 + h_2 + \dots + h_n)$. Durée entre deux chocs : $t_n = 2\sqrt{\dfrac{2h_n}{g}} = 2\,t_0\left(\sqrt{0,80}\right)^n$, raison $\sqrt{0,80} \approx 0,894$.
correction: |
  > **1. Démarche.** Juste avant le choc, $E_\mathrm{pp} = 0$ et toute l’énergie est cinétique ; l’énergie mécanique s’est conservée depuis le lâcher.

  Au lâcher, $E_\mathrm{m} = m\,g\,h_0$. Sans frottement, elle se conserve jusqu’au choc : juste avant, $E_\mathrm{m} = m\,g\,h_0 \approx 0,058 \times 9,8 \times 1,0 \approx 0,57$ J. Juste après, $E_\mathrm{m} = 0,80 \times m\,g\,h_0 \approx 0,45$ J.

  > **2. Démarche.** Après un choc, l’énergie mécanique se conserve jusqu’au sommet suivant, où $E_\mathrm{c} = 0$ ; on relie les hauteurs par les énergies.

  Après le $n$-ième rebond, la balle monte jusqu’à $h_n$ : $E_\mathrm{m} = m\,g\,h_n$. Au choc suivant, elle garde $80$ % de cette énergie et remonte à $h_{n+1}$ : $m\,g\,h_{n+1} = 0,80 \times m\,g\,h_n$, donc $h_{n+1} = 0,80\,h_n$. La suite $(h_n)$ est géométrique de raison $0,80$ et de premier terme $h_0$ : $h_n = 0,80^n\,h_0$.

  > **3. Démarche.** Juste après le choc, l’énergie est cinétique : $E_\mathrm{c}$ est multipliée par $0,80$, et $E_\mathrm{c}$ est proportionnelle à $v^2$.

  $v_\text{après}^2 = 0,80\,v_\text{avant}^2$, donc $v_\text{après} = \sqrt{0,80}\,v_\text{avant} \approx 0,894\,v_\text{avant}$ : la vitesse perd environ $11$ % à chaque choc.

  > **4. Démarche.** On cherche le plus petit $n$ tel que $0,80^n \times 1,0 < 1,0 \times 10^{-3}$, par essais à la calculatrice.

  $0,80^{30} \approx 1,24 \times 10^{-3}$ et $0,80^{31} \approx 9,9 \times 10^{-4}$ : la hauteur passe sous $1$ mm après le $31$ᵉ rebond.

  > **5. Démarche.** La balle descend de $h_0$, puis, pour chaque rebond, monte de $h_k$ et redescend de $h_k$ ; on somme une suite géométrique.

  Jusqu’au sommet du $n$-ième rebond, la balle a parcouru $h_0 + 2h_1 + \dots + 2h_{n-1} + h_n$. En poursuivant indéfiniment, la distance totale est

  $$
  D = h_0 + 2\,(h_1 + h_2 + \dots) = h_0 + 2 \times 0,80\,h_0 \times \frac{1 - 0,80^n}{1 - 0,80} \xrightarrow[n \to +\infty]{} h_0 + 2 \times \frac{0,80}{0,20}\,h_0 = 9\,h_0.
  $$

  La balle parcourt au total $9,0$ m, même avec une infinité de rebonds.

  > **6. Démarche.** Entre deux chocs, la balle monte à $h_n$ puis redescend : durée $2\sqrt{\dfrac{2h_n}{g}}$.

  $t_0 = \sqrt{\dfrac{2 \times 1,0}{9,8}} \approx 0,45$ s. Entre le $n$-ième et le $(n + 1)$-ième choc :

  $$
  t_n = 2\sqrt{\frac{2 \times 0,80^n\,h_0}{g}} = 2\,t_0 \times \left(\sqrt{0,80}\right)^n.
  $$

  $(t_n)$ est géométrique, de raison $\sqrt{0,80} \approx 0,894$ et de premier terme $t_1 = 2\,t_0 \times 0,894$.

  > **7. Démarche.** On somme la première chute et toutes les durées entre deux chocs ; la raison étant inférieure à $1$, la somme a une limite.

  $$
  T = t_0 + 2\,t_0 \left(q + q^2 + \dots\right) = t_0 \left(1 + \frac{2q}{1 - q}\right) \quad \text{avec } q = \sqrt{0,80} \approx 0,894.
  $$

  $T \approx 0,45 \times \left(1 + \dfrac{1,789}{0,106}\right) \approx 0,45 \times 17,9 \approx 8,1$ s. Une infinité de rebonds tient dans une durée finie : les rebonds deviennent de plus en plus courts, si vite que leur durée totale reste bornée. C’est le bruit bien connu d’une balle dont les rebonds s’accélèrent avant qu’elle s’immobilise. (En réalité, le modèle cesse d’être valable pour des rebonds minuscules.)

  > **8. Démarche.** À la fin, la balle est immobile au sol : $E_\mathrm{m} = 0$.

  La balle perd toute son énergie mécanique initiale, $m\,g\,h_0 \approx 0,57$ J. Elle est convertie principalement en énergie thermique (échauffement de la balle et du sol) et en son. Lors du premier choc, la perte vaut $20$ % de $0,57$ J, soit $0,11$ J ; les chocs suivants se partagent les $0,46$ J restants.

  **À retenir.** Quand chaque choc fait perdre une même fraction de l’énergie mécanique, les hauteurs successives forment une suite géométrique. La somme d’une suite géométrique de raison inférieure à $1$ a une limite finie : une infinité de rebonds correspond à une distance et à une durée totales finies.
---
