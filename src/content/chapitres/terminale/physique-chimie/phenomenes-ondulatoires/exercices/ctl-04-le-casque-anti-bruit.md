---
titre: Haut-parleurs et casque anti-bruit
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - phenomenes-ondulatoires
  - Fonctions sinus et cosinus (maths)
ordre: 4

enonce: |
  Célérité du son : $c = 340$ m·s⁻¹.

  **Partie A. Deux haut-parleurs**

  Deux haut-parleurs A et B, distants de $d = 1,0$ m, émettent en phase un son de fréquence $680$ Hz. Un micro se déplace sur le segment $[AB]$ ; on note $x = AM$.

  1. Exprimer la différence de marche $\delta = \lvert MA - MB \rvert$ en fonction de $x$ et $d$.
  2. Montrer que deux minima consécutifs sont distants de $\dfrac{\lambda}{2}$ et calculer cette distance.
  3. Le micro se déplace maintenant sur une droite parallèle à $(AB)$, à $D = 4,0$ m. Par analogie avec les fentes d’Young, calculer la distance entre deux maxima voisins.

  **Partie B. Le casque à réduction active de bruit**

  Un micro capte le bruit extérieur, modélisé par $s(t) = A \cos(\omega t)$ ; le casque émet $-A\cos(\omega(t - \tau))$, où $\tau$ est un petit retard dû à l’électronique.

  4. Que se passe-t-il si $\tau = 0$ ?
  5. Montrer que le signal résultant a pour amplitude $2A\left\lvert \sin\left(\dfrac{\omega\,\tau}{2}\right) \right\rvert$.
  6. Avec $\tau = 50$ µs, calculer l’atténuation en décibels, $20 \log\left(2\left\lvert \sin\left(\dfrac{\omega\,\tau}{2}\right) \right\rvert\right)$, pour un bruit de $200$ Hz (moteur d’avion), puis de $2\,000$ Hz (voix).
  7. Pourquoi ces casques sont-ils efficaces contre les bruits graves, mais beaucoup moins contre les voix ?

indices:
  - |
    $\cos p - \cos q = -2 \sin\left(\dfrac{p + q}{2}\right) \sin\left(\dfrac{p - q}{2}\right)$.
  - |
    $\omega = 2\pi f$.

correction: |
  > **1. Démarche.** $MA = x$, $MB = d - x$.

  $\delta = \lvert 2x - d \rvert$.

  > **2. Démarche.** Minima : $\delta = \left(k + \tfrac12\right)\lambda$.

  Quand $x$ augmente de $\dfrac{\lambda}{2}$, $\delta$ varie de $\lambda$ : on passe d’un minimum au suivant. $\lambda = 0,50$ m, donc les minima sont distants de $0,25$ m.

  > **3. Démarche.** $i = \dfrac{\lambda\,D}{d}$.

  $i = \dfrac{0,50 \times 4,0}{1,0} = 2,0$ m.

  > **4. Démarche.** Somme.

  $A\cos(\omega t) - A\cos(\omega t) = 0$ : le bruit est totalement annulé (interférences destructives).

  > **5. Démarche.** Formule de factorisation.

  $A\left[\cos(\omega t) - \cos(\omega t - \omega\tau)\right] = -2A \sin\left(\omega t - \dfrac{\omega\tau}{2}\right)\sin\left(\dfrac{\omega\tau}{2}\right)$ : signal sinusoïdal d’amplitude $2A\left\lvert\sin\left(\dfrac{\omega\tau}{2}\right)\right\rvert$.

  > **6. Démarche.** $\dfrac{\omega\tau}{2} = \pi f \tau$.

  $200$ Hz : $2\sin(0,0314) \approx 0,063$, soit $-24$ dB. $2\,000$ Hz : $2\sin(0,314) \approx 0,62$, soit $-4$ dB.

  > **7. Démarche.** Le retard compte par rapport à la période.

  Pour un son grave, le retard est petit devant la période : l’opposition de phase est presque parfaite. Pour un son aigu, le même retard est une fraction notable de la période, et l’annulation est médiocre.

  **À retenir.** Les interférences destructives exigent une opposition de phase précise ; un petit décalage temporel suffit à les dégrader aux hautes fréquences.
---
