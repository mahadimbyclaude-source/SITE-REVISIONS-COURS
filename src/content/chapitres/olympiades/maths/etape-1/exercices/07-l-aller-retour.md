---
titre: L’aller-retour
type: olympiade
theme: Algèbre
difficulte: Facile
duree_estimee: 15
ordre: 7
enonce: |
  Une voiture fait un aller-retour entre deux villes. À l’aller, elle roule à $60$ km/h. Au retour, à cause de la pluie, elle roule à $40$ km/h.

  1. On suppose que les villes sont distantes de $120$ km. Calculer la durée totale du trajet, puis la vitesse moyenne sur l’aller-retour. Est-ce $50$ km/h ?
  2. Montrer que la vitesse moyenne est la même quelle que soit la distance entre les deux villes.
  3. Une autre voiture fait l’aller à $40$ km/h. À quelle vitesse doit-elle rouler au retour pour que sa vitesse moyenne sur l’aller-retour soit de $80$ km/h ?
indices:
  - |
    Piste générale : la vitesse moyenne est la distance **totale** divisée par la durée **totale**. Ce n’est pas la moyenne des deux vitesses.
  - |
    Plus précis : appelle $d$ la distance entre les deux villes. La durée de l’aller est $\dfrac{d}{60}$ et celle du retour est $\dfrac{d}{40}$. Pour la question 3, compare la durée de l’aller avec la durée totale nécessaire.
correction: |
  > **1. Démarche.** On calcule la durée de chaque trajet, puis on divise la distance totale par la durée totale.

  **Étape 1 : les durées.** L’aller dure $\dfrac{120}{60} = 2$ heures et le retour $\dfrac{120}{40} = 3$ heures. Le total est de $5$ heures.

  **Étape 2 : la vitesse moyenne.** La voiture a parcouru $240$ km en $5$ heures :

  $$
  \frac{240}{5} = 48
  $$

  **Conclusion.** La vitesse moyenne est de $48$ km/h, et non de $50$ km/h. C’est logique : la voiture passe **plus de temps** à rouler lentement.

  > **2. Démarche.** On remplace $120$ par une lettre $d$, et on vérifie que $d$ se simplifie à la fin.

  **Étape 1 : la durée totale.** On met les fractions au même dénominateur $120$ :

  $$
  \begin{aligned}
  \frac{d}{60} + \frac{d}{40} &= \frac{2d}{120} + \frac{3d}{120} \\
  &= \frac{5d}{120} \\
  &= \frac{d}{24}
  \end{aligned}
  $$

  **Étape 2 : la vitesse moyenne.** La distance totale est $2d$. Diviser par $\dfrac{d}{24}$, c’est multiplier par $\dfrac{24}{d}$ :

  $$
  2d \times \frac{24}{d} = 48
  $$

  **Conclusion.** La distance $d$ s’est simplifiée : la vitesse moyenne vaut toujours $48$ km/h.

  > **3. Démarche.** On calcule la durée totale qu’il faudrait pour avoir $80$ km/h de moyenne, et on la compare à la durée de l’aller.

  **Étape 1 : la durée totale voulue.** La distance totale est $2d$. À $80$ km/h de moyenne, il faudrait une durée totale de

  $$
  \frac{2d}{80} = \frac{d}{40}.
  $$

  **Étape 2 : la durée de l’aller.** À $40$ km/h, l’aller dure déjà $\dfrac{d}{40}$.

  **Étape 3 : la comparaison.** L’aller a utilisé **tout** le temps disponible : il resterait $0$ heure pour le retour.

  **Conclusion.** C’est impossible, même en roulant extrêmement vite au retour.

  **À retenir.** On ne fait pas la moyenne de deux vitesses : on revient à la définition, distance totale divisée par durée totale. Et quand une valeur n’est pas donnée, on la nomme par une lettre : elle peut disparaître dans le calcul.
---
