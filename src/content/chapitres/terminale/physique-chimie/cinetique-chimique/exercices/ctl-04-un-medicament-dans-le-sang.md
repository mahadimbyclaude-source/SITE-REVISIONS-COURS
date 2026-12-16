---
titre: Un médicament dans le sang
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - cinetique-chimique
  - Suites (maths)
ordre: 4

enonce: |
  Un médicament injecté par voie intraveineuse est éliminé par l’organisme selon une loi de vitesse d’ordre $1$ : sa concentration dans le sang décroît selon $C(t) = C_0\,\mathrm{e}^{-k\,t}$. Son temps de demi-vie (temps de demi-réaction) vaut $6,0$ h. Chaque injection augmente instantanément la concentration de $10$ mg·L⁻¹.

  Pour être efficace, la concentration doit rester supérieure à $5,0$ mg·L⁻¹ ; elle devient toxique au-delà de $20$ mg·L⁻¹.

  **Partie A. Une seule dose**

  1. Calculer $k$.
  2. Après une injection unique, pendant combien de temps le médicament reste-t-il efficace ?

  **Partie B. Des doses répétées**

  On injecte une dose toutes les $\tau = 8,0$ h. On note $M_n$ la concentration juste après la $n$-ième injection, et $r = \mathrm{e}^{-k\,\tau}$.

  3. Calculer $r$. Montrer que $M_{n+1} = r\,M_n + 10$, avec $M_1 = 10$ mg·L⁻¹.
  4. Calculer $M_2$, $M_3$ et $M_4$, ainsi que les concentrations juste avant chaque nouvelle injection.
  5. On pose $u_n = M_n - \ell$, avec $\ell = \dfrac{10}{1 - r}$. Montrer que $(u_n)$ est géométrique. En déduire $M_n$ et sa limite.
  6. Calculer les concentrations maximale et minimale en régime établi. Le traitement est-il efficace et sans danger ?
  7. Au bout de combien d’injections atteint-on $90$ % de la concentration maximale du régime établi ?

  **Partie C. L’arrêt du traitement**

  8. Après de nombreuses injections, on arrête le traitement. Combien de temps faut-il pour que la concentration redescende sous $1,0$ mg·L⁻¹ ?

indices:
  - |
    Pendant $\tau$, la concentration est multipliée par $r = \mathrm{e}^{-k\tau}$ ; puis l’injection ajoute $10$ mg·L⁻¹.
  - |
    $u_{n+1} = r\,u_n$, donc $M_n = \ell - (\ell - 10)\,r^{\,n-1} = \ell\,(1 - r^n)$.

correction: |
  > **1. Démarche.** $k = \dfrac{\ln 2}{t_{\frac{1}{2}}}$.

  $k = \dfrac{0,693}{6,0} \approx 0,116$ h⁻¹.

  > **2. Démarche.** $C(t) = 5,0$ pour $C_0 = 10$ : $\mathrm{e}^{-kt} = \dfrac{1}{2}$.

  Exactement $t_{\frac{1}{2}} = 6,0$ h.

  > **3. Démarche.** Décroissance pendant $\tau$, puis ajout.

  $r = \mathrm{e}^{-0,116 \times 8,0} \approx 0,40$. Juste avant l’injection $n + 1$, la concentration vaut $r\,M_n$ ; l’injection ajoute $10$ : $M_{n+1} = r\,M_n + 10$.

  > **4. Démarche.** On itère (en mg·L⁻¹).

  $M_2 \approx 14,0$ ; $M_3 \approx 15,5$ ; $M_4 \approx 16,2$. Juste avant les injections : $4,0$ ; $5,5$ ; $6,2$ ; $6,4$.

  > **5. Démarche.** $u_{n+1} = r\,M_n + 10 - \ell = r\,(M_n - \ell)$, car $\ell = r\,\ell + 10$.

  $(u_n)$ est géométrique de raison $r$ et de premier terme $u_1 = 10 - \ell$. Donc $M_n = \ell + (10 - \ell)\,r^{\,n-1} = \ell\,(1 - r^n)$ ; comme $0 < r < 1$, $M_n$ tend vers $\ell = \dfrac{10}{1 - 0,397} \approx 16,6$ mg·L⁻¹.

  > **6. Démarche.** Maximum $\ell$, minimum $r\,\ell$.

  $C_\text{max} \approx 16,6$ mg·L⁻¹ $< 20$ et $C_\text{min} \approx 0,40 \times 16,6 \approx 6,6$ mg·L⁻¹ $> 5,0$ : en régime établi, le traitement est efficace et sans danger. Mais juste avant la deuxième injection ($4,0$ mg·L⁻¹), la concentration passe sous le seuil d’efficacité : on donne parfois une première dose plus forte (« dose de charge »).

  > **7. Démarche.** $1 - r^n \geq 0,90$, soit $r^n \leq 0,10$.

  $n \geq \dfrac{\ln 0,10}{\ln r} \approx 2,5$ : dès la troisième injection.

  > **8. Démarche.** $16,6\,\mathrm{e}^{-kt} = 1,0$.

  $t = \dfrac{\ln 16,6}{0,116} \approx 24$ h, soit environ $4$ demi-vies.

  **À retenir.** Une élimination d’ordre $1$ multiplie la concentration par un même facteur à chaque intervalle de temps : avec des doses répétées, on obtient une suite arithmético-géométrique qui converge vers un régime établi.
---
