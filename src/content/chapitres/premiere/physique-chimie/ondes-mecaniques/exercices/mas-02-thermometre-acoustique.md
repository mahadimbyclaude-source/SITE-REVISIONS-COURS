---
titre: Un thermomètre acoustique ?
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - ondes-mecaniques
ordre: 2
enonce: |
  La célérité du son dans l’air dépend de la température : on admet que $v \approx 331 + 0,60\,\theta$, avec $v$ en m·s⁻¹ et $\theta$ en °C. Peut-on mesurer la température d’une salle en mesurant la célérité du son ?

  Un haut-parleur, alimenté par un générateur, émet un son sinusoïdal de fréquence $f = 1\,000$ Hz. Deux microphones $A$ et $B$ sont reliés à un oscilloscope. Au départ, ils sont côte à côte, face au haut-parleur : leurs signaux sont en phase (leurs maximums coïncident). On éloigne lentement le microphone $B$ du haut-parleur, le long d’une règle, en laissant $A$ fixe. Les signaux se retrouvent en phase pour la cinquième fois quand $B$ a été déplacé de $d = 1,72$ m.

  **Partie A. La longueur d’onde**

  1. Calculer la période du son.
  2. Expliquer pourquoi les signaux se retrouvent en phase chaque fois que $B$ s’éloigne d’une longueur d’onde. En déduire la longueur d’onde, puis la célérité du son.
  3. Pourquoi est-il préférable de compter cinq coïncidences plutôt qu’une seule ?
  4. Quel est le retard du signal de $B$ sur celui de $A$ quand $B$ a été éloigné de $0,86$ m ? Comment les deux signaux apparaissent-ils alors sur l’oscilloscope ?

  **Partie B. La température**

  5. En déduire la température de la salle.
  6. La position de $B$ est repérée à $1$ cm près. Encadrer la célérité, puis la température. Ce « thermomètre » est-il précis ?
  7. Quelle distance aurait-il fallu parcourir pour que l’incertitude sur la température ne soit plus que de $1$ °C, toujours avec une précision de $1$ cm sur la position ? Est-ce réaliste avec une règle ?

  **Partie C. Une propriété essentielle**

  8. On remplace le son de $1\,000$ Hz par un son de $2\,000$ Hz. Que deviennent la célérité et la longueur d’onde ? Pourquoi est-il heureux, pour la musique, que la célérité du son ne dépende pas de sa fréquence ?
indices:
  - |
    Piste générale : la longueur d’onde est la distance parcourue par l’onde pendant une période : $\lambda = v\,T = \dfrac{v}{f}$. Éloigner $B$ d’une distance $x$ retarde son signal de $\tau = \dfrac{x}{v}$. Les signaux sont en phase quand ce retard est un nombre entier de périodes.
  - |
    Plus précis : cinq coïncidences correspondent à $5\lambda = 1,72$ m, donc $\lambda = 0,344$ m et $v = \lambda\,f = 344$ m·s⁻¹. Avec $d = 1,71$ m ou $1,73$ m, $v$ varie de $\pm 2$ m·s⁻¹.
correction: |
  > **1. Démarche.** $T = \dfrac{1}{f}$.

  $T = \dfrac{1}{1\,000} = 1,0 \times 10^{-3}$ s $= 1,0$ ms.

  > **2. Démarche.** On relie le déplacement de $B$ au retard de son signal, et on cherche quand ce retard est un multiple de $T$.

  Quand $B$ s’éloigne de $x$, le son met $\tau = \dfrac{x}{v}$ de plus pour l’atteindre : son signal est retardé de $\tau$. Le signal étant périodique, il retrouve la même allure que celui de $A$ quand $\tau$ est un multiple de $T$, c’est-à-dire quand $x$ est un multiple de $v\,T = \lambda$. Après cinq coïncidences, $5\lambda = 1,72$ m, donc $\lambda = 0,344$ m et

  $$
  v = \lambda\,f = 0,344 \times 1\,000 = 344\ \text{m·s}^{-1}.
  $$

  > **3. Démarche.** On compare l’incertitude sur une mesure de position à la distance mesurée.

  L’incertitude sur le repérage de la position de $B$ est la même, que l’on mesure $\lambda$ ou $5\lambda$. En mesurant $5\lambda$ puis en divisant par $5$, on divise l’incertitude sur $\lambda$ par $5$.

  > **4. Démarche.** $\tau = \dfrac{x}{v}$, puis on compare à la période.

  $\tau = \dfrac{0,86}{344} = 2,5 \times 10^{-3}$ s $= 2,5\,T$. Le retard vaut un nombre entier de périodes plus une demi-période : les maximums de l’un coïncident avec les minimums de l’autre. Les signaux sont en opposition de phase.

  > **5. Démarche.** On isole $\theta$ dans $v = 331 + 0,60\,\theta$.

  $\theta = \dfrac{344 - 331}{0,60} \approx 22$ °C.

  > **6. Démarche.** On refait le calcul avec les valeurs extrêmes de $d$.

  Pour $d = 1,71$ m : $v = \dfrac{1,71}{5} \times 1\,000 = 342$ m·s⁻¹ et $\theta \approx 18$ °C. Pour $d = 1,73$ m : $v = 346$ m·s⁻¹ et $\theta = 25$ °C. La température est comprise entre $18$ et $25$ °C : le « thermomètre » est très imprécis. Une erreur de $1$ cm, soit $0,6$ % de la distance, donne une erreur de $2$ m·s⁻¹ sur $v$, ce qui correspond à plus de $3$ °C.

  > **7. Démarche.** Une erreur de $1$ °C correspond à $0,60$ m·s⁻¹ sur $v$, c’est-à-dire une erreur relative de $\dfrac{0,60}{344}$ ; elle doit être celle de la mesure de distance.

  Il faut que $\dfrac{0,01}{d} \leq \dfrac{0,60}{344}$, soit $d \geq \dfrac{0,01 \times 344}{0,60} \approx 5,7$ m, c’est-à-dire plus de $16$ longueurs d’onde. C’est possible en théorie, mais difficile : le son s’affaiblit avec la distance, et les réflexions sur les murs perturbent les signaux. On préférera un vrai thermomètre…

  > **8. Démarche.** La célérité dépend du milieu, pas de la fréquence ; $\lambda = \dfrac{v}{f}$.

  La célérité reste $344$ m·s⁻¹ (même air, même température) ; la longueur d’onde est divisée par $2$ : $\lambda = 0,172$ m. Si la célérité dépendait de la fréquence, les sons graves et aigus d’un même morceau de musique, émis ensemble, arriveraient décalés aux auditeurs éloignés de la scène : la musique serait déformée. Heureusement, dans l’air, tous les sons audibles se propagent à la même célérité.

  **À retenir.** La longueur d’onde est la distance parcourue par l’onde pendant une période : $\lambda = v\,T = \dfrac{v}{f}$. Deux points séparés d’un nombre entier de longueurs d’onde vibrent en phase. Pour mesurer précisément une petite longueur, on en mesure plusieurs à la suite.
---
