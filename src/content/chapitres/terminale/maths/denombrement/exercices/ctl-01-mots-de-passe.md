---
titre: La sécurité d’un mot de passe
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - denombrement
ordre: 1

enonce: |
  Un pirate informatique cherche un mot de passe en essayant toutes les possibilités. Son ordinateur teste $10^{10}$ mots de passe par seconde.

  1. Un mot de passe de $8$ caractères n’utilise que les $26$ lettres minuscules.
     1. Combien existe-t-il de tels mots de passe ? Donner l’ordre de grandeur.
     2. Combien de temps faut-il au pirate pour tous les tester ?
  2. On autorise maintenant les minuscules, les majuscules et les chiffres, soit $62$ caractères. Reprendre les questions 1.a et 1.b pour un mot de passe de $8$ caractères.
  3. Parmi ces mots de passe de $8$ caractères pris parmi $62$ :
     1. combien contiennent au moins un chiffre ? Quelle proportion cela représente-t-il ?
     2. combien ont leurs $8$ caractères tous différents ? Quelle proportion cela représente-t-il ?
  4. Combien de temps faut-il au pirate pour tester tous les mots de passe de $12$ caractères pris parmi $62$ ? Donner la réponse en années.
  5. Pour renforcer un mot de passe de $8$ caractères pris parmi $62$, vaut-il mieux ajouter $10$ caractères spéciaux à l’alphabet ($72$ caractères au total), ou allonger le mot de passe à $10$ caractères (toujours pris parmi $62$) ? Justifier.

indices:
  - |
    Un mot de passe est une liste ordonnée de caractères, avec répétitions possibles : c’est un $8$-uplet, il y en a $n^8$. Le temps est le nombre de mots de passe divisé par $10^{10}$ (en secondes).
  - |
    Question 3.a : passe par le complémentaire (aucun chiffre : $52$ caractères possibles). Question 3.b : caractères tous différents, l’ordre compte : $62 \times 61 \times \dots \times 55$. Une année dure environ $3,16 \times 10^7$ secondes.

correction: |
  > **1. Démarche.** Un mot de passe est un $8$-uplet de l’ensemble des $26$ lettres : on calcule $26^8$, puis on divise par le nombre de tests par seconde.

  **1.a.** Il y a $26$ possibilités pour chacun des $8$ caractères :

  $$
  26^8 = 208\,827\,064\,576 \approx 2{,}1 \times 10^{11}.
  $$

  L’ordre de grandeur est de $200$ milliards de mots de passe.

  **1.b.** L’ordinateur en teste $10^{10}$ par seconde, donc on divise :

  $$
  \frac{2{,}09 \times 10^{11}}{10^{10}} \approx 21.
  $$

  **Conclusion.** Il suffit d’environ $21$ secondes : un tel mot de passe ne protège presque rien.

  > **2. Démarche.** Même calcul avec $62$ caractères.

  **Étape 1 : nombre de mots de passe.** $62^8 \approx 2{,}18 \times 10^{14}$.

  **Étape 2 : durée en secondes.** $\dfrac{2{,}18 \times 10^{14}}{10^{10}} = 2{,}18 \times 10^4 = 21\,800$ secondes.

  **Étape 3 : conversion.** Une heure dure $3\,600$ secondes, et $\dfrac{21\,800}{3\,600} \approx 6$.

  **Conclusion.** Il existe environ $2{,}2 \times 10^{14}$ mots de passe, et il faut environ $6$ heures pour tous les tester.

  > **3.a. Démarche.** « Au moins un chiffre » : complémentaire de « aucun chiffre », c’est-à-dire des mots de passe écrits avec les $52$ lettres seulement.

  **Étape 1 : aucun chiffre.** Il reste $62 - 10 = 52$ lettres possibles à chaque position : $52^8 \approx 0{,}535 \times 10^{14}$.

  **Étape 2 : au moins un chiffre.**

  $$
  \begin{aligned}
  62^8 - 52^8 &\approx 2{,}183 \times 10^{14} - 0{,}535 \times 10^{14} \\
  &\approx 1{,}65 \times 10^{14}.
  \end{aligned}
  $$

  **Étape 3 : proportion.** $\dfrac{1{,}65}{2{,}18} \approx 0{,}76$.

  **Conclusion.** Environ $1{,}65 \times 10^{14}$ mots de passe contiennent au moins un chiffre, soit $76$ % de l’ensemble.

  > **3.b. Démarche.** Caractères tous distincts, ordre important : ce sont des $8$-uplets d’éléments distincts.

  **Étape 1 : nombre.** $62$ choix pour le premier caractère, puis $61$, puis $60$… jusqu’au huitième, pour lequel il reste $62 - 7 = 55$ choix :

  $$
  62 \times 61 \times \dots \times 55 = \frac{62!}{54!} \approx 1{,}36 \times 10^{14}.
  $$

  **Étape 2 : proportion.** $\dfrac{1{,}36}{2{,}18} \approx 0{,}62$.

  **Conclusion.** Environ $62$ % des mots de passe ont leurs caractères tous différents. Dans plus d’un tiers des cas, un caractère se répète.

  > **4. Démarche.** $62^{12}$ mots de passe, divisé par $10^{10}$, puis conversion en années.

  **Étape 1 : nombre de mots de passe.** $62^{12} \approx 3{,}23 \times 10^{21}$.

  **Étape 2 : durée en secondes.** $\dfrac{3{,}23 \times 10^{21}}{10^{10}} = 3{,}23 \times 10^{11}$ secondes.

  **Étape 3 : conversion.** Une année dure $365 \times 86\,400 \approx 3{,}15 \times 10^7$ secondes :

  $$
  \frac{3{,}23 \times 10^{11}}{3{,}15 \times 10^7} \approx 10\,000.
  $$

  **Conclusion.** Il faut environ $10\,000$ ans. Quatre caractères de plus ont changé des heures en millénaires.

  > **5. Démarche.** On compare les deux nombres de mots de passe : le plus grand est le plus sûr.

  **Étape 1 : alphabet enrichi.** $72^8 \approx 7{,}2 \times 10^{14}$. C’est $\dfrac{72^8}{62^8} \approx 3{,}3$ fois plus que $62^8$.

  **Étape 2 : mot de passe allongé.** $62^{10} = 62^8 \times 62^2$. C’est $62^2 = 3\,844$ fois plus que $62^8$.

  **Conclusion.** Il vaut beaucoup mieux allonger le mot de passe. La longueur est en exposant, alors que la taille de l’alphabet est la base de la puissance.

  **À retenir.** Un mot de passe de longueur $k$ sur un alphabet de $n$ caractères est un $k$-uplet : $n^k$ possibilités. Ce nombre croît bien plus vite quand on augmente l’exposant $k$ que quand on augmente la base $n$.
---
