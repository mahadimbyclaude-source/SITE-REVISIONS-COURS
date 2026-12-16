---
titre: Le régulateur de vitesse
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - systemes-asservis
ordre: 1

enonce: |
  On modélise le régulateur de vitesse d’une voiture en régime permanent. La commande $u$ (ouverture du papillon, en %) est élaborée par un correcteur proportionnel : $u = K_c\,(C - S)$, où $C$ est la consigne de vitesse et $S$ la vitesse (en km/h), mesurée par un capteur de gain $1$. La voiture répond à la commande avec un gain $G = 2$ km/h par % : sur le plat, $S = G\,u$. Dans une côte, tout se passe comme si une partie de la commande servait à monter : $S = G\,(u - P)$, avec $P = 15$ %.

  **Partie A. Boucle ouverte**

  1. Sans régulateur, le conducteur règle la commande pour rouler à $110$ km/h sur le plat. Quelle commande $u$ choisit-il ?
  2. Avec cette même commande, à quelle vitesse la voiture monte-t-elle la côte ?

  **Partie B. Boucle fermée**

  3. Tracer le schéma-bloc du régulateur, avec la perturbation $P$.
  4. Montrer que $S = \dfrac{K_c G}{1 + K_c G}\,C - \dfrac{G}{1 + K_c G}\,P$.
  5. Pour $K_c = 20$ et $C = 110$ km/h, calculer la vitesse sur le plat et dans la côte, ainsi que la commande dans chaque cas.
  6. Même question pour $K_c = 100$. Conclure sur l’effet du gain.

  **Partie C. Limites**

  7. Le conducteur relève brusquement la consigne de $100$ à $110$ km/h. Calculer la commande demandée à cet instant avec $K_c = 100$. Que se passe-t-il réellement ?
  8. Les constructeurs utilisent un correcteur avec une action intégrale. Quel est son intérêt ici ?

indices:
  - |
    Boucle ouverte : $u = \dfrac{110}{G}$ ; dans la côte, $S = G\,(u - P)$.
  - |
    On remplace $u = K_c\,(C - S)$ dans $S = G\,(u - P)$, puis on isole $S$. La commande ne peut pas dépasser $100$ %.

correction: |
  > **1. Démarche.** Sur le plat, $S = G\,u$.

  $u = \dfrac{110}{2} = 55$ %.

  > **2. Démarche.** $S = G\,(u - P)$.

  $S = 2 \times (55 - 15) = 80$ km/h : la voiture perd $30$ km/h.

  > **3. Démarche.** On place le comparateur, le correcteur, la perturbation et la voiture, puis le retour.

  $C$ → comparateur ($+$ / $-$) → $\varepsilon$ → correcteur $K_c$ → $u$ → sommateur ($u - P$) → voiture $G$ → $S$ ; $S$ est mesurée (gain $1$) et revient au comparateur.

  > **4. Démarche.** On remplace $u$.

  $S = G\,K_c\,(C - S) - G\,P$, donc $S\,(1 + K_c G) = K_c G\,C - G\,P$, d’où la formule.

  > **5. Démarche.** $K_c G = 40$.

  Plat : $S = \dfrac{40}{41} \times 110 \approx 107,3$ km/h, avec $u = 20 \times 2,7 \approx 54$ %. Côte : $S = 107,3 - \dfrac{2 \times 15}{41} \approx 106,6$ km/h, avec $u = 20 \times 3,4 \approx 68$ %.

  > **6. Démarche.** $K_c G = 200$.

  Plat : $S = \dfrac{200}{201} \times 110 \approx 109,5$ km/h ; côte : $S \approx 109,3$ km/h. Les commandes valent environ $55$ % et $70$ %. Plus le gain est grand, plus la vitesse est proche de la consigne et moins la côte la modifie.

  > **7. Démarche.** À l’instant du changement, $S = 100$ km/h et $C = 110$ km/h.

  $u = 100 \times 10 = 1\,000$ % : c’est impossible, la commande est limitée à $100$ % (pied au plancher). L’actionneur **sature** : la voiture accélère au maximum de ses possibilités, puis la commande redescend quand la vitesse approche de la consigne. Un gain élevé rend aussi la conduite brutale, désagréable pour les passagers.

  > **8. Démarche.** On rappelle l’effet d’une action intégrale.

  Elle annule l’écart statique : la voiture roule exactement à $110$ km/h, sur le plat comme en côte, sans avoir besoin d’un gain proportionnel très grand, ce qui permet une conduite plus douce.

  **À retenir.** La boucle fermée compense presque entièrement les perturbations ; un grand gain améliore la précision mais se heurte à la saturation de l’actionneur et au confort. L’action intégrale annule l’écart statique.
---
