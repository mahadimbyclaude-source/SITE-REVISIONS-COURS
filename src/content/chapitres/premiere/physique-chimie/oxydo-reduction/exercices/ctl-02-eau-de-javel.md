---
titre: L’eau de Javel et le danger des mélanges
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - oxydo-reduction
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 2

enonce: |
  L’eau de Javel est une solution désinfectante qui contient des ions hypochlorite $\mathrm{ClO^-}$, des ions chlorure $\mathrm{Cl^-}$ et des ions sodium $\mathrm{Na^+}$. L’étiquette précise : « Ne pas mélanger avec d’autres produits : peut libérer des gaz dangereux (chlore). »

  Données :
  - couples : $\couple{ClO^-}{Cl^-}$, $\couple{ClO^-}{Cl_2}$ et $\couple{Cl_2}{Cl^-}$ ;
  - volume molaire des gaz : $V_\mathrm{m} = 24,0$ L·mol⁻¹ ; $M(\mathrm{Cl_2}) = 71,0$ g·mol⁻¹ ;
  - au-delà d’environ $0,03$ g de dichlore par mètre cube, l’air est dangereux pour la santé.

  **Partie A. Un oxydant désinfectant**

  1. Écrire la demi-équation du couple $\couple{ClO^-}{Cl^-}$ en milieu acide.
  2. L’ion hypochlorite est-il un oxydant ou un réducteur ? Comment détruit-il les micro-organismes ?

  **Partie B. Javel et détartrant acide**

  Un détartrant contient un acide, donc des ions $\mathrm{H^+}$. Mélangé à l’eau de Javel, il provoque un dégagement de dichlore $\mathrm{Cl_2}$, gaz toxique.

  3. Écrire les demi-équations des couples $\couple{ClO^-}{Cl_2}$ et $\couple{Cl_2}{Cl^-}$ en milieu acide.
  4. En déduire l’équation de la réaction qui produit le dichlore. Quelle espèce joue le rôle d’oxydant ? de réducteur ? Pourquoi faut-il des ions $\mathrm{H^+}$ ?
  5. Ce dichlore est formé à la fois par une oxydation et par une réduction. Expliquer.

  **Partie C. Estimer le danger**

  On verse par erreur $250$ mL d’eau de Javel, dans laquelle $[\mathrm{ClO^-}] = [\mathrm{Cl^-}] = 0,70$ mol·L⁻¹, dans un seau contenant un détartrant acide en excès.

  6. Déterminer le réactif limitant et la quantité maximale de dichlore formé.
  7. Calculer le volume et la masse de dichlore correspondants.
  8. Le seau se trouve dans une salle de bains de $15$ m³. Si tout le dichlore passait dans l’air, l’air serait-il dangereux ? Conclure sur la consigne de l’étiquette.

indices:
  - |
    Pour $\couple{ClO^-}{Cl_2}$, il faut deux ions $\mathrm{ClO^-}$ pour former une molécule $\mathrm{Cl_2}$ : $2\,\mathrm{ClO^-} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{Cl_2} + 2\,\mathrm{H_2O}$.
  - |
    Dans la réaction qui forme $\mathrm{Cl_2}$, l’ion $\mathrm{ClO^-}$ est réduit et l’ion $\mathrm{Cl^-}$ est oxydé. Simplifie l’équation obtenue en divisant tous les coefficients par $2$.

correction: |
  > **1. Démarche.** Chlore ajusté ; on ajoute $\mathrm{H_2O}$ pour l’oxygène, $\mathrm{H^+}$ pour l’hydrogène, puis des électrons pour les charges.

  $$
  \mathrm{ClO^-} + 2\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{Cl^-} + \mathrm{H_2O}
  $$

  Charges : $-1 + 2 - 2 = -1$ à gauche, $-1$ à droite.

  > **2. Démarche.** On regarde de quel côté de la demi-équation se trouve l’ion hypochlorite.

  L’ion hypochlorite est l’**oxydant** du couple. Il capte des électrons aux molécules des micro-organismes : il les oxyde, ce qui les détruit.

  > **3. Démarche.** On applique la méthode à chaque couple, en commençant par ajuster le chlore.

  $$
  2\,\mathrm{ClO^-} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{Cl_2} + 2\,\mathrm{H_2O}
  \qquad
  \mathrm{Cl_2} + 2\,\mathrm{e^-} = 2\,\mathrm{Cl^-}
  $$

  > **4. Démarche.** L’ion $\mathrm{ClO^-}$ est réduit en $\mathrm{Cl_2}$ (première demi-équation dans le sens direct) ; l’ion $\mathrm{Cl^-}$ est oxydé en $\mathrm{Cl_2}$ (seconde demi-équation dans le sens inverse). Les deux échangent $2$ électrons.

  $$
  \begin{aligned}
  2\,\mathrm{ClO^-} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} &\to \mathrm{Cl_2} + 2\,\mathrm{H_2O} \\
  2\,\mathrm{Cl^-} &\to \mathrm{Cl_2} + 2\,\mathrm{e^-}
  \end{aligned}
  $$

  En additionnant et en divisant par $2$ :

  $$
  \mathrm{ClO^-} + \mathrm{Cl^-} + 2\,\mathrm{H^+} \to \mathrm{Cl_2} + \mathrm{H_2O}
  $$

  L’oxydant est $\mathrm{ClO^-}$, le réducteur est $\mathrm{Cl^-}$. Les ions $\mathrm{H^+}$ sont des réactifs : sans acide, la réaction n’a pas lieu. C’est pourquoi l’eau de Javel seule est stable, mais devient dangereuse au contact d’un acide.

  > **5. Démarche.** On regarde d’où viennent les atomes de chlore de $\mathrm{Cl_2}$.

  Un des deux atomes de chlore vient de $\mathrm{ClO^-}$, qui gagne des électrons (réduction) ; l’autre vient de $\mathrm{Cl^-}$, qui perd des électrons (oxydation). Le dichlore est le produit commun des deux demi-équations.

  > **6. Démarche.** On calcule $n = C \times V$ pour chaque ion ; l’acide est en excès. Les coefficients de $\mathrm{ClO^-}$ et $\mathrm{Cl^-}$ valent $1$.

  $$
  n_\mathrm{i}(\mathrm{ClO^-}) = n_\mathrm{i}(\mathrm{Cl^-}) = 0,70 \times 0,250 = 0,175\ \text{mol}
  $$

  Les deux ions sont épuisés en même temps : $x_{\max} = 0,175$ mol et $n(\mathrm{Cl_2}) = x_{\max} = 0,175$ mol.

  > **7. Démarche.** $V = n \times V_\mathrm{m}$ et $m = n \times M$.

  $$
  V(\mathrm{Cl_2}) = 0,175 \times 24,0 = 4,2\ \text{L}
  \qquad
  m(\mathrm{Cl_2}) = 0,175 \times 71,0 \approx 12\ \text{g}.
  $$

  > **8. Démarche.** On calcule la masse de dichlore par mètre cube d’air et on la compare au seuil.

  $$
  \frac{12}{15} \approx 0,8\ \text{g·m}^{-3}
  $$

  C’est plus de vingt fois le seuil de danger ($0,03$ g·m⁻³). Même si seule une partie du dichlore passe dans l’air, l’atmosphère devient toxique : il ne faut jamais mélanger l’eau de Javel avec un produit acide.

  **À retenir.** Une même espèce peut être formée par une oxydation et par une réduction. Pour écrire l’équation, on suit toujours la même méthode : deux demi-équations, même nombre d’électrons, somme, simplification.
---
