---
titre: La mise au point d’un objectif
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - lentilles-et-images
ordre: 1
enonce: |
  L’objectif d’un appareil photo est modélisé par une lentille mince convergente de distance focale $f' = 50$ mm. Le capteur, de $24$ mm de hauteur, est fixe. Pour faire la mise au point, un moteur déplace la lentille : la distance $\overline{OA'}$ entre la lentille et le capteur peut varier de $50$ mm à $55$ mm.

  On utilise la relation de conjugaison $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$ et le grandissement $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$.

  **Partie A. De l’infini à la distance minimale**

  1. Où se forme l’image d’un objet très éloigné ? Où faut-il placer le capteur ?
  2. Calculer $\overline{OA'}$ pour un objet situé à $10$ m, puis à $1,0$ m devant la lentille. De combien la lentille doit-elle se déplacer par rapport au réglage « infini » ? Dans quel sens ?
  3. Quelle est la distance minimale de mise au point de cet objectif ?
  4. Montrer que, pour un objet éloigné, $\overline{OA'} - f' \approx \dfrac{f'^2}{\lvert \overline{OA} \rvert}$. Retrouver ainsi le résultat de la question 2 pour l’objet à $10$ m.

  **Partie B. Cadrer une personne**

  5. Une personne de $1,80$ m se tient à $10$ m. Calculer la taille de son image sur le capteur. Est-elle droite ou renversée ?
  6. À quelle distance doit-elle se placer, au minimum, pour apparaître en entier dans la hauteur du capteur ?
  7. On remplace l’objectif par un téléobjectif de distance focale $200$ mm. Quelle est maintenant la taille de l’image de la personne à $10$ m ? Peut-on la photographier en entier ?

  **Partie C. La photo d’un insecte**

  8. Pour photographier un insecte de $5$ mm de long à $10$ cm de l’objectif de $50$ mm, on intercale une « bague allonge » entre l’objectif et le boîtier, qui éloigne la lentille du capteur. Quelle longueur doit avoir la bague ? Quelle est alors la taille de l’image de l’insecte ?
indices:
  - |
    Piste générale : pour un objet très éloigné, $\dfrac{1}{\overline{OA}}$ est presque nul : l’image se forme dans le plan focal image. Plus l’objet est proche, plus l’image s’éloigne de la lentille. La distance minimale correspond au plus grand $\overline{OA'}$ possible.
  - |
    Plus précis : pour $\overline{OA} = -1\,000$ mm, $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50} - \dfrac{1}{1\,000}$, d’où $\overline{OA'} \approx 52,6$ mm. Pour $\overline{OA'} = 55$ mm, $\dfrac{1}{\overline{OA}} = \dfrac{1}{55} - \dfrac{1}{50}$. Il faut $\lvert\gamma\rvert \leq \dfrac{24}{1\,800}$.
correction: |
  > **1. Démarche.** On fait tendre $\overline{OA}$ vers $-\infty$ dans la relation de conjugaison.

  Pour un objet très éloigné, $\dfrac{1}{\overline{OA}} \approx 0$, donc $\overline{OA'} \approx f' = 50$ mm : l’image se forme dans le plan focal image. Le capteur doit être à $50$ mm de la lentille (réglage « infini »).

  > **2. Démarche.** On applique la relation de conjugaison en millimètres.

  - Objet à $10$ m : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50} + \dfrac{1}{-10\,000} = \dfrac{199}{10\,000}$, donc $\overline{OA'} \approx 50,25$ mm.
  - Objet à $1,0$ m : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50} - \dfrac{1}{1\,000} = \dfrac{19}{1\,000}$, donc $\overline{OA'} \approx 52,6$ mm.

  Par rapport au réglage « infini », la lentille doit s’éloigner du capteur de $0,25$ mm, puis de $2,6$ mm : plus l’objet est proche, plus il faut avancer l’objectif.

  > **3. Démarche.** On cherche $\overline{OA}$ pour la plus grande valeur possible, $\overline{OA'} = 55$ mm.

  $$
  \frac{1}{\overline{OA}} = \frac{1}{55} - \frac{1}{50} = \frac{50 - 55}{2\,750} = -\frac{1}{550} \iff \overline{OA} = -550\ \text{mm}.
  $$

  On ne peut pas faire la mise au point sur un objet situé à moins de $55$ cm de l’objectif.

  > **4. Démarche.** On écrit $\overline{OA'} = \dfrac{f'\,\overline{OA}}{\overline{OA} + f'}$, puis on calcule $\overline{OA'} - f'$ et on utilise $\lvert\overline{OA}\rvert$ grand devant $f'$.

  De la relation de conjugaison, $\overline{OA'} = \dfrac{f'\,\overline{OA}}{\overline{OA} + f'}$, donc

  $$
  \overline{OA'} - f' = \frac{f'\,\overline{OA} - f'\,\overline{OA} - f'^2}{\overline{OA} + f'} = \frac{-f'^2}{\overline{OA} + f'} \approx \frac{f'^2}{\lvert\overline{OA}\rvert} \quad \text{si } \lvert\overline{OA}\rvert \gg f'.
  $$

  Pour l’objet à $10$ m : $\dfrac{50^2}{10\,000} = 0,25$ mm. On retrouve le résultat de la question 2.

  > **5. Démarche.** $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$, puis taille de l’image $= \lvert\gamma\rvert \times$ taille de l’objet.

  $\gamma = \dfrac{50,25}{-10\,000} \approx -5,0 \times 10^{-3}$. L’image mesure $5,0 \times 10^{-3} \times 1\,800 \approx 9,0$ mm ; $\gamma < 0$ : elle est renversée.

  > **6. Démarche.** Il faut $\lvert\gamma\rvert \leq \dfrac{24}{1\,800}$ ; pour un objet éloigné, $\lvert\gamma\rvert \approx \dfrac{f'}{\lvert\overline{OA}\rvert}$, ce que l’on vérifie ensuite.

  Pour un objet éloigné, $\overline{OA'} \approx f'$ et $\lvert\gamma\rvert \approx \dfrac{f'}{\lvert\overline{OA}\rvert}$. La condition devient $\lvert\overline{OA}\rvert \geq \dfrac{50 \times 1\,800}{24} = 3\,750$ mm. Un calcul exact (avec $\overline{OA'} = 50,7$ mm) donne $3,8$ m. La personne doit se tenir à au moins $3,8$ m environ.

  > **7. Démarche.** Même calcul avec $f' = 200$ mm.

  $\dfrac{1}{\overline{OA'}} = \dfrac{1}{200} - \dfrac{1}{10\,000}$, donc $\overline{OA'} \approx 204$ mm, et $\lvert\gamma\rvert \approx \dfrac{204}{10\,000} \approx 0,020$. L’image mesure $0,020 \times 1\,800 \approx 37$ mm, plus que la hauteur du capteur : on ne peut photographier qu’une partie de la personne (le buste). Un téléobjectif grossit davantage.

  > **8. Démarche.** On calcule $\overline{OA'}$ pour $\overline{OA} = -100$ mm ; la bague doit fournir l’écart avec le maximum de l’objectif.

  $\dfrac{1}{\overline{OA'}} = \dfrac{1}{50} - \dfrac{1}{100} = \dfrac{1}{100}$, donc $\overline{OA'} = 100$ mm. L’objectif ne peut aller que jusqu’à $55$ mm : la bague doit mesurer au moins $100 - 55 = 45$ mm (avec l’objectif réglé au maximum), ou $50$ mm avec l’objectif réglé sur l’infini. Alors $\gamma = \dfrac{100}{-100} = -1$ : l’image de l’insecte mesure $5$ mm, autant que l’insecte. C’est la « macrophotographie » au rapport $1:1$.

  **À retenir.** Plus l’objet se rapproche d’une lentille convergente, plus son image s’en éloigne : la mise au point consiste à régler la distance lentille-capteur. Pour un objet lointain, l’image est proche du plan focal et sa taille est à peu près proportionnelle à $f'$ : une grande distance focale grossit davantage.
---
