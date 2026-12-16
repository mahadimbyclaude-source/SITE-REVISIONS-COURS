---
titre: Le principe de l’oscilloscope analogique
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - mouvement-dans-un-champ-uniforme
ordre: 2

enonce: |
  Dans un oscilloscope analogique, des électrons sont accélérés par un canon, puis déviés par deux plaques horizontales avant de frapper un écran fluorescent. Données : $e = 1,60 \times 10^{-19}$ C ; $m_e = 9,11 \times 10^{-31}$ kg.

  **Partie A. Le canon**

  Les électrons, émis sans vitesse, sont accélérés sous la tension $U_1 = 1\,500$ V.

  1. Établir l’expression de leur vitesse $v_0$ en sortie du canon et la calculer.

  **Partie B. Les plaques de déviation**

  Les plaques ont une longueur $L = 4,0$ cm et sont distantes de $d = 2,0$ cm ; elles sont soumises à la tension $U_2 = 200$ V. L’électron y entre en leur milieu, avec la vitesse horizontale $v_0$ ; l’axe $Oy$ est vertical vers la plaque positive.

  2. Calculer la valeur du champ électrique entre les plaques.
  3. Établir l’équation de la trajectoire entre les plaques et montrer que $y = \dfrac{E}{4\,U_1}\,x^2$.
  4. Calculer la déviation à la sortie des plaques. L’électron touche-t-il une plaque ?
  5. Montrer que la tangente de l’angle de déviation en sortie vaut $\tan\theta = \dfrac{E\,L}{2\,U_1}$. La calculer.

  **Partie C. L’écran**

  Après les plaques, l’électron va en ligne droite. On admet que cette droite semble partir du milieu des plaques, situé à $D = 20$ cm de l’écran.

  6. Calculer le déplacement $Y$ du spot sur l’écran.
  7. Montrer que $Y$ est proportionnel à $U_2$. Quel est l’intérêt pour mesurer une tension ?

indices:
  - |
    $\tfrac12\,m_e\,v_0^2 = e\,U_1$ : on peut remplacer $m_e\,v_0^2$ par $2\,e\,U_1$.
  - |
    $Y = D\tan\theta$.

correction: |
  > **1. Démarche.** Théorème de l’énergie cinétique.

  $v_0 = \sqrt{\dfrac{2\,e\,U_1}{m_e}} \approx 2,3 \times 10^{7}$ m·s⁻¹.

  > **2. Démarche.** $E = \dfrac{U_2}{d}$.

  $E = \dfrac{200}{0,020} = 1,0 \times 10^{4}$ V·m⁻¹.

  > **3. Démarche.** $a_y = \dfrac{e\,E}{m_e}$, $x = v_0\,t$, $y = \tfrac12\,a_y\,t^2$.

  $y = \dfrac{e\,E}{2\,m_e\,v_0^2}\,x^2$ ; comme $m_e\,v_0^2 = 2\,e\,U_1$, $y = \dfrac{E}{4\,U_1}\,x^2$.

  > **4. Démarche.** $x = L$.

  $y = \dfrac{1,0 \times 10^{4} \times 0,040^2}{4 \times 1\,500} \approx 2,7 \times 10^{-3}$ m. C’est moins que $\dfrac d2 = 10$ mm : l’électron ne touche pas les plaques.

  > **5. Démarche.** $\tan\theta = \dfrac{\mathrm{d}y}{\mathrm{d}x}$ en $x = L$.

  $\tan\theta = \dfrac{2\,E\,L}{4\,U_1} = \dfrac{E\,L}{2\,U_1} = \dfrac{1,0 \times 10^{4} \times 0,040}{3\,000} \approx 0,13$.

  > **6. Démarche.** $Y = D\tan\theta$.

  $Y \approx 0,20 \times 0,133 \approx 2,7 \times 10^{-2}$ m, soit $2,7$ cm.

  > **7. Démarche.** $Y = \dfrac{D\,L}{2\,U_1\,d}\,U_2$.

  Tous les autres termes sont constants : $Y$ est proportionnel à $U_2$ ($0,13$ mm par volt). Le déplacement du spot mesure la tension appliquée aux plaques.

  **À retenir.** Accélération puis déviation dans des champs électriques uniformes : c’est le principe des tubes cathodiques et de nombreux instruments de mesure.
---
