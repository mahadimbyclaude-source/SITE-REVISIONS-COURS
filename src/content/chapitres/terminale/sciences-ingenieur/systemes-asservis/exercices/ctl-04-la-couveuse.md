---
titre: La couveuse
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - systemes-asservis
ordre: 4

enonce: |
  Une couveuse doit maintenir les œufs à $37,5$ °C, à $\pm 0,2$ °C près, alors que la température de la pièce $T_e$ varie entre $15$ °C et $25$ °C. Elle est chauffée par une résistance de puissance réglable $u$ (en %). En régime permanent, l’écart entre l’intérieur et la pièce est proportionnel à la puissance : $T - T_e = K\,u$, avec $K = 0,5$ °C par %. En boucle ouverte, la couveuse se comporte comme un premier ordre de constante de temps $\tau = 30$ min.

  **Partie A. Boucle ouverte**

  1. Quelle puissance faut-il pour obtenir $37,5$ °C quand la pièce est à $15$ °C ?
  2. Avec cette même puissance, quelle température obtient-on si la pièce passe à $25$ °C ? Conclure.

  **Partie B. Correcteur proportionnel**

  La puissance est maintenant élaborée par un correcteur proportionnel : $u = K_c\,(T_c - T)$, avec $T_c = 37,5$ °C.

  3. Montrer que $T = \dfrac{K K_c\,T_c + T_e}{1 + K K_c}$ et que l’écart vaut $T_c - T = \dfrac{T_c - T_e}{1 + K K_c}$.
  4. Pour $K_c = 20$ % par °C, calculer la température obtenue pour $T_e = 15$ °C et pour $T_e = 25$ °C. Le cahier des charges est-il respecté ?
  5. Calculer le gain $K_c$ minimal qui respecte le cahier des charges dans le cas le plus défavorable.
  6. Pour ce gain, calculer la constante de temps en boucle fermée (on admet $\tau_\text{BF} = \dfrac{\tau}{1 + K K_c}$). En réalité, la sonde de température met environ $1$ min à réagir. Pourquoi ce réglage risque-t-il de faire osciller la température ?

  **Partie C. Correcteur proportionnel-intégral**

  7. Avec un correcteur PI, l’écart statique est nul. Calculer la puissance en régime permanent pour $T_e = 15$ °C et pour $T_e = 25$ °C.
  8. Expliquer comment l’action intégrale « trouve » ces puissances sans connaître $T_e$.

indices:
  - |
    Boucle ouverte : $u = \dfrac{T - T_e}{K}$. Boucle fermée : on remplace $u$ dans $T - T_e = K\,u$ et on isole $T$.
  - |
    Cas le plus défavorable : la pièce la plus froide. On résout $\dfrac{37,5 - 15}{1 + 0,5\,K_c} \leq 0,2$.

correction: |
  > **1. Démarche.** $u = \dfrac{T - T_e}{K}$.

  $u = \dfrac{22,5}{0,5} = 45$ %.

  > **2. Démarche.** $T = T_e + K\,u$.

  $T = 25 + 0,5 \times 45 = 47,5$ °C : dix degrés de trop, les embryons mourraient. La boucle ouverte ne convient pas.

  > **3. Démarche.** On remplace $u$.

  $T - T_e = K K_c\,(T_c - T)$, donc $T\,(1 + K K_c) = K K_c\,T_c + T_e$, ce qui donne $T$. Puis $T_c - T = \dfrac{T_c\,(1 + K K_c) - K K_c\,T_c - T_e}{1 + K K_c} = \dfrac{T_c - T_e}{1 + K K_c}$.

  > **4. Démarche.** $K K_c = 10$.

  $T_e = 15$ °C : écart $\dfrac{22,5}{11} \approx 2,0$ °C, donc $T \approx 35,5$ °C. $T_e = 25$ °C : écart $\dfrac{12,5}{11} \approx 1,1$ °C, donc $T \approx 36,4$ °C. Les variations sont bien réduites par rapport à la boucle ouverte, mais l’écart dépasse $0,2$ °C : le cahier des charges n’est pas respecté.

  > **5. Démarche.** On résout l’inéquation pour $T_e = 15$ °C.

  $1 + 0,5\,K_c \geq \dfrac{22,5}{0,2} = 112,5$, donc $K_c \geq 223$ % par °C.

  > **6. Démarche.** $1 + K K_c \approx 112,5$.

  $\tau_\text{BF} = \dfrac{30}{112,5} \approx 0,27$ min, soit environ $16$ s. Le modèle prévoit une réponse très rapide, mais la sonde réagit en $1$ min : la puissance continue à varier à partir d’une mesure en retard. Avec un gain aussi grand ($1$ °C d’écart demanderait $223$ % de puissance), la commande passe sans cesse de $0$ à $100$ %, et la température oscille autour de la consigne.

  > **7. Démarche.** Écart nul : $T = 37,5$ °C, puis $u = \dfrac{T - T_e}{K}$.

  $T_e = 15$ °C : $u = 45$ % ; $T_e = 25$ °C : $u = \dfrac{12,5}{0,5} = 25$ %.

  > **8. Démarche.** On décrit le fonctionnement de l’intégration.

  L’action intégrale augmente la puissance tant que la température est sous la consigne, et la diminue tant qu’elle est au-dessus. La puissance cesse de varier seulement quand l’écart est nul : elle se stabilise d’elle-même à la valeur nécessaire, quelle que soit la température de la pièce, sans qu’il faille la mesurer ni utiliser un gain énorme.

  **À retenir.** Un correcteur proportionnel réduit l’effet des perturbations, mais il faudrait un gain très grand (donc des oscillations) pour une grande précision. L’action intégrale annule l’écart statique avec un gain modéré.
---
