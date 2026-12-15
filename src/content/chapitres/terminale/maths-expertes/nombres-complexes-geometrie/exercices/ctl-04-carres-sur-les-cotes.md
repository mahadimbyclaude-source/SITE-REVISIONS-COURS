---
titre: Deux carrés construits sur les côtés d’un triangle
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
ordre: 4

enonce: |
  **Partie A. Un résultat préliminaire.** Soit $P$, $Q$, $R$ trois points tels que $P \neq Q$.

  1. Montrer que : $PR = PQ$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = \dfrac{\pi}{2}\;[2\pi]$ si et seulement si $z_R - z_P = \mathrm{i}(z_Q - z_P)$.
  2. Écrire de même une caractérisation de : $PR = PQ$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = -\dfrac{\pi}{2}\;[2\pi]$.

  **Partie B. Un exemple.** On considère les points $A(0)$, $B(4)$ et $C(1 + 3\mathrm{i})$. On construit à l’extérieur du triangle $ABC$ :

  - le carré $ABDE$, de sorte que $AE = AB$ et $\left(\overrightarrow{AB}, \overrightarrow{AE}\right) = -\dfrac{\pi}{2}$ ;
  - le carré $ACFG$, de sorte que $AG = AC$ et $\left(\overrightarrow{AC}, \overrightarrow{AG}\right) = \dfrac{\pi}{2}$.

  3. Déterminer les affixes de $E$ et de $G$.
  4. Calculer $z_C - z_E$ et $z_G - z_B$. Comparer les longueurs $EC$ et $BG$, et déterminer l’angle $\left(\overrightarrow{EC}, \overrightarrow{BG}\right)$.

  **Partie C. Le cas général.** Soit $A$, $B$, $C$ trois points non alignés tels que l’angle orienté $\left(\overrightarrow{AB}, \overrightarrow{AC}\right)$ ait une mesure dans $\interoo{0}{\pi}$, comme dans la partie B (le triangle $ABC$ est « direct »). On définit $E$ et $G$ comme dans la partie B : les deux carrés sont alors à l’extérieur du triangle.

  5. Exprimer $z_E$ et $z_G$ en fonction de $z_A$, $z_B$, $z_C$.
  6. Montrer que $z_G - z_B = \mathrm{i}(z_C - z_E)$.
  7. En déduire que les segments $[EC]$ et $[BG]$ ont la même longueur et que les droites $(EC)$ et $(BG)$ sont perpendiculaires.

indices:
  - |
    Pour la partie A, $Z = \dfrac{z_R - z_P}{z_Q - z_P}$ a pour module $\dfrac{PR}{PQ}$ et pour argument $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right)$. Le seul complexe de module $1$ et d’argument $\dfrac{\pi}{2}$ est $\mathrm{i}$.
  - |
    Dans la partie C, d’après la partie A : $z_E - z_A = -\mathrm{i}(z_B - z_A)$ et $z_G - z_A = \mathrm{i}(z_C - z_A)$.
  - |
    Pour la question 6, développe $\mathrm{i}(z_C - z_E)$ en remplaçant $z_E$, et utilise $\mathrm{i}^2 = -1$. Pour la question 7, $\dfrac{z_G - z_B}{z_C - z_E} = \mathrm{i}$.

correction: |
  **Partie A.**

  > **1. Démarche.** Un nombre complexe non nul est déterminé par son module et son argument. On applique cela au quotient $Z = \dfrac{z_R - z_P}{z_Q - z_P}$.

  Supposons $PR = PQ$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = \dfrac{\pi}{2}$. Alors $R \neq P$, et $Z$ a pour module $\dfrac{PR}{PQ} = 1$ et pour argument $\dfrac{\pi}{2}$ : $Z = \cos\dfrac{\pi}{2} + \mathrm{i}\sin\dfrac{\pi}{2} = \mathrm{i}$, soit $z_R - z_P = \mathrm{i}(z_Q - z_P)$.

  Réciproquement, si $z_R - z_P = \mathrm{i}(z_Q - z_P)$, alors $Z = \mathrm{i}$, de module $1$ et d’argument $\dfrac{\pi}{2}$ : $PR = PQ$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = \dfrac{\pi}{2}\;[2\pi]$.

  > **2. Démarche.** Même raisonnement avec l’argument $-\dfrac{\pi}{2}$ : le complexe de module $1$ et d’argument $-\dfrac{\pi}{2}$ est $-\mathrm{i}$.

  $PR = PQ$ et $\left(\overrightarrow{PQ}, \overrightarrow{PR}\right) = -\dfrac{\pi}{2}\;[2\pi]$ si et seulement si $z_R - z_P = -\mathrm{i}(z_Q - z_P)$.

  **Partie B.**

  > **3. Démarche.** On applique la partie A avec $P = A$ (d’affixe $0$).

  $z_E = z_A - \mathrm{i}(z_B - z_A) = -4\mathrm{i}$ et $z_G = z_A + \mathrm{i}(z_C - z_A) = \mathrm{i}(1 + 3\mathrm{i}) = -3 + \mathrm{i}$.

  On vérifie que les carrés sont bien à l’extérieur : $C$ est au-dessus de l’axe réel et $E$ en dessous ; $B$ est « à droite » de $(AC)$, et $G$ « à gauche ».

  > **4. Démarche.** On calcule les deux vecteurs, puis leur quotient, qui donne le rapport des longueurs et l’angle.

  $z_C - z_E = 1 + 3\mathrm{i} + 4\mathrm{i} = 1 + 7\mathrm{i}$ et $z_G - z_B = -3 + \mathrm{i} - 4 = -7 + \mathrm{i}$.

  On remarque que $\mathrm{i}(1 + 7\mathrm{i}) = \mathrm{i} - 7 = -7 + \mathrm{i}$, donc $\dfrac{z_G - z_B}{z_C - z_E} = \mathrm{i}$. Ainsi $BG = EC = |1 + 7\mathrm{i}| = \sqrt{50} = 5\sqrt{2}$ et $\left(\overrightarrow{EC}, \overrightarrow{BG}\right) = \arg\mathrm{i} = \dfrac{\pi}{2}\;[2\pi]$.

  **Partie C.**

  > **5. Démarche.** On traduit les définitions de $E$ et $G$ avec la partie A.

  $z_E = z_A - \mathrm{i}(z_B - z_A)$ et $z_G = z_A + \mathrm{i}(z_C - z_A)$.

  Les carrés sont bien à l’extérieur : $\left(\overrightarrow{AB}, \overrightarrow{AE}\right) = -\dfrac{\pi}{2}$ alors que $\left(\overrightarrow{AB}, \overrightarrow{AC}\right)$ a une mesure dans $\interoo{0}{\pi}$, donc $E$ et $C$ sont de part et d’autre de la droite $(AB)$. De même, $\left(\overrightarrow{AC}, \overrightarrow{AG}\right) = \dfrac{\pi}{2}$ alors que $\left(\overrightarrow{AC}, \overrightarrow{AB}\right) = -\left(\overrightarrow{AB}, \overrightarrow{AC}\right)$ a une mesure dans $\interoo{-\pi}{0}$, donc $G$ et $B$ sont de part et d’autre de $(AC)$.

  > **6. Démarche.** On développe les deux membres séparément, puis on compare.

  D’une part, $z_G - z_B = \mathrm{i}(z_C - z_A) - (z_B - z_A)$.

  D’autre part, $z_C - z_E = (z_C - z_A) + \mathrm{i}(z_B - z_A)$, donc

  $$
  \mathrm{i}(z_C - z_E) = \mathrm{i}(z_C - z_A) + \mathrm{i}^2(z_B - z_A) = \mathrm{i}(z_C - z_A) - (z_B - z_A).
  $$

  Les deux expressions sont égales : $z_G - z_B = \mathrm{i}(z_C - z_E)$.

  > **7. Démarche.** On passe au module dans l’égalité de la question 6. Pour l’angle, on vérifie d’abord que $E \neq C$, puis on passe à l’argument.

  En passant au module : $BG = |z_G - z_B| = |\mathrm{i}| \times |z_C - z_E| = EC$.

  Montrons que $E \neq C$, par l’absurde. Si $E = C$, alors $\left(\overrightarrow{AB}, \overrightarrow{AC}\right) = \left(\overrightarrow{AB}, \overrightarrow{AE}\right) = -\dfrac{\pi}{2}\;[2\pi]$ ; les mesures de cet angle sont alors les $-\dfrac{\pi}{2} + 2k\pi$, et aucune n’est dans $\interoo{0}{\pi}$, ce qui contredit l’hypothèse. Donc $z_C - z_E \neq 0$ ; de plus $z_G - z_B = \mathrm{i}(z_C - z_E) \neq 0$, donc $G \neq B$, et les droites $(EC)$ et $(BG)$ existent. On peut diviser :

  $$
  \frac{z_G - z_B}{z_C - z_E} = \mathrm{i}.
  $$

  En passant à l’argument : $\left(\overrightarrow{EC}, \overrightarrow{BG}\right) = \arg\mathrm{i} = \dfrac{\pi}{2}\;[2\pi]$, donc $(EC) \perp (BG)$.

  L’hypothèse sur l’angle est indispensable : avec $A(0)$, $B(4)$ et $C(-4\mathrm{i})$, le point $E$ défini comme ci-dessus est $C$ lui-même, et le carré $ABDE$ n’est plus à l’extérieur. Pour un triangle « indirect », on construit les carrés extérieurs avec les angles opposés, et le même calcul (avec $-\mathrm{i}$ à la place de $\mathrm{i}$) donne le même résultat.

  Conclusion : pour tout triangle $ABC$, si l’on construit les carrés $ABDE$ et $ACFG$ à l’extérieur, les segments $[EC]$ et $[BG]$ ont la même longueur et sont portés par des droites perpendiculaires. Dans l’exemple, cette longueur vaut $5\sqrt{2}$.

  **À retenir.** « Faire un quart de tour direct autour de $P$ en gardant la longueur » se traduit par $z_R - z_P = \mathrm{i}(z_Q - z_P)$. Cette traduction transforme des propriétés de figures en calculs simples ; elle sera généralisée par les rotations dans le chapitre sur la forme exponentielle.
---
