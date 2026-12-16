---
titre: Le vélo et son dérailleur
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - mouvements-et-cinematique
ordre: 4

enonce: |
  Sur un vélo de route, le pédalier porte deux plateaux de $50$ et $34$ dents ; la roue arrière porte des pignons de $11$ à $28$ dents. La chaîne relie le plateau choisi au pignon choisi. Les roues ont un diamètre de $70$ cm et roulent sans glisser.

  Une chaîne se comporte comme une courroie : le pignon tourne dans le même sens que le plateau, avec le rapport $k = \dfrac{N_\text{pignon}}{N_\text{plateau}} = \dfrac{Z_\text{plateau}}{Z_\text{pignon}}$.

  **Partie A. Les braquets extrêmes**

  1. Le cycliste pédale à $90$ tr/min avec le plateau de $50$ dents et le pignon de $11$ dents. Calculer la fréquence de rotation de la roue arrière, puis la vitesse du vélo en km/h.
  2. Même question avec le plateau de $34$ dents et le pignon de $28$ dents.
  3. Le **développement** est la distance parcourue par le vélo pour un tour de pédalier. Le calculer pour le plus grand braquet ($50 \times 11$).

  **Partie B. Choisir un braquet**

  4. Le cycliste veut rouler à $25$ km/h en pédalant à $80$ tr/min. Calculer le rapport $k$ nécessaire.
  5. Quel pignon doit-il choisir avec le plateau de $34$ dents ? Avec le plateau de $50$ dents ? (Les pignons ont un nombre entier de dents, entre $11$ et $28$.)

  **Partie C. Le freinage**

  6. Le cycliste roule à $36$ km/h. Il réagit en $0,8$ s, puis freine avec une décélération de $4,0$ m·s⁻². Calculer sa distance d’arrêt.
  7. Combien de tours fait la roue pendant le freinage ?

indices:
  - |
    $N_\text{roue} = k \times N_\text{pédalier}$, puis $\omega = \dfrac{2\pi N}{60}$ et $v = R\,\omega$ avec $R = 0,35$ m. Développement $= k \times$ périmètre de la roue.
  - |
    Distance de freinage : $\dfrac{v_0^2}{2\,a}$. Nombre de tours $=$ distance divisée par le périmètre de la roue.

correction: |
  > **1. Démarche.** $k = \dfrac{50}{11}$, $N_\text{roue} = k \times 90$, puis $v = R\,\omega$.

  $k \approx 4,55$, $N_\text{roue} \approx 409$ tr/min, $\omega \approx 42,8$ rad·s⁻¹ et $v = 0,35 \times 42,8 \approx 15,0$ m·s⁻¹, soit environ $54$ km/h.

  > **2. Démarche.** Même calcul avec $k = \dfrac{34}{28}$.

  $k \approx 1,21$, $N_\text{roue} \approx 109$ tr/min, $\omega \approx 11,4$ rad·s⁻¹ et $v \approx 4,0$ m·s⁻¹, soit environ $14$ km/h.

  > **3. Démarche.** Pour un tour de pédalier, la roue fait $k$ tours, et avance d’un périmètre $\pi \times 0,70$ m à chaque tour.

  Développement : $\dfrac{50}{11} \times \pi \times 0,70 \approx 4,55 \times 2,20 \approx 10,0$ m.

  > **4. Démarche.** On calcule la fréquence de rotation de la roue nécessaire, puis $k = \dfrac{N_\text{roue}}{N_\text{pédalier}}$.

  $v = \dfrac{25}{3,6} \approx 6,94$ m·s⁻¹, $\omega = \dfrac{6,94}{0,35} \approx 19,8$ rad·s⁻¹, $N_\text{roue} = \dfrac{60 \times 19,8}{2\pi} \approx 189$ tr/min, et $k = \dfrac{189}{80} \approx 2,37$.

  > **5. Démarche.** $Z_\text{pignon} = \dfrac{Z_\text{plateau}}{k}$, arrondi à un nombre entier de dents.

  Avec $34$ dents : $\dfrac{34}{2,37} \approx 14,4$, donc le pignon de $14$ dents (un peu plus vite que $25$ km/h) ou de $15$ dents (un peu moins vite). Avec $50$ dents : $\dfrac{50}{2,37} \approx 21,1$, donc le pignon de $21$ dents, presque exactement.

  > **6. Démarche.** Distance de réaction $v_0\,t_r$, plus distance de freinage $\dfrac{v_0^2}{2\,a}$, avec $v_0 = 10$ m·s⁻¹.

  $d = 10 \times 0,8 + \dfrac{10^2}{2 \times 4,0} = 8 + 12,5 = 20,5$ m.

  > **7. Démarche.** Distance de freinage divisée par le périmètre de la roue.

  $\dfrac{12,5}{2,20} \approx 5,7$ tours.

  **À retenir.** Une transmission par chaîne a pour rapport $\dfrac{Z_\text{plateau}}{Z_\text{pignon}}$ ; pour un vélo, on enchaîne pédalier, chaîne, roue ($v = R\,\omega$). Le développement est la distance parcourue par tour de pédale.
---
