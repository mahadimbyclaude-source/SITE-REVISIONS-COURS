---
titre: Le rendement global d’une perceuse sans fil
type: application
notion: Rendement et pertes
difficulte: Moyen
ordre: 8

enonce: |
  Dans une perceuse sans fil, l’énergie de la batterie passe successivement par une carte de commande (rendement $0,96$), un moteur électrique (rendement $0,75$) et un réducteur à engrenages (rendement $0,90$), avant d’arriver au mandrin. Le mandrin doit recevoir une puissance de $162$ W.

  1. Calculer le rendement global de la perceuse.
  2. En déduire la puissance prélevée sur la batterie.
  3. Calculer la puissance à l’entrée et à la sortie de chaque composant, puis les pertes de chacun.
  4. Quel composant faudrait-il améliorer en priorité pour augmenter l’autonomie ? Justifier.

indices:
  - |
    Les composants sont en série : $\eta_\text{global} = \eta_1 \times \eta_2 \times \eta_3$, puis $P_a = \dfrac{P_u}{\eta_\text{global}}$.
  - |
    Partir de la batterie : chaque composant fournit $\eta \times$ (puissance reçue), et cette puissance est reçue par le suivant. Les pertes d’un composant sont la différence entre ce qu’il reçoit et ce qu’il fournit.

correction: |
  > **1. Démarche.** Les trois composants sont en série : le rendement global est le produit des rendements.

  $\eta_\text{global} = 0,96 \times 0,75 \times 0,90 = 0,648$.

  > **2. Démarche.** On remonte la chaîne : la puissance prélevée sur la batterie est la puissance utile divisée par le rendement global.

  $P_a = \dfrac{162}{0,648} = 250$ W.

  > **3. Démarche.** On descend la chaîne depuis la batterie : la puissance utile d’un composant est la puissance absorbée du suivant.

  | Composant | Puissance reçue | Puissance fournie | Pertes |
  | --- | --- | --- | --- |
  | Carte de commande | $250$ W | $0,96 \times 250 = 240$ W | $10$ W |
  | Moteur | $240$ W | $0,75 \times 240 = 180$ W | $60$ W |
  | Réducteur | $180$ W | $0,90 \times 180 = 162$ W | $18$ W |

  Vérification : $10 + 60 + 18 = 88$ W $= 250 - 162$.

  > **4. Démarche.** On cherche le composant qui perd le plus de puissance : c’est lui qui pèse le plus sur la consommation.

  Le moteur perd $60$ W sur les $88$ W de pertes, soit plus des deux tiers. C’est lui qu’il faut améliorer en priorité (par exemple avec un moteur sans balais, de meilleur rendement) : la batterie fournirait moins de puissance pour le même travail, et l’autonomie augmenterait.

  **À retenir.** Dans une chaîne en série, $\eta_\text{global}$ est le produit des rendements, et $P_a = \dfrac{P_u}{\eta_\text{global}}$. Pour améliorer une chaîne, on s’attaque au composant qui a les plus grosses pertes.
---
