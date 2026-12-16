---
titre: Un capteur non unitaire
type: application
notion: Fonction de transfert en boucle fermée
difficulte: Moyen
ordre: 5

enonce: |
  La vitesse d’un moteur est asservie. La consigne est une tension $U_c$ (en V). Une dynamo tachymétrique mesure la vitesse $N$ et fournit une tension $U_m = B\,N$, avec $B = 0,010$ V par tr/min. La chaîne directe (amplificateur et moteur) a un gain $A = 2\,000$ tr/min par volt d’écart.

  1. Quelle est l’unité de l’écart $\varepsilon = U_c - U_m$ ?
  2. Calculer le gain de boucle $A\,B$. A-t-il une unité ?
  3. Calculer la vitesse obtenue pour $U_c = 10$ V.
  4. Quelle vitesse obtiendrait-on avec un gain $A$ infini ? Comment faut-il régler $U_c$ pour obtenir $1\,500$ tr/min avec ce montage ?

indices:
  - |
    $N = \dfrac{A}{1 + A\,B}\,U_c$.
  - |
    Quand $A\,B$ est grand, $N \approx \dfrac{U_c}{B}$.

correction: |
  > **1. Démarche.** On compare deux tensions.

  L’écart est une tension, en volts.

  > **2. Démarche.** Produit des deux gains.

  $A\,B = 2\,000 \times 0,010 = 20$, sans unité (tr/min par V multiplié par V par tr/min).

  > **3. Démarche.** Formule de la boucle fermée.

  $N = \dfrac{2\,000}{21} \times 10 \approx 952$ tr/min.

  > **4. Démarche.** Limite de $\dfrac{A}{1 + A\,B}$ quand $A$ devient grand.

  $N \to \dfrac{U_c}{B} = \dfrac{10}{0,010} = 1\,000$ tr/min. Avec ce montage, $N = 95,2 \times U_c$, donc pour $1\,500$ tr/min il faut $U_c = \dfrac{1\,500}{95,2} \approx 15,8$ V.

  **À retenir.** En boucle fermée, la sortie tend vers $\dfrac{C}{B}$ quand le gain de boucle est grand : la précision repose alors sur le capteur.
---
