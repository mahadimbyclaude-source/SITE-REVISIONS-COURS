---
titre: Couple et vitesse de rotation
type: application
notion: Effort et flux
difficulte: Moyen
ordre: 5

enonce: |
  1. Convertir $3\,000$ tr/min en rad·s⁻¹, puis $100$ rad·s⁻¹ en tr/min.
  2. Un moteur fournit un couple de $12$ N·m à $3\,000$ tr/min. Calculer sa puissance mécanique.
  3. Une perceuse fournit une puissance mécanique de $500$ W à $2\,800$ tr/min. Calculer le couple sur son mandrin.
  4. Le moteur de la question 2 entraîne un réducteur qui divise la vitesse de rotation par $10$. On suppose le réducteur parfait (sans pertes). Calculer la vitesse angulaire et le couple en sortie du réducteur. Commenter.

indices:
  - |
    $\omega = \dfrac{2\pi N}{60}$, donc $N = \dfrac{60\,\omega}{2\pi}$. En rotation, $P = C \times \omega$.
  - |
    Un réducteur sans pertes transmet toute la puissance : $C_\text{sortie} \times \omega_\text{sortie} = C_\text{entrée} \times \omega_\text{entrée}$.

correction: |
  > **1. Démarche.** Un tour vaut $2\pi$ rad et une minute $60$ s : on applique $\omega = \dfrac{2\pi N}{60}$ dans un sens, $N = \dfrac{60\,\omega}{2\pi}$ dans l’autre.

  $$
  \omega = \frac{2\pi \times 3\,000}{60} = 100\pi \approx 314,2\ \text{rad·s}^{-1}, \qquad N = \frac{60 \times 100}{2\pi} \approx 955\ \text{tr/min}.
  $$

  > **2. Démarche.** En rotation, $P = C \times \omega$, avec $\omega$ en rad·s⁻¹ (trouvée à la question 1).

  $P = 12 \times 314,2 \approx 3\,770$ W, soit environ $3,77$ kW.

  > **3. Démarche.** On convertit la vitesse, puis on isole le couple : $C = \dfrac{P}{\omega}$.

  $\omega = \dfrac{2\pi \times 2\,800}{60} \approx 293,2$ rad·s⁻¹, donc $C = \dfrac{500}{293,2} \approx 1,71$ N·m.

  > **4. Démarche.** La vitesse est divisée par $10$ ; comme la puissance se conserve (réducteur parfait), le couple est multiplié par $10$.

  $\omega_s = \dfrac{314,2}{10} \approx 31,4$ rad·s⁻¹ et $C_s = \dfrac{P}{\omega_s} = \dfrac{3\,770}{31,4} \approx 120$ N·m $= 10 \times 12$ N·m.

  Le réducteur ne crée pas de puissance : il échange de la vitesse contre du couple. C’est utile pour entraîner une charge lente et lourde (un treuil, une roue) avec un moteur rapide.

  **À retenir.** En rotation, $P = C \times \omega$, avec $\omega = \dfrac{2\pi N}{60}$ en rad·s⁻¹. Un réducteur divise la vitesse et multiplie le couple ; sans pertes, la puissance est la même en entrée et en sortie.
---
