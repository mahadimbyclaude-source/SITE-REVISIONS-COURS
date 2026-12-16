---
titre: Le mouvement d’un point de la roue
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - decrire-un-mouvement
  - Fonctions sinus et cosinus (maths)
ordre: 4

enonce: |
  Un vélo roule en ligne droite à vitesse constante $V = 7,0$ m·s⁻¹. Ses roues, de rayon $R = 0,35$ m, roulent sans glisser. On s’intéresse à un point $P$ de la périphérie d’une roue, en contact avec le sol à $t = 0$. Dans le référentiel terrestre, avec $\omega = \dfrac{V}{R}$ :

  $$x(t) = R\,(\omega t - \sin \omega t), \qquad y(t) = R\,(1 - \cos \omega t).$$

  **Partie A. Vitesse**

  1. Calculer $\omega$. Quelles sont les coordonnées du centre $C$ de la roue à la date $t$ ?
  2. Calculer les coordonnées $v_x$ et $v_y$ du vecteur vitesse de $P$.
  3. Montrer que $v^2 = 2R^2\omega^2\,(1 - \cos \omega t)$, puis que $v = 2R\omega\left|\sin \dfrac{\omega t}{2}\right|$.
  4. Calculer la vitesse de $P$ quand il touche le sol, et quand il est au sommet de la roue. Commenter.

  **Partie B. Accélération**

  5. Calculer $a_x$ et $a_y$. Montrer que la valeur de l’accélération est constante et la calculer.
  6. Montrer que $\vec a = \omega^2\,\overrightarrow{PC}$. Interpréter.
  7. Comparer cette accélération à l’intensité de la pesanteur. Pourquoi les cailloux coincés dans un pneu sont-ils projetés ?

indices:
  - |
    $1 - \cos u = 2\sin^2\dfrac{u}{2}$.
  - |
    $C$ a pour coordonnées $(R\omega t\,;R)$ : $\overrightarrow{PC} = (R\sin\omega t\,;R\cos\omega t)$.

correction: |
  > **1. Démarche.** $\omega = \dfrac{V}{R}$ ; le centre avance à la vitesse $V$ à hauteur $R$.

  $\omega = \dfrac{7,0}{0,35} = 20$ rad·s⁻¹ ; $C\,(R\omega t\,;R) = (V t\,;R)$.

  > **2. Démarche.** On dérive.

  $v_x = R\omega\,(1 - \cos \omega t)$ et $v_y = R\omega\sin \omega t$.

  > **3. Démarche.** $v^2 = v_x^2 + v_y^2$.

  $v^2 = R^2\omega^2\left(1 - 2\cos\omega t + \cos^2\omega t + \sin^2\omega t\right) = 2R^2\omega^2\,(1 - \cos\omega t)$. Avec $1 - \cos u = 2\sin^2\dfrac{u}{2}$ : $v^2 = 4R^2\omega^2\sin^2\dfrac{\omega t}{2}$, d’où le résultat.

  > **4. Démarche.** Contact : $\omega t = 0$ ; sommet : $\omega t = \pi$.

  Au contact, $v = 0$ : le point est immobile un instant (roulement sans glissement). Au sommet, $v = 2R\omega = 2V = 14$ m·s⁻¹ : le haut de la roue va deux fois plus vite que le vélo.

  > **5. Démarche.** On dérive encore.

  $a_x = R\omega^2\sin\omega t$ et $a_y = R\omega^2\cos\omega t$ ; $a = R\omega^2 = 0,35 \times 400 = 140$ m·s⁻², constante.

  > **6. Démarche.** On compare avec $\overrightarrow{PC}$.

  $\overrightarrow{PC} = (R\sin\omega t\,;R\cos\omega t)$, donc $\vec a = \omega^2\,\overrightarrow{PC}$ : l’accélération est toujours dirigée vers le centre de la roue, comme dans un mouvement circulaire uniforme autour de $C$. C’est logique : dans le référentiel du vélo, $P$ tourne uniformément autour de $C$, et ce référentiel est en translation rectiligne uniforme.

  > **7. Démarche.** $\dfrac{140}{9,81}$.

  Environ $14\,g$. Pour suivre la roue, un caillou devrait subir cette accélération ; l’adhérence ne suffit pas, et il est projeté tangentiellement.

  **À retenir.** Le mouvement d’un point d’une roue est une cycloïde ; dans le référentiel terrestre, sa vitesse varie de $0$ à $2V$, mais son accélération reste centripète, de valeur $R\omega^2$.
---
