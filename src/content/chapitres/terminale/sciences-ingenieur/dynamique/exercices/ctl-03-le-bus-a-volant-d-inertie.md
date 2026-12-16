---
titre: Le bus à volant d’inertie
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - dynamique
ordre: 3

enonce: |
  Un bus urbain hybride de $12$ t récupère l’énergie de ses freinages dans un volant d’inertie. Le volant est un cylindre plein de $50$ kg et de rayon $25$ cm ; il tourne entre $10\,000$ et $20\,000$ tr/min.

  **Partie A. Le volant**

  1. Calculer le moment d’inertie du volant.
  2. Calculer l’énergie stockée à $10\,000$ tr/min et à $20\,000$ tr/min, puis l’énergie utilisable entre ces deux vitesses, en kJ et en kWh.
  3. Pourquoi ne fait-on pas descendre le volant jusqu’à l’arrêt ? (Penser à la puissance $C\,\omega$ que l’on peut en tirer avec un couple limité.)

  **Partie B. Le freinage**

  4. Calculer l’énergie cinétique du bus à $50$ km/h.
  5. Le système récupère $70$ % de cette énergie. Le volant, initialement à $10\,000$ tr/min, peut-il absorber un freinage ? Calculer sa vitesse après ce freinage.
  6. Au redémarrage, le volant fournit une puissance de $60$ kW. Pendant combien de temps peut-il fournir l’énergie récupérée au freinage ?

  **Partie C. La conception**

  7. Pour la même masse, on remplace le cylindre plein par un anneau de même rayon. Comment évolue l’énergie stockable ?
  8. Calculer la vitesse d’un point de la périphérie du volant à $20\,000$ tr/min. Pourquoi ces volants sont-ils fabriqués en fibre de carbone et enfermés dans une enceinte sous vide ?

indices:
  - |
    $J = \dfrac{1}{2}\,m\,R^2$ ; $E_c = \dfrac{1}{2}\,J\,\omega^2$ ; $1$ kWh $= 3,6 \times 10^{6}$ J.
  - |
    Après le freinage : $\dfrac{1}{2}\,J\,\omega^2 = E_{10\,000} + E_\text{récupérée}$. Vitesse périphérique : $v = R\,\omega$.

correction: |
  > **1. Démarche.** Cylindre plein : $J = \dfrac{1}{2}\,m\,R^2$.

  $J = \dfrac{1}{2} \times 50 \times 0,25^2 \approx 1,56$ kg·m².

  > **2. Démarche.** $\omega = 1\,047$ rad·s⁻¹ et $2\,094$ rad·s⁻¹, puis $E_c = \dfrac{1}{2}\,J\,\omega^2$.

  À $10\,000$ tr/min : $E \approx 857$ kJ ; à $20\,000$ tr/min : $E \approx 3\,427$ kJ. Énergie utilisable : $\approx 2\,570$ kJ, soit $0,71$ kWh.

  > **3. Démarche.** À couple maximal donné, la puissance $C\,\omega$ diminue avec la vitesse.

  À basse vitesse, le volant ne pourrait plus fournir (ni absorber) une puissance suffisante avec un couple raisonnable ; et entre $10\,000$ et $20\,000$ tr/min, on utilise déjà les trois quarts de l’énergie maximale.

  > **4. Démarche.** $E_c = \dfrac{1}{2}\,m\,v^2$, avec $v = 13,9$ m·s⁻¹.

  $E_c = \dfrac{1}{2} \times 12\,000 \times 13,9^2 \approx 1\,160$ kJ.

  > **5. Démarche.** On ajoute l’énergie récupérée à celle du volant, puis on calcule $\omega$.

  Énergie récupérée : $0,70 \times 1\,160 \approx 810$ kJ $< 2\,570$ kJ : le volant peut l’absorber. Énergie après freinage : $857 + 810 = 1\,667$ kJ, donc $\omega = \sqrt{\dfrac{2 \times 1\,667\,000}{1,56}} \approx 1\,460$ rad·s⁻¹, soit environ $13\,900$ tr/min.

  > **6. Démarche.** $\Delta t = \dfrac{E}{P}$.

  $\Delta t = \dfrac{810\,000}{60\,000} \approx 13,5$ s : de quoi assurer l’essentiel du redémarrage suivant.

  > **7. Démarche.** À masse et rayon égaux, l’anneau a un moment d’inertie double.

  $J = m\,R^2 = 3,1$ kg·m² : l’énergie stockable double, à vitesses égales.

  > **8. Démarche.** $v = R\,\omega$.

  $v = 0,25 \times 2\,094 \approx 520$ m·s⁻¹, plus que la vitesse du son. La matière de la périphérie subit des efforts énormes (un volant en acier éclaterait) : la fibre de carbone est à la fois légère et très résistante. Le vide supprime le frottement de l’air, qui dissiperait l’énergie stockée.

  **À retenir.** Un volant d’inertie stocke $\dfrac{1}{2}\,J\,\omega^2$ : on augmente surtout la vitesse (effet du carré) et on place la masse en périphérie, dans la limite de la résistance du matériau.
---
