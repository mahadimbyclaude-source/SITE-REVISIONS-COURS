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

  1. $26^8 = 208\,827\,064\,576 \approx 2,1 \times 10^{11}$ mots de passe.
  2. $\dfrac{2,09 \times 10^{11}}{10^{10}} \approx 21$ secondes : un tel mot de passe ne protège presque rien.

  > **2. Démarche.** Même calcul avec $62$ caractères.

  $62^8 \approx 2,18 \times 10^{14}$ mots de passe, testés en $\dfrac{2,18 \times 10^{14}}{10^{10}} \approx 21\,800$ secondes, soit environ $6$ heures.

  > **3.a. Démarche.** « Au moins un chiffre » : complémentaire de « aucun chiffre », c’est-à-dire des mots de passe écrits avec les $52$ lettres seulement.

  $62^8 - 52^8 \approx 2,183 \times 10^{14} - 0,535 \times 10^{14} \approx 1,65 \times 10^{14}$, soit environ $\dfrac{1,65}{2,18} \approx 76$ % des mots de passe.

  > **3.b. Démarche.** Caractères tous distincts, ordre important : ce sont des $8$-uplets d’éléments distincts.

  $62 \times 61 \times 60 \times 59 \times 58 \times 57 \times 56 \times 55 = \dfrac{62!}{54!} \approx 1,36 \times 10^{14}$, soit environ $62$ % des mots de passe : dans plus d’un tiers des cas, un caractère se répète.

  > **4. Démarche.** $62^{12}$ mots de passe, divisé par $10^{10}$, puis conversion en années.

  $62^{12} \approx 3,23 \times 10^{21}$, d’où un temps de $3,23 \times 10^{11}$ secondes, soit $\dfrac{3,23 \times 10^{11}}{3,16 \times 10^{7}} \approx 10\,000$ ans.

  > **5. Démarche.** On compare les deux nombres de mots de passe : le plus grand est le plus sûr.

  - Alphabet enrichi : $72^8 \approx 7,2 \times 10^{14}$, environ $3,3$ fois plus que $62^8$.
  - Mot de passe allongé : $62^{10} = 62^8 \times 62^2 \approx 8,4 \times 10^{17}$, soit $3\,844$ fois plus que $62^8$.

  Il vaut beaucoup mieux allonger le mot de passe : la longueur est en exposant, alors que la taille de l’alphabet est la base.

  **À retenir.** Un mot de passe de longueur $k$ sur un alphabet de $n$ caractères est un $k$-uplet : $n^k$ possibilités. Ce nombre croît bien plus vite quand on augmente l’exposant $k$ que quand on augmente la base $n$.
---
